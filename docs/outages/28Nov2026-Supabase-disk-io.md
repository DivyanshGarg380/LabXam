# Incident: Supabase Disk IO Budget Depletion

## Summary

| Field | Value |
| --- | --- |
| Project | LabXam |
| Alert received | Mon, Oct 26, 2026, 11:20 PM |
| Investigated | Nov 28, 2026 |
| Fixes deployed | Nov 28-30, 2026 |
| Status | Fixes deployed, monitoring |
| Plan | Free tier (Nano compute, ~0.5 GB RAM) |
| Severity | High: latency spikes, risk of unresponsive DB |

## Symptoms

- Email warning that the project was depleting its Disk IO Budget. Supabase states this can cause higher response times, CPU rising from IO wait, and an unresponsive instance.
- Dashboard (Reports → Database, last 24h):
  - Memory usage ~407 MB against ~696 MB total RAM.
  - Swap in use for the whole window (memory pressure).
  - Memory commitment 1.2 GB against a 1.4 GB ceiling, flagged WARNING.
- The `questions` table has only ~147 rows, so data size was not the cause.

## Impact

- Slow responses under load.
- The app was placed behind a closed-archive page while this was fixed.

## Investigation

### 1. Connections

Query on `pg_stat_activity` grouped by user and application. About 14 connections total, mostly Supabase system processes (pg_cron scheduler, pg_net, postgres_exporter, storage API, PostgREST, pgbouncer). Conclusion: no connection flood from the app.

```sql
select usename, application_name, count(*)
from pg_stat_activity
group by 1, 2
order by 3 desc;
```

### 2. Top queries (`pg_stat_statements`, ordered by total_exec_time)

```sql
select query, calls, total_exec_time::int as total_ms, mean_exec_time::int as mean_ms, rows, shared_blks_read
from pg_stat_statements
order by total_exec_time desc
limit 15;
```

Findings:

- `shared_blks_read = 0` for all app queries, so reads were served from cache, not disk. Sequential scans on a 147-row table are expected and not a problem.
- `INSERT INTO page_views`: **38,628 calls** (plus 1,276 from a second variant).
- `SELECT ... FROM questions WHERE semester/subject/evaluation`: ~18k + ~20k calls.
- `SELECT id FROM page_views` with exact count: 1,470 calls (full table scan each time).
- `SELECT evaluation, questions FROM questions` (admin dashboard stats): 1,467 calls.
- A large share of total query time was Supabase dashboard introspection (extension list, timezone names, function and privilege listings), caused by open dashboard tabs.
- `pg_backup_start` / `pg_backup_stop`: Supabase's own backups, not controllable.

### 3. Table stats

```sql
select relname, seq_scan, seq_tup_read, idx_scan, n_live_tup, n_dead_tup
from pg_stat_user_tables
order by seq_tup_read desc
limit 10;
```

`questions` had ~42.5k seq scans and ~4.1M tuples read. `page_views` had ~2.75M tuples read. `cron.job` did not exist, which ruled out pg_cron jobs as a cause.

### 4. WAL / write volume

```sql
select left(query,60) as q, calls, shared_blks_dirtied, wal_records, pg_size_pretty(wal_bytes) as wal
from pg_stat_statements
order by wal_bytes desc
limit 10;
```

| Query | Calls | WAL |
| --- | --- | --- |
| INSERT INTO page_views | 38,628 | 156 MB |
| count_estimate (dashboard) | 981 | 20 MB |
| refresh_tokens UPDATE (auth) | 954 | 19 MB |
| page_views select with count | 1,470 | 17 MB |
| INSERT INTO page_views (variant) | 1,276 | 5 MB |
| DELETE FROM page_views (cleanup) | 19 | 2.3 MB |

`page_views` inserts accounted for roughly 75% of all WAL written.

### 5. Repository review

- `src/pages/Index.tsx`: `useEffect(() => { trackPageView(); }, [])` runs on every mount of the Home page.
- `src/supabase/metric.ts`: `trackPageView` inserts unconditionally; `fetchDashboardStats` uses an exact count on `page_views` and selects all question rows.
- `src/supabase/getQuestions.ts`: cache was an in-memory `Map` with a 10 minute TTL, lost on every refresh or new tab.
- `src/pages/AdminStatus.tsx`: `setInterval(loadHealth, 10000)` polling 6 site endpoints plus a DB query.

## Root causes

1. **`trackPageView()` ran on every mount of the Home page.** Every back-navigation to Home inserted a row. Each insert caused a WAL write and flush on a tiny instance.
2. **Question cache was in-memory only.** Every refresh or new tab refetched, producing ~40k requests for 147 rows that rarely change.
3. **Exact count over `page_views`** in `fetchDashboardStats` scanned the whole table on every admin dashboard load.
4. **Admin status page polled every 10 seconds**, even in background tabs.
5. **Cleanup query could not use an index.** `DELETE FROM page_views WHERE NOW() - viewed_at > INTERVAL ...` wraps the column in an expression.
6. **Dashboard tabs left open** generated constant introspection queries.
7. **Compounding factor:** the Nano instance has ~0.5 GB RAM. Swap was active, so even baseline load caused paging, which is disk IO. This left no headroom for write-heavy traffic.

## Fixes applied

### Code

| File | Change |
| --- | --- |
| `src/supabase/metric.ts` | `trackPageView` inserts once per browser session (guarded by `sessionStorage` key `pv_logged`). Stats count changed from `exact` to `estimated`. |
| `src/supabase/getQuestions.ts` | Cache checks memory, then `localStorage` (key `lx_q_<semester>_<subject>_<evaluation>`), then the DB. TTL raised from 10 min to 30 days. Both caches are written after a DB fetch. `syncContentVersion` is awaited at the start of every fetch to invalidate stale caches. |
| `src/supabase/contentVersion.ts` (new) | Reads the single row in `content_version` at most once per 60 seconds. If the version differs from `localStorage["lx_content_version"]`, deletes every `lx_q_*` key, stores the new version, and clears the in-memory cache. Fails open: on any error the existing cache is used. |
| `src/pages/AdminStatus.tsx` | Poll interval 10s → 60s, skipped when `document.hidden`. |
| `src/test/utils/getQuestions.test.ts` | Added `localStorage.clear()` to `beforeEach` (cache leaked between tests). Expired-cache test timestamp changed to 31 days. Mocked `@/supabase/contentVersion`. Added a test for the `localStorage` cache path. |

### Database

One-time cleanup:

```sql
create index if not exists page_views_viewed_at_idx on page_views (viewed_at);
truncate page_views;
select pg_stat_statements_reset();
```

Future cleanup should use an index-friendly form:

```sql
delete from page_views where viewed_at < now() - interval '7 days';
```

Content versioning (instant cache invalidation when questions change):

```sql
create table if not exists content_version (
  id int primary key default 1 check (id = 1),
  version bigint not null default 0
);
insert into content_version (id, version) values (1, 0) on conflict do nothing;

alter table content_version enable row level security;
create policy "public read" on content_version for select using (true);

create or replace function bump_content_version()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update content_version set version = (extract(epoch from now()) * 1000)::bigint where id = 1;
  return null;
end $$;

create trigger questions_bump
after insert or update or delete on questions
for each statement execute function bump_content_version();
```

### Operational

- Project restarted (Settings → General → Restart project) after deploying, to clear swap and stale connections.
- Close Supabase dashboard tabs when not in use.

## Caching design

Questions are added only in short bursts (about 2 weeks total across 4-5 months), but must appear immediately when uploaded. A fixed TTL cannot satisfy both, so:

1. Question results are cached in memory and `localStorage` for up to 30 days.
2. A trigger on `questions` bumps `content_version.version` on every insert, update, or delete (statement-level, so a bulk upload bumps once).
3. Before serving questions, the client checks `content_version` (one primary-key lookup, throttled to once per 60 seconds per tab). A changed version wipes all `lx_q_*` entries and refetches.

Behavior:

- On a normal day, each page load costs one tiny read and no writes. Everything else comes from the browser cache.
- After an upload, visitors see new questions on their next load. Tabs that are already open pick up the change within about 60 seconds of their next fetch.
- If the version check fails, the app serves cached data instead of breaking.
- No changes to admin or upload code were needed, since the database handles the bump.

## Trade-offs

- `page_views` now counts sessions, not page loads. Historical data was truncated.
- Estimated counts on the admin dashboard are approximate.
- The version check adds one small query per page load per minute at most. This is negligible compared to the previous ~40k question fetches.
- Users with an already-open tab can see stale data for up to about 60 seconds after an upload.
- The 30 day TTL is only a backstop. Correctness depends on the trigger, so if `questions` is ever replaced or recreated (for example, a destructive migration), re-create the trigger.

## If the budget still drains

1. Re-run the WAL query above after a day of traffic and review the top writers.
2. Review auth token churn (~1k refresh-token writes and revokes were seen before the fix). Make sure the app reuses sessions via `getSession()` and does not sign in on every visit.
3. If load is clean but peak traffic (exam season) still exhausts the budget, serve questions as static JSON from the hosting layer to remove almost all read load from the DB, or move to a larger compute add-on.

## Lessons learned

- Per-event analytics writes from the client do not scale on small instances. Use a hosted analytics tool or log once per session.
- Wrapping a column in an expression (`NOW() - col > ...`) defeats indexes. Compare the bare column against a computed bound.
- For rarely changing data, a long client cache plus a cheap version check beats a short TTL: fewer requests and instant freshness.
- Dashboard tabs generate real DB load.
- Check `pg_stat_statements` ordered by `wal_bytes` for write pressure, not just `total_exec_time`.
- Poll sparingly, and never in hidden tabs.
- Disk IO alerts on a tiny instance can come from memory pressure (swap), not only table size.
- Persistent caches leak between tests. Clear `localStorage` in `beforeEach`.

## References

- Supabase High Disk IO guide: https://supabase.com/docs/guides/troubleshooting/exhaust-disk-io
- Compute add-ons and disk IO baselines: https://supabase.com/docs/guides/platform/compute-add-ons#disk-io
# Incident: Supabase Disk IO Budget Depletion

## Summary

| Field | Value |
| --- | --- |
| Project | LabXam |
| Alert received | Mon, Oct 26, 2026, 11:20 PM (Supabase email: "running out of Disk IO Budget") |
| Investigated | Nov 28, 2026 |
| Status | Fixes applied, monitoring |
| Plan | Free tier (Nano compute) |
| Severity | High: latency spikes, risk of unresponsive DB |

## Symptoms

- Email warning that the project was depleting its Disk IO Budget. Supabase says this can cause higher response times, CPU rising from IO wait, and an unresponsive instance.
- Dashboard (Reports → Database, last 24h):
  - Memory usage ~407 MB against ~696 MB total RAM.
  - Swap in use the whole window (memory pressure).
  - Memory commitment 1.2 GB against 1.4 GB ceiling, flagged WARNING.
- The `questions` table only has ~147 rows, so data size was not the cause.

## Impact

- Slow responses under load.
- The app was placed behind a "See you next semester" closed-archive page while this was fixed.

## Investigation

### 1. Connections

Query on `pg_stat_activity` grouped by user and application. About 14 connections total, mostly Supabase system processes (pg_cron scheduler, pg_net, postgres_exporter, storage API, PostgREST, pgbouncer). Conclusion: no connection flood from the app.

### 2. Top queries (`pg_stat_statements`, ordered by total_exec_time)

Findings:

- `shared_blks_read = 0` for all app queries, so reads were served from cache and not from disk. Seq scans on a 147-row table are expected and fine.
- `INSERT INTO page_views`: **38,628 calls** (plus 1,276 from a second variant).
- `SELECT ... FROM questions WHERE semester/subject/evaluation`: ~18k + ~20k calls.
- `SELECT id FROM page_views` with exact count: 1,470 calls (full table scan each time).
- `SELECT evaluation, questions FROM questions` (dashboard stats): 1,467 calls.
- A large share of total time was Supabase dashboard introspection (extensions list, timezone names, function and privilege listings) caused by open dashboard tabs.
- `pg_backup_start` / `pg_backup_stop`: Supabase's own backups, not controllable.

### 3. Table stats (`pg_stat_user_tables`)

`questions` had ~42.5k seq scans and ~4.1M tuples read. `page_views` had ~2.75M tuples read. `cron.job` did not exist, which ruled out pg_cron jobs.

### 4. WAL / write volume (`pg_stat_statements`, ordered by wal_bytes)

| Query | Calls | WAL |
| --- | --- | --- |
| INSERT INTO page_views | 38,628 | 156 MB |
| count_estimate (dashboard) | 981 | 20 MB |
| refresh_tokens UPDATE (auth) | 954 | 19 MB |
| page_views select with count | 1,470 | 17 MB |
| INSERT INTO page_views (variant) | 1,276 | 5 MB |
| DELETE FROM page_views (cleanup) | 19 | 2.3 MB |

`page_views` inserts accounted for roughly 75% of all WAL written.

## Root causes

1. **`trackPageView()` ran on every mount of the Home page** (`src/pages/Index.tsx`, `useEffect(() => { trackPageView(); }, [])`). Every back-navigation to Home inserted a row, so each insert caused a WAL write and flush on a tiny instance.
2. **Question cache was in-memory only** (`src/supabase/getQuestions.ts`). Every refresh or new tab refetched, giving ~40k requests for 147 rows that rarely change.
3. **Exact count over `page_views`** in `fetchDashboardStats` (`src/supabase/metric.ts`) scanned the whole table on every admin dashboard load.
4. **Admin status page polled every 10 seconds** (`src/pages/AdminStatus.tsx`), hitting 6 site endpoints plus a DB query each cycle, even in background tabs.
5. **Cleanup query could not use an index.** `DELETE FROM page_views WHERE NOW() - viewed_at > INTERVAL ...` wraps the column in an expression.
6. **Dashboard tabs left open** generated constant introspection queries.
7. **Compounding factor:** the Nano instance has ~0.5 GB RAM. Swap was active, so even the baseline load caused paging, which is disk IO. This left no headroom for write-heavy traffic.

## Fixes applied

### Code

| File | Change |
| --- | --- |
| `src/supabase/metric.ts` | `trackPageView` now inserts once per browser session (guarded by `sessionStorage` key `pv_logged`). Stats count changed from `exact` to `estimated`. |
| `src/supabase/getQuestions.ts` | Cache now checks memory, then `localStorage` (key `lx_q_<semester>_<subject>_<evaluation>`), then the DB. TTL raised from 10 min to 6 h. Both caches written after a DB fetch. |
| `src/pages/AdminStatus.tsx` | Poll interval 10s → 60s, skipped when `document.hidden`. |

### Database

```sql
create index if not exists page_views_viewed_at_idx on page_views (viewed_at);
truncate page_views;
select pg_stat_statements_reset();
```

Future cleanup should use an index-friendly form:

```sql
delete from page_views where viewed_at < now() - interval '7 days';
```

### Operational

- Restart the project (Settings → General → Restart project) after deploying, to clear swap and connections.
- Close Supabase dashboard tabs when not in use.

```sql
select left(query,60) as q, calls, shared_blks_dirtied, wal_records, pg_size_pretty(wal_bytes) as wal
from pg_stat_statements order by wal_bytes desc limit 10;
```

## Trade-offs

- Newly uploaded or edited questions can take up to 6h to appear for returning users because of the localStorage cache. Lower `TTL` in `getQuestions.ts` if this matters (1h is a reasonable middle ground).
- `page_views` now counts sessions, not page loads. Historical data was truncated.
- Estimated counts on the admin dashboard are approximate.

## Lessons learned

- Per-event analytics writes from the client do not scale on small instances. Use a hosted analytics tool or log once per session.
- Wrapping a column in an expression (`NOW() - col > ...`) defeats indexes. Compare the bare column against a computed bound.
- A persistent client cache is the cheapest scaling lever for rarely-changing data.
- Dashboard tabs generate real DB load.
- Check `pg_stat_statements` ordered by `wal_bytes` for write pressure, not just `total_exec_time`.
- Poll sparingly, and never in hidden tabs.
- Alerts about Disk IO on a tiny instance can come from memory pressure (swap), not only table size.

## References

- Supabase High Disk IO guide: https://supabase.com/docs/guides/troubleshooting/exhaust-disk-io
- Compute add-ons and disk IO baselines: https://supabase.com/docs/guides/platform/compute-add-ons#disk-io
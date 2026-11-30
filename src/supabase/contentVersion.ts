import { supabase } from "@/lib/supabase";

const VERSION_KEY = "lx_content_version";
const CHECK_EVERY = 60 * 1000;

let lastCheck = 0;
let inflight: Promise<void> | null = null;

export const syncContentVersion = (onChange: () => void): Promise<void> => {
  if (Date.now() - lastCheck < CHECK_EVERY) return Promise.resolve();
  if (inflight) return inflight;

  inflight = (async () => {
    try {
      const { data, error } = await supabase
        .from("content_version")
        .select("version")
        .eq("id", 1)
        .maybeSingle();

      if (error || !data) return;
      lastCheck = Date.now();

      const remote = String(data.version);
      if (localStorage.getItem(VERSION_KEY) !== remote) {
        Object.keys(localStorage)
          .filter((k) => k.startsWith("lx_q_"))
          .forEach((k) => localStorage.removeItem(k));
        localStorage.setItem(VERSION_KEY, remote);
        onChange();
      }
    } catch {
      // for stupid ES-Lint 
    } finally {
      inflight = null;
    }
  })();

  return inflight;
};
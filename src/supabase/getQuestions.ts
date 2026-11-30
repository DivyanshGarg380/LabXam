import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { syncContentVersion } from "@/supabase/contentVersion";

type QuestionItem = {
  id: string;
  question: string;
  section: string;
  year: string;
  uploaded_at: number;
};

export const queryCache = new Map<
  string,
  { data: QuestionItem[]; timestamp: number }
>();

const TTL = 30 * 24 * 60 * 60 * 1000; // 30 days

export const fetchQuestions = async (
  semester: string,
  subject: string,
  evaluation: string
) => {
  try {
    await syncContentVersion(() => queryCache.clear());
    
    const cacheKey = `${semester}_${subject}_${evaluation}`;
    const lsKey = `lx_q_${cacheKey}`;

    const mem = queryCache.get(cacheKey);
    if (mem && Date.now() - mem.timestamp < TTL) return mem.data;

    try {
      const raw = localStorage.getItem(lsKey);
      if (raw) {
        const saved = JSON.parse(raw);
        if (Date.now() - saved.timestamp < TTL) {
          queryCache.set(cacheKey, saved);
          return saved.data as QuestionItem[];
        }
      }
    } catch {
      // Fixing stupid ES-Lint errors
    }

    const { data, error } = await supabase
      .from("questions")
      .select("id, section, year, questions, uploaded_at")
      .eq("semester", semester)
      .eq("subject", subject)
      .eq("evaluation", evaluation);

    if (error) {
      toast.error("Error fetching questions");
      return [];
    }

    const result: QuestionItem[] = [];

    data.forEach((row) => {
      if (!row.questions) return;

      if (Array.isArray(row.questions)) {
        row.questions.forEach((q: string, index: number) => {
          result.push({
            id: `${row.id}:${index}`,
            question: q,
            section: row.section,
            year: row.year,
            uploaded_at: row.uploaded_at || 0,
          });
        });
      } else {
        result.push({
          id: `${row.id}:0`,
          question: row.questions,
          section: row.section,
          year: row.year,
          uploaded_at: row.uploaded_at || 0,
        });
      }
    });

    const isRecent = (t: number) => Date.now() - t < 24 * 60 * 60 * 1000;

    result.sort((a, b) => {
      const rA = isRecent(a.uploaded_at);
      const rB = isRecent(b.uploaded_at);
      if (rA !== rB) return rB ? 1 : -1;
      return Number(b.year) - Number(a.year);
    });

    const entry = { data: result, timestamp: Date.now() };
    queryCache.set(cacheKey, entry);
    try {
      localStorage.setItem(lsKey, JSON.stringify(entry));
    } catch {
      // Fixing stupid ES-Lint errors
    }

    return result;
  } catch (error) {
    toast.error("Error fetching questions");
    return [];
  }
};
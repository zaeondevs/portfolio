import { WRITING_TAKES, type WritingTake } from "@/lib/content";

/* How many posts the home page previews before the "View all" link */
export const HOME_TAKES_LIMIT = 3;

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/* "May 2026" -> sortable number (year * 12 + month). Unknown formats sort last. */
function dateKey(date: string) {
  const [month = "", year = ""] = date.trim().split(/\s+/);
  const m = MONTHS.indexOf(month.slice(0, 3).toLowerCase());
  const y = Number(year);
  return m < 0 || !Number.isFinite(y) ? -1 : y * 12 + m;
}

/* All posts, newest first — add new posts anywhere in WRITING_TAKES */
export const TAKES: WritingTake[] = [...WRITING_TAKES].sort((a, b) => dateKey(b.date) - dateKey(a.date));

export const TAKE_TAGS = Array.from(new Set(TAKES.map((t) => t.tag)));

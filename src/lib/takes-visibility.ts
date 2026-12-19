/* ============================================================
   POST VISIBILITY — server only (uses the file system)

   Which posts are hidden is stored in a tiny JSON file, not a database:
   one admin toggling a handful of posts doesn't need one. The file lives
   OUTSIDE the deployed app folder (default: ~/.harshpal-portfolio/), so
   redeploys never wipe it. Override the location with CONTENT_STATE_FILE.
   ============================================================ */
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { TAKES } from "@/lib/takes";
import type { WritingTake } from "@/lib/content";

interface VisibilityState {
  hidden: string[];
}

function stateFile() {
  return process.env.CONTENT_STATE_FILE || path.join(homedir(), ".harshpal-portfolio", "takes-state.json");
}

const KNOWN_SLUGS = new Set(TAKES.map((t) => t.slug));

export async function getHiddenSlugs(): Promise<Set<string>> {
  try {
    const raw = JSON.parse(await readFile(stateFile(), "utf8")) as Partial<VisibilityState>;
    const hidden = Array.isArray(raw.hidden) ? raw.hidden : [];
    return new Set(hidden.filter((s): s is string => typeof s === "string" && KNOWN_SLUGS.has(s)));
  } catch {
    /* No file yet (or unreadable): every post is visible */
    return new Set();
  }
}

/* Visible posts, newest first */
export async function getVisibleTakes(): Promise<WritingTake[]> {
  const hidden = await getHiddenSlugs();
  return TAKES.filter((t) => !hidden.has(t.slug));
}

export async function setTakeHidden(slug: string, hidden: boolean): Promise<void> {
  if (!KNOWN_SLUGS.has(slug)) throw new Error("Unknown post");
  const current = await getHiddenSlugs();
  if (hidden) current.add(slug);
  else current.delete(slug);

  const file = stateFile();
  await mkdir(path.dirname(file), { recursive: true });
  /* Write to a temp file then rename, so a crash never leaves half-written JSON */
  const tmp = `${file}.${process.pid}.tmp`;
  const data: VisibilityState = { hidden: [...current].sort() };
  await writeFile(tmp, JSON.stringify(data, null, 2), { encoding: "utf8", mode: 0o600 });
  await rename(tmp, file);
}

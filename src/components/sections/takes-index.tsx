"use client";

import { useState } from "react";
import type { WritingTake } from "@/lib/content";
import { TakeCard } from "@/components/ui/take-card";

type Filter = "all" | WritingTake["tag"];

/* Full list of posts with a topic filter */
/* Receives only the posts that are switched on in the admin panel */
export function TakesIndex({ takes }: { takes: WritingTake[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const posts = filter === "all" ? takes : takes.filter((t) => t.tag === filter);
  const filters: Filter[] = ["all", ...Array.from(new Set(takes.map((t) => t.tag)))];

  return (
    <>
      <div className="takes-filters" role="group" aria-label="Filter posts by topic">
        {filters.map((f) => {
          const count = f === "all" ? takes.length : takes.filter((t) => t.tag === f).length;
          return (
            <button
              key={f}
              type="button"
              className="takes-filter"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f} <span className="takes-filter__count">{count}</span>
            </button>
          );
        })}
      </div>

      <ol className="takes-list" aria-live="polite">
        {posts.map((take) => (
          <li key={take.slug}>
            <TakeCard take={take} headingLevel="h2" />
          </li>
        ))}
      </ol>
    </>
  );
}

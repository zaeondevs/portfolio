"use client";

import { useState } from "react";
import { TAKES, TAKE_TAGS } from "@/lib/takes";
import { TakeCard } from "@/components/ui/take-card";

type Filter = "all" | (typeof TAKE_TAGS)[number];

/* Full list of posts with a topic filter */
export function TakesIndex() {
  const [filter, setFilter] = useState<Filter>("all");
  const posts = filter === "all" ? TAKES : TAKES.filter((t) => t.tag === filter);
  const filters: Filter[] = ["all", ...TAKE_TAGS];

  return (
    <>
      <div className="takes-filters" role="group" aria-label="Filter posts by topic">
        {filters.map((f) => {
          const count = f === "all" ? TAKES.length : TAKES.filter((t) => t.tag === f).length;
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

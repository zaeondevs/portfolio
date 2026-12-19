import Link from "next/link";
import type { WritingTake } from "@/lib/content";

/* One post in a list: used on the home page preview and the /takes index */
export function TakeCard({ take, headingLevel = "h3" }: { take: WritingTake; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <Link href={`/takes/${take.slug}`} className="takes-card">
      <p className="takes-card__meta">
        <span>{take.date}</span>
        <span aria-hidden>·</span>
        <span>{take.readingTime}</span>
        <span className="takes-card__tag">{take.tag}</span>
      </p>
      <Heading className="takes-card__title">{take.title}</Heading>
      <p className="takes-card__excerpt">{take.excerpt}</p>
      <span className="takes-card__read">Read post →</span>
    </Link>
  );
}

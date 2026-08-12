import Link from "next/link";
import { notFound } from "next/navigation";
import { WRITING_TAKES } from "@/lib/content";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function generateStaticParams() {
  return WRITING_TAKES.map((take) => ({ slug: take.slug }));
}

export default async function TakeDetailPage({
  params,
}: {
  readonly params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const take = WRITING_TAKES.find((item) => item.slug === slug);

  if (!take) notFound();

  return (
    <section className="section-with-numeral" style={{ padding: "7.5rem 0 5rem" }}>
      <span className="section-numeral" aria-hidden>
        04
      </span>
      <div className="container-narrow section-content">
        <Link
          href="/takes"
          style={{
            textDecoration: "none",
            fontSize: "0.8rem",
            color: "var(--text-muted)",
            borderBottom: "0.5px solid var(--border-default)",
            fontFamily: "var(--font-mono)",
          }}
        >
          ← Back to takes
        </Link>

        <header style={{ marginTop: "1.2rem", marginBottom: "1.5rem" }}>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--text-faint)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {take.date} • {take.readingTime}
          </p>
          <AnimatedHeading
            as="h1"
            text={take.title}
            style={{
              marginTop: "0.4rem",
              fontSize: "clamp(1.9rem, 4vw, 2.85rem)",
              letterSpacing: "-0.03em",
              fontWeight: 800,
            }}
          />
          <p style={{ marginTop: "0.75rem", color: "var(--text-muted)", lineHeight: 1.7 }}>{take.excerpt}</p>
        </header>

        <article style={{ display: "grid", gap: "1rem" }}>
          {take.content.map((paragraph) => (
            <p key={paragraph.slice(0, 36)} style={{ color: "var(--text-secondary)", lineHeight: 1.75, fontSize: "0.95rem" }}>
              {paragraph}
            </p>
          ))}
        </article>
      </div>
    </section>
  );
}

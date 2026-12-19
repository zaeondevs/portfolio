import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { META } from "@/lib/content";
import { getVisibleTakes } from "@/lib/takes-visibility";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { ReaderSettings } from "@/components/ui/reader-settings";

export async function generateStaticParams() {
  return (await getVisibleTakes()).map((take) => ({ slug: take.slug }));
}

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const take = (await getVisibleTakes()).find((item) => item.slug === slug);
  return take ? { title: `${take.title} — ${META.name}`, description: take.excerpt } : {};
}

export default async function TakeDetailPage({
  params,
}: {
  readonly params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  /* Hidden posts (switched off in the admin panel) 404 like missing ones */
  const takes = await getVisibleTakes();
  const take = takes.find((item) => item.slug === slug);

  if (!take) notFound();

  const position = takes.findIndex((item) => item.slug === slug);
  const newer = takes[position - 1];
  const older = takes[position + 1];

  return (
    <section style={{ padding: "7.5rem 0 5rem" }}>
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

        <ReaderSettings>
          <article className="post-body">
            {take.content.map((paragraph) => (
              <p key={paragraph.slice(0, 36)}>{paragraph}</p>
            ))}
          </article>
        </ReaderSettings>

        <nav className="post-pager" aria-label="More posts">
          {newer ? (
            <Link href={`/takes/${newer.slug}`} className="post-pager__link">
              <span className="post-pager__dir">← Newer</span>
              <span className="post-pager__title">{newer.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link href={`/takes/${older.slug}`} className="post-pager__link post-pager__link--next">
              <span className="post-pager__dir">Older →</span>
              <span className="post-pager__title">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <Link href="/takes" className="more-link">
            All writings ({takes.length})
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECT_DETAILS, getProjectBySlug } from "@/lib/projects";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function generateStaticParams() {
  return PROJECT_DETAILS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  readonly params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <section className="section-with-numeral" style={{ padding: "7.5rem 0 4rem" }}>
      <span className="section-numeral" aria-hidden>
        03
      </span>
      <div className="container-narrow section-content">
        <Link
          href="/projects"
          style={{
            textDecoration: "none",
            fontSize: "0.82rem",
            color: "var(--text-muted)",
            borderBottom: "1px solid var(--border-default)",
          }}
        >
          Back to projects
        </Link>

        <header style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
          <p style={{ fontSize: "0.72rem", color: "var(--text-faint)", textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>
            03 / PROJECT DETAIL • {project.status}
          </p>
          <AnimatedHeading
            as="h1"
            text={project.title}
            style={{ fontSize: "clamp(1.7rem, 4vw, 2.7rem)", letterSpacing: "-0.03em", marginTop: "0.35rem", fontWeight: 800 }}
          />
          <p style={{ marginTop: "0.6rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
            {project.summary}
          </p>
        </header>

        <section style={{ marginBottom: "1.1rem" }}>
          <h2 style={{ fontSize: "1.05rem", marginBottom: "0.5rem" }}>Problem</h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>{project.problem}</p>
        </section>

        <section style={{ marginBottom: "1.1rem" }}>
          <h2 style={{ fontSize: "1.05rem", marginBottom: "0.5rem" }}>Approach</h2>
          <ul style={{ paddingLeft: "1rem", display: "grid", gap: "0.35rem" }}>
            {project.approach.map((point) => (
              <li key={point} style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: "1.1rem" }}>
          <h2 style={{ fontSize: "1.05rem", marginBottom: "0.5rem" }}>Outcomes</h2>
          <ul style={{ paddingLeft: "1rem", display: "grid", gap: "0.35rem" }}>
            {project.outcomes.map((point) => (
              <li key={point} style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 style={{ fontSize: "1.05rem", marginBottom: "0.5rem" }}>Stack</h2>
          <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
            {project.stack.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPANY_DETAILS, getCompanyBySlug } from "@/lib/companies";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function generateStaticParams() {
  return COMPANY_DETAILS.map((c) => ({ company: c.slug }));
}

export default async function CompanyDetailPage({
  params,
}: {
  readonly params: Promise<{ company: string }>;
}) {
  const { company } = await params;
  const detail = getCompanyBySlug(company);

  if (!detail) notFound();

  return (
    <section className="section-with-numeral" style={{ padding: "7.5rem 0 5rem" }}>
      <span className="section-numeral" aria-hidden>
        02
      </span>
      <div className="container-narrow section-content">
        {/* Back Link */}
        <Link
          href="/experience"
          style={{
            textDecoration: "none",
            fontSize: "0.82rem",
            color: "var(--text-muted)",
            borderBottom: "0.5px solid var(--border-default)",
            fontFamily: "var(--font-mono)",
            paddingBottom: "0.2rem",
          }}
        >
          &larr; BACK TO EXPERIENCE
        </Link>

        {/* Company Header */}
        <header style={{ marginTop: "2rem", marginBottom: "3rem" }}>
          <p
            style={{
              fontSize: "0.72rem",
              color: "var(--text-faint)",
              textTransform: "uppercase",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.08em",
            }}
          >
            01 / COMPANY PORTFOLIO
          </p>
          <AnimatedHeading
            as="h1"
            text={detail.name}
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              letterSpacing: "-0.03em",
              fontWeight: 800,
              marginTop: "0.5rem",
              color: "var(--text-primary)",
            }}
          />
          <p
            style={{
              fontSize: "1rem",
              fontWeight: 600,
              color: "var(--text-secondary)",
              marginTop: "0.25rem",
            }}
          >
            {detail.role} &bull; {detail.period}
          </p>
          <p
            style={{
              marginTop: "1rem",
              color: "var(--text-muted)",
              lineHeight: 1.7,
              fontSize: "0.95rem",
            }}
          >
            {detail.summary}
          </p>
        </header>

        {/* Projects Breakdown */}
        <section>
          <p
            style={{
              fontSize: "0.72rem",
              color: "var(--text-faint)",
              textTransform: "uppercase",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.08em",
              marginBottom: "1.5rem",
            }}
          >
            02 / PROJECT BREAKDOWN
          </p>

          <div style={{ display: "grid", gap: "2.5rem" }}>
            {detail.projects.map((project, index) => (
              <article
                key={project.title}
                style={{
                  border: "0.5px solid var(--border-default)",
                  borderRadius: "14px",
                  padding: "1.75rem",
                  background: "var(--bg-primary)",
                  position: "relative",
                }}
                className="glass-card"
              >
                {/* Project Index Badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "1.5rem",
                    right: "1.5rem",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    color: "var(--text-faint)",
                  }}
                >
                  PROJ_0{index + 1}
                </div>

                <h2
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: "var(--text-primary)",
                    marginBottom: "0.25rem",
                    maxWidth: "80%",
                  }}
                >
                  {project.title}
                </h2>
                <p
                  style={{
                    fontSize: "0.82rem",
                    fontFamily: "var(--font-mono)",
                    color: "var(--text-faint)",
                    marginBottom: "1.25rem",
                  }}
                >
                  {project.role} &bull; {project.period}
                </p>

                {/* Problem */}
                <div style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: "0.35rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.02em",
                    }}
                  >
                    The Problem
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                    {project.problem}
                  </p>
                </div>

                {/* Approach */}
                <div style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: "0.35rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.02em",
                    }}
                  >
                    The Approach
                  </h3>
                  <ul style={{ paddingLeft: "1.2rem", display: "grid", gap: "0.35rem" }}>
                    {project.approach.map((point) => (
                      <li
                        key={point}
                        style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.55 }}
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Outcomes */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <h3
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: "0.35rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.02em",
                    }}
                  >
                    Key Outcomes
                  </h3>
                  <ul style={{ paddingLeft: "1.2rem", display: "grid", gap: "0.35rem" }}>
                    {project.outcomes.map((point) => (
                      <li
                        key={point}
                        style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.55 }}
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack */}
                <div>
                  <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag" style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem" }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

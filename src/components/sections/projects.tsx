"use client";

import Link from "next/link";
import { PROJECT_DETAILS } from "@/lib/projects";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-with-numeral" style={{ padding: "6rem 0" }}>
      <span className="section-numeral" aria-hidden>
        06
      </span>
      <div className="container-wide section-content">
        <header style={{ marginBottom: "2rem" }}>
          <p
            style={{
              fontSize: "0.76rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-faint)",
              marginBottom: "0.45rem",
              fontFamily: "var(--font-mono)",
            }}
          >
            06 / RECENT BUILDS
          </p>
          <AnimatedHeading
            as="h2"
            text="Build Portfolio"
            style={{ fontSize: "clamp(2rem, 4.2vw, 3rem)", letterSpacing: "-0.03em", fontWeight: 800 }}
          />
          <p style={{ marginTop: "0.6rem", color: "var(--text-muted)", maxWidth: "700px" }}>
            Each project has its own detail page with problem, approach, stack, and outcomes.
          </p>
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "0.9rem",
          }}
        >
          {PROJECT_DETAILS.map((project) => (
            <article
              key={project.slug}
              style={{
                border: "1px solid var(--border-default)",
                borderRadius: "14px",
                padding: "1.5rem",
                background: "var(--bg-primary)",
              }}
              className="glass-card"
            >
              <p style={{ fontSize: "0.74rem", color: "var(--text-faint)", textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                {project.status}
              </p>
              <h3 style={{ fontSize: "1.15rem", marginTop: "0.35rem", letterSpacing: "-0.01em", fontWeight: 700 }}>
                {project.title}
              </h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: "0.5rem", lineHeight: 1.6 }}>
                {project.summary}
              </p>

              <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap", marginTop: "0.8rem" }}>
                {project.stack.slice(0, 4).map((item) => (
                  <span key={item} className="tag" style={{ fontSize: "0.7rem" }}>
                    {item}
                  </span>
                ))}
              </div>

              <Link
                href={`/projects/${project.slug}`}
                style={{
                  display: "inline-block",
                  marginTop: "1.2rem",
                  fontSize: "0.84rem",
                  textDecoration: "none",
                  color: "var(--text-primary)",
                  borderBottom: "1px solid var(--text-primary)",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 600,
                }}
              >
                View details &rarr;
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

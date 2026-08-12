"use client";

import Link from "next/link";
import { CAREER, EDUCATION, SKILLS } from "@/lib/content";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-with-numeral" style={{ padding: "6rem 0" }}>
      <span className="section-numeral" aria-hidden>
        05
      </span>
      <div className="container-wide section-content">
        {/* Header */}
        <header style={{ marginBottom: "3rem" }}>
          <p
            style={{
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-faint)",
              marginBottom: "0.45rem",
              fontFamily: "var(--font-mono)",
            }}
          >
            05 / PROFESSIONAL TIMELINE
          </p>
          <AnimatedHeading
            as="h2"
            text="Professional Journey"
            style={{
              fontSize: "clamp(2rem, 4.2vw, 3rem)",
              letterSpacing: "-0.03em",
              fontWeight: 800,
              color: "var(--text-primary)",
            }}
          />
          <p style={{ marginTop: "0.6rem", color: "var(--text-muted)", maxWidth: "680px", fontSize: "0.95rem" }}>
            A clear timeline of companies, core responsibilities, and technologies. Click on any company to inspect detailed project-by-project case studies.
          </p>
        </header>

        {/* Career Timeline Cards */}
        <div style={{ display: "grid", gap: "1.5rem", marginBottom: "4rem" }}>
          {CAREER.map((item) => {
            let slug = "tcs";
            if (item.company.toLowerCase().includes("zinnia")) {
              slug = "zinnia";
            } else if (item.company.toLowerCase().includes("archer")) {
              slug = "archer";
            }

            return (
              <article
                key={`${item.company}-${item.period}`}
                style={{
                  border: "0.5px solid var(--border-default)",
                  borderRadius: "14px",
                  padding: "2rem",
                  background: "var(--bg-primary)",
                  position: "relative",
                  transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="glass-card"
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "1rem",
                    marginBottom: "1rem",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                        color: "var(--text-primary)",
                      }}
                    >
                      {item.role}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        color: "var(--text-muted)",
                        marginTop: "0.15rem",
                      }}
                    >
                      {item.company}
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      fontFamily: "var(--font-mono)",
                      color: "var(--text-faint)",
                    }}
                  >
                    {item.period}
                  </span>
                </div>

                <ul style={{ display: "grid", gap: "0.4rem", marginBottom: "1.5rem", paddingLeft: "1.2rem" }}>
                  {item.highlights.map((line) => (
                    <li
                      key={line}
                      style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}
                    >
                      {line}
                    </li>
                  ))}
                </ul>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "1rem",
                    borderTop: "0.5px solid var(--border-subtle)",
                    paddingTop: "1.25rem",
                  }}
                >
                  <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                    {item.tech.map((tech) => (
                      <span key={tech} className="tag" style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem" }}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/experience/${slug}`}
                    style={{
                      fontSize: "0.82rem",
                      fontFamily: "var(--font-mono)",
                      textDecoration: "none",
                      color: "var(--text-primary)",
                      borderBottom: "1px solid var(--text-primary)",
                      paddingBottom: "0.1rem",
                      fontWeight: 600,
                    }}
                  >
                    VIEW PROJECTS &rarr;
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Thin structural grid line */}
        <div style={{ margin: "3rem 0" }} className="grid-line-x" />

        {/* Education & Core Stack Split Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
            gap: "3rem",
          }}
        >
          {/* Education */}
          <section>
            <p
              style={{
                fontSize: "0.72rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--text-faint)",
                marginBottom: "1.5rem",
                fontFamily: "var(--font-mono)",
              }}
            >
              05.1 / ACADEMIC FOUNDATION
            </p>
            <div style={{ display: "grid", gap: "1rem" }}>
              {EDUCATION.map((edu) => (
                <article
                  key={`${edu.degree}-${edu.period}`}
                  style={{
                    border: "0.5px solid var(--border-default)",
                    borderRadius: "12px",
                    padding: "1.5rem",
                    background: "var(--bg-primary)",
                  }}
                  className="glass-card"
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.8rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <p style={{ fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.01em" }}>
                      {edu.degree}
                    </p>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontFamily: "var(--font-mono)",
                        color: "var(--text-faint)",
                      }}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: 500 }}>
                    {edu.field}
                  </p>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-faint)", marginTop: "0.25rem" }}>
                    {edu.institution} &bull; {edu.location}
                  </p>
                  {edu.note && (
                    <p
                      style={{
                        marginTop: "0.75rem",
                        fontSize: "0.8rem",
                        color: "var(--text-secondary)",
                        fontStyle: "italic",
                        borderTop: "0.5px solid var(--border-subtle)",
                        paddingTop: "0.65rem",
                      }}
                    >
                      &ldquo;{edu.note}&rdquo;
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* Core Stack */}
          <section>
            <p
              style={{
                fontSize: "0.72rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--text-faint)",
                marginBottom: "1.5rem",
                fontFamily: "var(--font-mono)",
              }}
            >
              05.2 / TECHNICAL CAPABILITIES
            </p>
            <div
              style={{
                border: "0.5px solid var(--border-default)",
                borderRadius: "12px",
                padding: "1.5rem",
                background: "var(--bg-primary)",
                display: "grid",
                gap: "1.25rem",
              }}
              className="glass-card"
            >
              {/* Languages */}
              <div>
                <p style={{ fontSize: "0.75rem", color: "var(--text-faint)", fontFamily: "var(--font-mono)", marginBottom: "0.5rem" }}>
                  LANGUAGES
                </p>
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  {SKILLS.languages.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Frameworks */}
              <div>
                <p style={{ fontSize: "0.75rem", color: "var(--text-faint)", fontFamily: "var(--font-mono)", marginBottom: "0.5rem" }}>
                  FRAMEWORKS
                </p>
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  {SKILLS.frameworks.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Data & DB */}
              <div>
                <p style={{ fontSize: "0.75rem", color: "var(--text-faint)", fontFamily: "var(--font-mono)", marginBottom: "0.5rem" }}>
                  DATA & DATABASES
                </p>
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  {SKILLS.data.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

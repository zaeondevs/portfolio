"use client";

import Link from "next/link";
import { CAREER } from "@/lib/content";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function ExperienceSection() {
  return (
    <section id="experience" style={{ padding: "6rem 0" }}>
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
            PROFESSIONAL TIMELINE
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
                className="glass-card m-card"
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

                {item.highlights.length > 0 && (
                  <ul className="bullet-list" style={{ display: "grid", gap: "0.4rem", marginBottom: "1.5rem", paddingLeft: "1.2rem" }}>
                    {item.highlights.map((line) => (
                      <li
                        key={line}
                        style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                )}

                {item.clients && (
                  <div style={{ display: "grid", gap: "1.25rem", marginBottom: "1.5rem" }}>
                    {item.clients.map((client) => (
                      <div
                        key={client.name}
                        className="client-block"
                        style={{ borderLeft: "2px solid var(--border-strong)", paddingLeft: "1rem" }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "baseline",
                            gap: "0.8rem",
                            flexWrap: "wrap",
                          }}
                        >
                          <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                            Client: {client.name}
                          </p>
                          <span
                            style={{ fontSize: "0.74rem", fontFamily: "var(--font-mono)", color: "var(--text-faint)" }}
                          >
                            {client.period}
                          </span>
                        </div>
                        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontStyle: "italic", marginTop: "0.1rem" }}>
                          {client.role}
                        </p>
                        <ul className="bullet-list" style={{ display: "grid", gap: "0.35rem", marginTop: "0.5rem", paddingLeft: "1.2rem" }}>
                          {client.points.map((point) => (
                            <li
                              key={point}
                              style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.6 }}
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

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

                  {item.type !== "break" && (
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
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

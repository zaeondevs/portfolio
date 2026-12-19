"use client";

import { EDUCATION } from "@/lib/content";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function EducationSection() {
  return (
    <section id="education" style={{ padding: "6rem 0" }}>
      <div className="container-wide section-content">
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
            ACADEMIC FOUNDATION
          </p>
          <AnimatedHeading
            as="h2"
            text="Education"
            style={{
              fontSize: "clamp(2rem, 4.2vw, 3rem)",
              letterSpacing: "-0.03em",
              fontWeight: 800,
              color: "var(--text-primary)",
            }}
          />
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {EDUCATION.map((edu) => (
            <article
              key={`${edu.degree}-${edu.period}`}
              style={{
                border: "0.5px solid var(--border-default)",
                borderRadius: "14px",
                padding: "2rem",
                background: "var(--bg-primary)",
              }}
              className="glass-card m-card"
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "1rem",
                  flexWrap: "wrap",
                  marginBottom: "0.5rem",
                }}
              >
                <h3 style={{ fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
                  {edu.degree}
                </h3>
                <span style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "var(--text-faint)" }}>
                  {edu.period}
                </span>
              </div>
              <p style={{ fontSize: "0.92rem", color: "var(--text-muted)", fontWeight: 600 }}>{edu.field}</p>
              <p style={{ fontSize: "0.84rem", color: "var(--text-faint)", marginTop: "0.2rem" }}>
                {edu.institution} &bull; {edu.location}
              </p>

              <ul
                className="bullet-list"
                style={{
                  display: "grid",
                  gap: "0.4rem",
                  marginTop: "1rem",
                  paddingTop: "1rem",
                  paddingLeft: "1.2rem",
                  borderTop: "0.5px solid var(--border-subtle)",
                }}
              >
                {edu.points.map((point) => (
                  <li key={point} style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

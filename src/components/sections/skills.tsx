"use client";

import { SKILL_GROUPS } from "@/lib/content";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function SkillsSection() {
  return (
    <section id="skills" style={{ padding: "6rem 0" }}>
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
            TECHNICAL CAPABILITIES
          </p>
          <AnimatedHeading
            as="h2"
            text="Skills"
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
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {SKILL_GROUPS.map((group) => (
            <article
              key={group.label}
              style={{
                border: "0.5px solid var(--border-default)",
                borderRadius: "14px",
                padding: "1.5rem",
                background: "var(--bg-primary)",
              }}
              className="glass-card m-card"
            >
              <h3
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--text-faint)",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 600,
                  marginBottom: "0.75rem",
                }}
              >
                {group.label}
              </h3>
              <ul className="bullet-list skills-list" style={{ display: "grid", gap: "0.35rem", paddingLeft: "1.2rem" }}>
                {group.items.map((item) => (
                  <li key={item} style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                    {item}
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

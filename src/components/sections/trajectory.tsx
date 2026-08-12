"use client";

import { AnimatedHeading } from "@/components/ui/animated-heading";

export function Trajectory() {
  return (
    <section id="trajectory" className="section-with-numeral" style={{ padding: "6rem 0" }}>
      <span className="section-numeral" aria-hidden>
        03
      </span>
      <div className="container-wide section-content">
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
          03 / CAREER
        </p>
        <AnimatedHeading
          as="h2"
          text="Trajectory."
          style={{
            fontSize: "clamp(2rem, 4.2vw, 3rem)",
            letterSpacing: "-0.03em",
            fontWeight: 800,
            marginBottom: "1.5rem",
          }}
        />
        <div style={{ maxWidth: "700px", display: "grid", gap: "1.2rem" }}>
          <p style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
            My career has spanned research, startups, and enterprise delivery. From ML research and test automation at TCS, to wearing every single hat at Archer (design, backend, scraping, deployment), to migrating legacy systems and building insurance core engines at Zinnia.
          </p>
          <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
            The teams varied widely. A 5-person seed startup where we did everything: code, design, infra, and coffee. A massive enterprise delivery team where critical compliance features touch dozens of stakeholders before they ship. Working across that range is the part that compounds.
          </p>
        </div>
      </div>
    </section>
  );
}

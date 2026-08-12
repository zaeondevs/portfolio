"use client";

import { AnimatedHeading } from "@/components/ui/animated-heading";

export function Approach() {
  return (
    <section id="approach" className="section-with-numeral" style={{ padding: "6rem 0" }}>
      <span className="section-numeral" aria-hidden>
        04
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
          04 / METHOD
        </p>
        <AnimatedHeading
          as="h2"
          text="Approach."
          style={{
            fontSize: "clamp(2rem, 4.2vw, 3rem)",
            letterSpacing: "-0.03em",
            fontWeight: 800,
            marginBottom: "1.5rem",
          }}
        />
        <div style={{ maxWidth: "700px", display: "grid", gap: "1.2rem" }}>
          <p style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
            Systems are built early, questioned often, and never precious. Every architectural decision has a reason behind it, telemetry is a first-class citizen, and unnecessary complexity gets left at the door so the solution can actually run reliably.
          </p>
          <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
            The process stays elastic enough to adapt to change, and consistent enough to deliver long-term value. I believe calisthenics and clean code share the same core principle: master the basics first.
          </p>
        </div>
      </div>
    </section>
  );
}

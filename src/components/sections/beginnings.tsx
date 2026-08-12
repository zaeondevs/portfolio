"use client";

import { AnimatedHeading } from "@/components/ui/animated-heading";

export function Beginnings() {
  return (
    <section id="beginnings" className="section-with-numeral" style={{ padding: "6rem 0" }}>
      <span className="section-numeral" aria-hidden>
        02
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
          02 / BACKGROUND
        </p>
        <AnimatedHeading
          as="h2"
          text="Beginnings."
          style={{
            fontSize: "clamp(2rem, 4.2vw, 3rem)",
            letterSpacing: "-0.03em",
            fontWeight: 800,
            marginBottom: "1.5rem",
          }}
        />
        <div style={{ maxWidth: "700px", display: "grid", gap: "1.2rem" }}>
          <p style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
            It started with computer science and a passion for automation. That curiosity found a more deliberate path: BCA, then MCA, while building software at scale.
          </p>
          <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
            Completing my MCA while working full-time taught me parallel processing in real life—discipline over comfort. Moving from enterprise systems to fast-paced startup teams taught me to balance robust engineering with rapid product iteration.
          </p>
        </div>
      </div>
    </section>
  );
}

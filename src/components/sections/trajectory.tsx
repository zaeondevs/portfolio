"use client";

import { AnimatedHeading } from "@/components/ui/animated-heading";

export function Trajectory() {
  return (
    <section id="trajectory" style={{ padding: "6rem 0" }}>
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
          CAREER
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
            My career has spanned AI research, life sciences, healthcare, PropTech and InsurTech. From AI applications at TCS Research and full-stack work for Eli Lilly, to moving Humana&apos;s monoliths onto Spring Boot microservices and Kafka, to financial data APIs at Archer, to greenfield microservices and Go/.NET-to-Java migrations at Zinnia.
          </p>
          <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
            The teams varied widely. At Archer I was one of 5 engineers in the entire tech team. At TCS I worked inside large, cross-functional Agile teams for global clients. Working across that range is the part that compounds.
          </p>
        </div>
      </div>
    </section>
  );
}

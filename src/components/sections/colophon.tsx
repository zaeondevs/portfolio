"use client";

import { AnimatedHeading } from "@/components/ui/animated-heading";

export function Colophon() {
  return (
    <section id="colophon" className="section-with-numeral" style={{ padding: "6rem 0" }}>
      <span className="section-numeral" aria-hidden>
        08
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
          08 / CRAFT
        </p>
        <AnimatedHeading
          as="h2"
          text="Colophon."
          style={{
            fontSize: "clamp(2rem, 4.2vw, 3rem)",
            letterSpacing: "-0.03em",
            fontWeight: 800,
            marginBottom: "1.5rem",
          }}
        />
        <div style={{ maxWidth: "700px", display: "grid", gap: "1.2rem" }}>
          <p style={{ fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
            No bloat, no unnecessary ornaments. This portfolio is built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion 12. Deployed on Vercel.
          </p>
          <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
            Minimal client-side JavaScript, used only for progressive enhancement. Every design decision is a code decision. What remains is fast, legible, and mine to maintain. No drift between intent and artifact.
          </p>
        </div>
      </div>
    </section>
  );
}

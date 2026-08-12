"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { WRITING_TAKES } from "@/lib/content";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function WritingsTakes() {
  const shouldReduce = useReducedMotion();

  return (
    <section id="takes" className="section-with-numeral" style={{ padding: "6rem 0" }} aria-label="Writings and takes">
      <span className="section-numeral" aria-hidden>
        07
      </span>
      <div className="container-wide section-content">
        <div style={{ marginBottom: "1.6rem" }}>
          <p
            style={{
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-faint)",
              marginBottom: "0.4rem",
              fontFamily: "var(--font-mono)",
            }}
          >
            07 / WRITING
          </p>
          <AnimatedHeading
            as="h2"
            text="Writings & Takes"
            style={{
              fontSize: "clamp(2rem, 4.2vw, 3rem)",
              letterSpacing: "-0.03em",
              fontWeight: 800,
            }}
          />
          <p style={{ color: "var(--text-muted)", marginTop: "0.35rem", maxWidth: "640px" }}>
            Field notes on systems, engineering decisions, and product execution.
          </p>
        </div>

        <div style={{ borderTop: "0.5px solid var(--border-default)" }}>
          {WRITING_TAKES.map((take, idx) => (
            <motion.article
              key={take.slug}
              initial={shouldReduce ? undefined : { opacity: 0, y: 14 }}
              whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.42 }}
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(140px, 180px) minmax(0, 1fr) auto",
                gap: "1rem",
                alignItems: "start",
                padding: "1rem 0",
                borderBottom: "0.5px solid var(--border-default)",
              }}
            >
              <p
                style={{
                  fontSize: "0.73rem",
                  color: "var(--text-faint)",
                  fontFamily: "var(--font-mono)",
                  textTransform: "uppercase",
                }}
              >
                {take.date}
              </p>
              <div>
                <h3 style={{ margin: 0 }}>
                  <Link
                    href={`/takes/${take.slug}`}
                    style={{
                      fontSize: "1rem",
                      color: "var(--text-primary)",
                      letterSpacing: "-0.01em",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    {take.title}
                  </Link>
                </h3>
                <p style={{ marginTop: "0.35rem", color: "var(--text-muted)", fontSize: "0.88rem" }}>
                  {take.excerpt}
                </p>
              </div>
              <span
                style={{
                  fontSize: "0.7rem",
                  color: "var(--text-muted)",
                  border: "0.5px solid var(--border-default)",
                  borderRadius: "999px",
                  padding: "0.2rem 0.55rem",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-mono)",
                  whiteSpace: "nowrap",
                }}
              >
                {take.tag}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

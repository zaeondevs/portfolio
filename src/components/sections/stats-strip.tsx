"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { CountUp } from "@/components/ui/count-up";
import { staggerContainer, bounceIn } from "@/lib/animations";
import { GlassPanel } from "@/components/effects/glass-panel";

const STATS = [
  { value: 7, suffix: "+", label: "Years of experience" },
  { value: 3, suffix: "", label: "Companies contributed to" },
  { value: 5, suffix: "", label: "Core languages mastered" },
  { value: 2, suffix: "", label: "Degrees earned (while working)" },
];

export function StatsStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduce = useReducedMotion();

  return (
    <section
      aria-label="Career highlights"
      ref={ref}
      style={{
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
        padding: "3rem 0",
        background: "var(--bg-primary)",
      }}
    >
      <div className="container-wide">
        <motion.div
          variants={shouldReduce ? {} : staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "2rem",
          }}
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={shouldReduce ? {} : bounceIn}
              style={{ textAlign: "center" }}
            >
              <GlassPanel style={{ padding: "1.25rem 0.9rem", borderRadius: "14px" }}>
                <p
                  style={{
                    fontSize: "clamp(2rem, 4vw, 2.8rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.04em",
                    color: "var(--text-primary)",
                    lineHeight: 1,
                    marginBottom: "0.35rem",
                  }}
                >
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.4 }}>
                  {stat.label}
                </p>
              </GlassPanel>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useGameState } from "@/hooks/use-game-state";
import { AnimatedHeading } from "@/components/ui/animated-heading";

const checkpoints = [
  {
    id: "experience",
    label: "Experience",
    href: "/#experience",
    description: "Organizations, responsibilities, outcomes.",
    index: "01",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/#projects",
    description: "What I built and why it matters.",
    index: "02",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
    description: "Reach out for collaboration.",
    index: "03",
  },
  {
    id: "takes",
    label: "Takes",
    href: "/#takes",
    description: "Read writing pages and engineering notes.",
    index: "04",
  },
];

/* Lightweight quest flow: discover core pages in sequence */
export function QuestMap() {
  const shouldReduce = useReducedMotion();
  const game = useGameState(checkpoints.length);

  return (
    <section className="section-with-numeral" aria-label="Quest map" style={{ padding: "4rem 0 6rem" }}>
      <span className="section-numeral" aria-hidden>
        02
      </span>
      <div className="container-wide section-content">
        <div style={{ marginBottom: "2rem" }}>
          <p
            style={{
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-faint)",
              marginBottom: "0.35rem",
              fontFamily: "var(--font-mono)",
            }}
          >
            01 / NAVIGATION MAP
          </p>
          <AnimatedHeading
            as="h2"
            text="Quest Map"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.02em", fontWeight: 800 }}
          />
          <p style={{ color: "var(--text-muted)", marginTop: "0.4rem", maxWidth: "560px", fontSize: "0.9rem" }}>
            A clean discovery path: understand background, inspect projects, then connect.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "1.2rem",
          }}
        >
          {checkpoints.map((step, index) => {
            const unlocked = game.isUnlocked(step.id);
            return (
              <motion.div
                key={step.id}
                initial={shouldReduce ? {} : { opacity: 0, y: 16 }}
                whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.4 }}
              >
                <Link
                  href={step.href}
                  onMouseEnter={() => game.unlock(step.id, 10)}
                  style={{
                    display: "block",
                    textDecoration: "none",
                    border: "0.5px solid var(--border-default)",
                    borderRadius: "12px",
                    padding: "1.5rem",
                    color: "inherit",
                    background: "var(--bg-primary)",
                    transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  className="glass-card"
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "1rem",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.75rem",
                        color: "var(--text-faint)",
                      }}
                    >
                      STEP {step.index}
                    </span>
                    {unlocked && (
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.65rem",
                          color: "var(--text-primary)",
                          border: "0.5px solid var(--text-primary)",
                          padding: "0.1rem 0.4rem",
                          borderRadius: "4px",
                        }}
                      >
                        DISCOVERED
                      </span>
                    )}
                  </div>
                  <p
                    style={{
                      fontSize: "1.15rem",
                      fontWeight: 800,
                      color: "var(--text-primary)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {step.label}
                  </p>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.5rem", lineHeight: 1.5 }}>
                    {step.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "var(--font-mono)",
            fontSize: "0.74rem",
            color: "var(--text-faint)",
            borderTop: "0.5px solid var(--border-default)",
            paddingTop: "1rem",
          }}
        >
          <span>PROGRESS: {game.progress}%</span>
          <span>SCORE: {game.score} PTS</span>
        </div>
      </div>
    </section>
  );
}

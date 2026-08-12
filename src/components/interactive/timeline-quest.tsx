"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CAREER, EDUCATION } from "@/lib/content";
import { useGameState } from "@/hooks/use-game-state";
import { SceneShell } from "./scene-shell";

const QUEST_ITEMS = [
  ...CAREER.map((item) => ({ id: `career-${item.company}`, label: item.company, detail: item.role })),
  ...EDUCATION.map((item) => ({ id: `edu-${item.degree}`, label: item.degree, detail: item.institution })),
];

export function TimelineQuest() {
  const shouldReduce = useReducedMotion();
  const game = useGameState(QUEST_ITEMS.length);

  return (
    <SceneShell chapter="Chapter 03" title="Timeline Quest">
      <div style={{ position: "relative", paddingLeft: "1.2rem" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "7px",
            width: "2px",
            background: "color-mix(in srgb, var(--text-faint) 35%, transparent)",
          }}
        />
        <div style={{ display: "grid", gap: "0.8rem" }}>
          {QUEST_ITEMS.map((item, index) => {
            const unlocked = game.isUnlocked(item.id);
            return (
              <motion.button
                key={item.id}
                onClick={() => game.unlock(item.id, 14)}
                initial={shouldReduce ? {} : { opacity: 0, x: -16 }}
                whileInView={shouldReduce ? {} : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04, duration: 0.45 }}
                whileHover={shouldReduce ? {} : { x: 4 }}
                style={{
                  textAlign: "left",
                  border: "1px solid",
                  borderColor: unlocked ? "var(--text-primary)" : "var(--border-default)",
                  borderRadius: "12px",
                  background: unlocked
                    ? "color-mix(in srgb, var(--text-primary) 12%, transparent)"
                    : "var(--bg-primary)",
                  padding: "0.8rem 0.9rem",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: "-1.05rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: unlocked ? "var(--text-primary)" : "var(--bg-primary)",
                    border: "2px solid var(--text-primary)",
                  }}
                />
                <p style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  {item.label}
                </p>
                <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{item.detail}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
}

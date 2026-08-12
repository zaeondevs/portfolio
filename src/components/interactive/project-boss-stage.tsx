"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROJECTS } from "@/lib/content";
import { useGameState } from "@/hooks/use-game-state";
import { SceneShell } from "./scene-shell";

export function ProjectBossStage() {
  const shouldReduce = useReducedMotion();
  const [charge, setCharge] = useState<Record<string, number>>({});
  const game = useGameState(PROJECTS.length);

  const chargeProject = (id: string) => {
    setCharge((prev) => {
      const next = Math.min(100, (prev[id] ?? 0) + 20);
      if (next === 100) game.unlock(id, 20);
      return { ...prev, [id]: next };
    });
  };

  return (
    <SceneShell chapter="Chapter 04" title="Project Boss Stage">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: "0.9rem",
        }}
      >
        {PROJECTS.map((project, idx) => {
          const id = project.title;
          const progress = charge[id] ?? 0;
          const completed = game.isUnlocked(id);
          return (
            <motion.button
              key={project.title}
              onClick={() => chargeProject(id)}
              initial={shouldReduce ? {} : { opacity: 0, y: 14 }}
              whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.45 }}
              whileHover={shouldReduce ? {} : { rotateX: -4, rotateY: 4, scale: 1.02 }}
              style={{
                textAlign: "left",
                border: "1px solid",
                borderColor: completed ? "var(--text-primary)" : "var(--border-default)",
                borderRadius: "14px",
                padding: "1rem",
                background: completed
                  ? "color-mix(in srgb, var(--text-primary) 12%, transparent)"
                  : "var(--bg-primary)",
                cursor: "pointer",
                transformPerspective: "800px",
              }}
            >
              <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                {project.title}
              </p>
              <p
                style={{
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  marginTop: "0.4rem",
                  lineHeight: 1.5,
                }}
              >
                {project.description}
              </p>

              <div style={{ marginTop: "0.85rem" }}>
                <div
                  style={{
                    width: "100%",
                    height: "6px",
                    borderRadius: "999px",
                    background: "color-mix(in srgb, var(--text-faint) 20%, transparent)",
                    overflow: "hidden",
                  }}
                >
                  <motion.div
                    style={{
                      width: `${progress}%`,
                      height: "100%",
                      background: "var(--text-primary)",
                    }}
                  />
                </div>
                <p style={{ fontSize: "0.72rem", color: "var(--text-faint)", marginTop: "0.35rem" }}>
                  Charge: {progress}% {completed ? " • Defeated" : ""}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </SceneShell>
  );
}

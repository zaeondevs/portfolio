"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SKILLS } from "@/lib/content";
import { useGameState } from "@/hooks/use-game-state";
import { SceneShell } from "./scene-shell";

const SKILL_NODES = [...SKILLS.languages, ...SKILLS.frameworks, ...SKILLS.data].slice(0, 12);

export function SkillsArena() {
  const shouldReduce = useReducedMotion();
  const game = useGameState(SKILL_NODES.length);

  return (
    <SceneShell chapter="Chapter 02" title="Skills Arena">
      <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "2fr 1fr" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
            gap: "0.75rem",
          }}
        >
          {SKILL_NODES.map((skill, index) => {
            const unlocked = game.isUnlocked(skill);
            return (
              <motion.button
                key={skill}
                onClick={() => game.unlock(skill, 12)}
                whileHover={shouldReduce ? {} : { scale: 1.04, y: -4 }}
                whileTap={shouldReduce ? {} : { scale: 0.96 }}
                initial={shouldReduce ? {} : { opacity: 0, y: 16 }}
                whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.02, duration: 0.45 }}
                style={{
                  border: "1px solid",
                  borderColor: unlocked ? "var(--text-primary)" : "var(--border-default)",
                  background: unlocked
                    ? "color-mix(in srgb, var(--text-primary) 14%, transparent)"
                    : "var(--bg-primary)",
                  color: "var(--text-primary)",
                  borderRadius: "12px",
                  padding: "0.8rem",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {skill}
              </motion.button>
            );
          })}
        </div>

        <div
          style={{
            border: "1px solid var(--border-default)",
            borderRadius: "12px",
            padding: "1rem",
            background: "var(--bg-secondary)",
            alignSelf: "start",
          }}
        >
          <p style={{ fontSize: "0.75rem", color: "var(--text-faint)", marginBottom: "0.45rem" }}>
            Arena Progress
          </p>
          <p style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--text-primary)" }}>
            {game.progress}%
          </p>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.45rem" }}>
            Score: {game.score}
          </p>
          <p style={{ fontSize: "0.75rem", color: "var(--text-faint)", marginTop: "0.7rem" }}>
            Tap skills to unlock your stack map.
          </p>
        </div>
      </div>
    </SceneShell>
  );
}

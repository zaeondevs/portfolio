"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface SceneShellProps {
  chapter: string;
  title: string;
  children: React.ReactNode;
}

/* Chapter wrapper with scene progress bar and cinematic reveal */
export function SceneShell({ chapter, title, children }: SceneShellProps) {
  const ref = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        padding: "3rem 0",
      }}
    >
      <div className="container-wide">
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={shouldReduce ? {} : { opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "1rem" }}
        >
          <p
            style={{
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-faint)",
              marginBottom: "0.35rem",
            }}
          >
            {chapter}
          </p>
          <h2
            style={{
              fontSize: "clamp(1.4rem, 2.8vw, 2rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              marginBottom: "0.55rem",
            }}
          >
            {title}
          </h2>
          <div
            style={{
              width: "100%",
              height: "2px",
              background: "color-mix(in srgb, var(--text-faint) 24%, transparent)",
              overflow: "hidden",
              borderRadius: "999px",
            }}
          >
            <motion.div
              style={{
                height: "100%",
                background: "var(--text-primary)",
                scaleX: progressScale,
                transformOrigin: "0% 50%",
              }}
            />
          </div>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

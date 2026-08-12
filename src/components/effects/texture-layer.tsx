"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TextureLayerProps {
  opacity?: number;
}

/* Creamy animated grain + vignette layer */
export function TextureLayer({ opacity = 1 }: TextureLayerProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
      }}
    >
      <motion.div
        animate={shouldReduce ? {} : { opacity: [0.4, 0.58, 0.44] }}
        transition={{ duration: 7.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at center, transparent 42%, color-mix(in srgb, var(--glow-soft) 74%, transparent) 100%), url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E\")",
          mixBlendMode: "soft-light",
        }}
      />
      <motion.div
        animate={
          shouldReduce
            ? {}
            : {
                opacity: [0.12, 0.2, 0.14],
                scale: [1, 1.02, 1],
              }
        }
        transition={{ duration: 8.6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 15% 20%, color-mix(in srgb, var(--text-primary) 12%, transparent), transparent 32%), radial-gradient(circle at 85% 78%, color-mix(in srgb, var(--text-primary) 10%, transparent), transparent 30%)",
          mixBlendMode: "overlay",
        }}
      />
    </motion.div>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useCursorPhysics } from "@/hooks/use-cursor-physics";

/* Only devices with a real mouse get the cursor effect. On touch screens there is
   no pointer, so the glow would sit stuck over the page (very visible in light mode). */
const FINE_POINTER = "(hover: hover) and (pointer: fine)";
function subscribePointer(onChange: () => void) {
  const media = window.matchMedia(FINE_POINTER);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function CursorLayer() {
  const shouldReduce = useReducedMotion();
  const hasMouse = useSyncExternalStore(
    subscribePointer,
    () => window.matchMedia(FINE_POINTER).matches,
    () => false,
  );
  if (shouldReduce || !hasMouse) return null;
  return <CursorVisuals />;
}

/* Global cinematic cursor visuals with velocity-reactive blobs and trails */
function CursorVisuals() {
  const { x, y, velocity, points } = useCursorPhysics();

  const springX = useSpring(x, { stiffness: 190, damping: 24 });
  const springY = useSpring(y, { stiffness: 190, damping: 24 });
  const blurStrength = useTransform(() => Math.min(18, 6 + velocity * 1.2));
  const scaleStrength = useTransform(() => 1 + Math.min(0.35, velocity * 0.015));
  const mainBlurFilter = useTransform(blurStrength, (value) => `blur(${value}px)`);
  const ringBlurFilter = useTransform(
    blurStrength,
    (value) => `blur(${Math.max(2, value * 0.3)}px)`,
  );
  const ringScale = useTransform(scaleStrength, (value) => value * 0.95);
  const visiblePoints = velocity < 0.25 ? [] : points;

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 45,
        /* hidden until the mouse first moves, so it never parks in the top-left corner */
        opacity: x === 0 && y === 0 ? 0 : 1,
        transition: "opacity 0.3s ease",
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          width: 180,
          height: 180,
          borderRadius: "50%",
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--text-primary) 24%, transparent), transparent 70%)",
          filter: mainBlurFilter,
          scale: scaleStrength,
          opacity: 0.55,
          mixBlendMode: "screen",
          willChange: "transform, filter, opacity",
        }}
      />

      <motion.div
        style={{
          position: "absolute",
          width: 78,
          height: 78,
          borderRadius: "50%",
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          border: "1px solid color-mix(in srgb, var(--text-primary) 28%, transparent)",
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--text-primary) 16%, transparent), transparent 72%)",
          filter: ringBlurFilter,
          scale: ringScale,
          opacity: 0.8,
          willChange: "transform, filter, opacity",
        }}
      />

      {visiblePoints.map((point) => {
        const ageProgress = point.age / 420;
        const size = 10 - ageProgress * 6;
        return (
          <motion.span
            key={point.id}
            style={{
              position: "absolute",
              left: point.x,
              top: point.y,
              width: `${size}px`,
              height: `${size}px`,
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              opacity: Math.max(0, 0.45 - ageProgress * 0.45),
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--text-primary) 40%, transparent), transparent 72%)",
            }}
          />
        );
      })}
    </div>
  );
}

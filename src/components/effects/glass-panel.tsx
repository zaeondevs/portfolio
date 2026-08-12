"use client";

import type { CSSProperties, ReactNode } from "react";

interface GlassPanelProps {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}

/* Shared cinematic glass card wrapper */
export function GlassPanel({ children, style, className }: GlassPanelProps) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
        borderRadius: "16px",
        boxShadow:
          "0 14px 34px color-mix(in srgb, var(--glow-soft) 70%, transparent), inset 0 1px 0 color-mix(in srgb, var(--glow-edge) 60%, transparent), inset 0 -1px 0 color-mix(in srgb, var(--text-primary) 10%, transparent)",
        backdropFilter: "blur(16px) saturate(120%)",
        WebkitBackdropFilter: "blur(16px) saturate(120%)",
        ...style,
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          pointerEvents: "none",
          background:
            "linear-gradient(140deg, color-mix(in srgb, var(--glow-edge) 28%, transparent), transparent 34%, color-mix(in srgb, var(--glow-edge) 14%, transparent))",
          opacity: 0.58,
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

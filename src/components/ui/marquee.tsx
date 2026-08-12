"use client";

import { useReducedMotion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  speed?: number;
}

/* Infinite horizontal ticker — pauses on hover, respects reduced motion */
export function Marquee({ items, speed = 30 }: MarqueeProps) {
  const shouldReduce = useReducedMotion();
  const doubled = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      style={{
        overflow: "hidden",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
        padding: "0.75rem 0",
        background: "var(--bg-secondary)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "2.5rem",
          width: "max-content",
          animation: shouldReduce ? "none" : `marquee-scroll ${speed}s linear infinite`,
          willChange: "transform",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.animationPlayState = "paused";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.animationPlayState = "running";
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              fontSize: "0.8rem",
              fontWeight: 500,
              color: "var(--text-muted)",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--border-strong)", display: "inline-block" }} />
            {item}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

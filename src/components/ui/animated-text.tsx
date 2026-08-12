"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

type HtmlTag = keyof React.JSX.IntrinsicElements;

interface AnimatedTextProps {
  text: string;
  el?: HtmlTag;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}

/* Splits text into words and animates each with a stagger */
export function AnimatedText({
  text,
  el = "p",
  className,
  style,
  delay = 0,
}: AnimatedTextProps) {
  const shouldReduce = useReducedMotion();
  const words = text.split(" ");
  const El = el as React.ElementType;

  if (shouldReduce) {
    return (
      <El className={className} style={style}>
        {text}
      </El>
    );
  }

  return (
    <El className={className} style={{ ...style, overflow: "hidden" }}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{ display: "inline-block", overflow: "hidden", marginRight: "0.28em", position: "relative" }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "110%" }}
            animate={{ y: ["110%", "0%", `${Math.sin(i * 0.7) * -3}px`, "0%"] }}
            transition={{
              duration: 0.7,
              delay: delay + i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
          <motion.span
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.35, 0] }}
            transition={{
              duration: 0.8,
              delay: delay + i * 0.06 + 0.18,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              color: "var(--text-primary)",
              filter: "blur(5px)",
              mixBlendMode: "screen",
              pointerEvents: "none",
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </El>
  );
}

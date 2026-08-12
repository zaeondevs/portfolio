"use client";

import type React from "react";
import { motion, useReducedMotion } from "framer-motion";

type HeadingTag = "h1" | "h2" | "h3" | "p";

interface AnimatedHeadingProps {
  text: string;
  as?: HeadingTag;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
}

const WORD_EASE = [0.16, 1, 0.3, 1] as const;

export function AnimatedHeading({
  text,
  as = "h1",
  className,
  style,
  delay = 0,
  stagger = 0.055,
}: Readonly<AnimatedHeadingProps>) {
  const shouldReduce = useReducedMotion();
  const Tag = as;
  const words = text.split(" ");

  if (shouldReduce) {
    return (
      <Tag className={className} style={style}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag className={className} style={style}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          style={{
            display: "inline-block",
            overflow: "hidden",
            marginRight: index === words.length - 1 ? 0 : "0.22em",
            verticalAlign: "bottom",
          }}
        >
          <motion.span
            style={{ display: "inline-block", transformOrigin: "50% 100%" }}
            initial={{ y: "110%", skewY: 3, rotateX: 8, opacity: 0 }}
            animate={{ y: "0%", skewY: 0, rotateX: 0, opacity: 1 }}
            transition={{
              delay: delay + index * stagger,
              duration: 0.72,
              ease: WORD_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

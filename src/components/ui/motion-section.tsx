"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { fadeUp, viewportConfig } from "@/lib/animations";

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/* Wraps a section with fade-up on scroll, respects reduced-motion */
export function MotionSection({ children, className, delay = 0 }: MotionSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={shouldReduce ? { duration: 0 } : { delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

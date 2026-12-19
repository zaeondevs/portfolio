"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface CountUpProps {
  end: number;
  suffix?: string;
  duration?: number;
}

/* Animated counter — triggers once when element enters viewport */
export function CountUp({ end, suffix = "", duration = 1200 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView || shouldReduce) return;

    let startTime: number | null = null;
    let frame = 0;
    const start = 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      /* easeOutQuart */
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.floor(start + (end - start) * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, end, duration, shouldReduce]);

  return (
    <span ref={ref}>
      {shouldReduce ? end : value}
      {suffix}
    </span>
  );
}

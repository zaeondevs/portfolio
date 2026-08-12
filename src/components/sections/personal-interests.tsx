"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PERSONAL, HOBBIES } from "@/lib/content";
import {
  sceneCutContainer,
  sceneCutItem,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";
import { ArrowRight } from "lucide-react";

export function PersonalInterests() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section id="experience" aria-label="Personal interests and activities" ref={ref} style={{ padding: "6rem 0" }}>
      <motion.div
        className="container-wide"
        variants={shouldReduce ? {} : sceneCutContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Section header */}
        <motion.div
          variants={shouldReduce ? {} : sceneCutItem}
          style={{ marginBottom: "3.5rem", y: headingY }}
        >
          <p style={{ fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
            Off the Clock
          </p>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            Life Beyond Code
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: "0.5rem", maxWidth: "520px", lineHeight: 1.6 }}>
            {PERSONAL.bio}
          </p>
        </motion.div>

        {/* Hobby cards */}
        <motion.div variants={shouldReduce ? {} : sceneCutItem}>
          <motion.div
            variants={shouldReduce ? {} : staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "1rem",
              marginBottom: "4rem",
            }}
          >
            {HOBBIES.map((hobby, i) => (
              <motion.div
                key={i}
                variants={shouldReduce ? {} : staggerItem}
                style={{
                  padding: "1.75rem",
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "14px",
                  transition: "border-color 0.2s ease",
                }}
              >
                <div style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>{hobby.icon}</div>
                <h3
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginBottom: "0.75rem",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {hobby.category}
                </h3>
                <ul
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.3rem",
                    listStyle: "none",
                  }}
                >
                  {hobby.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--text-muted)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                      }}
                    >
                      <span
                        style={{
                          width: "4px",
                          height: "4px",
                          borderRadius: "50%",
                          background: "var(--text-faint)",
                          flexShrink: 0,
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Currently section */}
        <motion.div
          variants={shouldReduce ? {} : sceneCutItem}
          style={{ marginBottom: "4rem" }}
        >
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>
            Currently
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "0.75rem" }}>
            {PERSONAL.currently.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.75rem",
                  padding: "1rem 1.25rem",
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "10px",
                }}
              >
                <ArrowRight size={14} style={{ color: "var(--text-faint)", marginTop: "3px", flexShrink: 0 }} />
                <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>{item}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Fun facts */}
        <motion.div
          variants={shouldReduce ? {} : sceneCutItem}
        >
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>
            A Few Things About Me
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "1rem" }}>
            {PERSONAL.funFacts.map((fact, i) => (
              <motion.div
                key={i}
                initial={shouldReduce ? {} : { opacity: 0, scale: 0.96 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.07 }}
                style={{
                  padding: "1.25rem",
                  background: i % 2 === 0 ? "var(--bg-inverse)" : "var(--bg-secondary)",
                  color: i % 2 === 0 ? "var(--text-inverse)" : "var(--text-primary)",
                  border: "1px solid",
                  borderColor: i % 2 === 0 ? "transparent" : "var(--border-subtle)",
                  borderRadius: "12px",
                  fontSize: "0.875rem",
                  lineHeight: 1.6,
                }}
              >
                <span style={{ fontSize: "1.1rem", marginRight: "0.4rem" }}>{["💡", "🤝", "⚡", "🧗"][i]}</span>
                {fact}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

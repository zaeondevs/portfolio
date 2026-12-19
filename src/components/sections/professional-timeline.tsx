"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { CAREER, EDUCATION, SKILLS } from "@/lib/content";
import { Tag } from "@/components/ui/tag";
import {
  MOTION,
  staggerContainer,
  staggerItem,
  dotBounce,
  nestedListContainer,
  nestedListItem,
  sceneCutContainer,
  sceneCutItem,
} from "@/lib/animations";
import { GraduationCap, Briefcase } from "lucide-react";

export function ProfessionalTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.22, 0.9], [0.6, 1, 1]);

  const timelineCard: Variants = {
    hidden: (direction: "left" | "right") => ({
      opacity: 0,
      x: direction === "left" ? -40 : 40,
    }),
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.56, ease: MOTION.easeCinematic },
    },
  };

  return (
    <section id="experience" aria-label="Experience & Education" ref={ref} style={{ padding: "6rem 0" }}>
      <motion.div
        className="container-wide"
        variants={shouldReduce ? {} : sceneCutContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Section header */}
        <motion.div
          variants={shouldReduce ? {} : sceneCutItem}
          style={{ marginBottom: "3.5rem", y: headingY, opacity: headingOpacity }}
        >
          <p style={{ fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
            Background
          </p>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            Experience & Education
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: "0.5rem", maxWidth: "480px", lineHeight: 1.6 }}>
            6+ years across healthcare, life sciences, PropTech and InsurTech — always building something real.
          </p>
        </motion.div>

        <motion.div
          variants={shouldReduce ? {} : sceneCutItem}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
            gap: "4rem",
          }}
        >
          {/* Career */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2rem" }}>
              <Briefcase size={16} style={{ color: "var(--text-muted)" }} />
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Career
              </span>
            </div>

            <motion.div
              variants={shouldReduce ? {} : staggerContainer}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              style={{ position: "relative" }}
            >
              {/* Vertical line */}
              <motion.div
                initial={shouldReduce ? {} : { scaleY: 0, originY: "top" }}
                animate={isInView ? { scaleY: 1 } : {}}
                transition={{ duration: 0.8, ease: MOTION.easeCinematic }}
                style={{
                  position: "absolute",
                  left: "9px",
                  top: "12px",
                  bottom: "0",
                  width: "1px",
                  background: "var(--line-color)",
                  transformOrigin: "top",
                }}
              />

              {CAREER.map((job, i) => (
                <motion.div
                  key={i}
                  variants={shouldReduce ? {} : timelineCard}
                  custom={i % 2 === 0 ? "left" : "right"}
                  style={{ display: "flex", gap: "1.5rem", marginBottom: "2.5rem", position: "relative" }}
                >
                  {/* Dot */}
                  <motion.div
                    variants={shouldReduce ? {} : dotBounce}
                    style={{
                      width: "19px",
                      height: "19px",
                      borderRadius: "50%",
                      background: job.type === "current" ? "var(--text-primary)" : "var(--bg-primary)",
                      border: `2px solid ${job.type === "current" ? "var(--text-primary)" : "var(--border-strong)"}`,
                      flexShrink: 0,
                      marginTop: "3px",
                      zIndex: 1,
                    }}
                  />

                  <div>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                      <div>
                        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
                          {job.role}
                        </h3>
                        <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", fontWeight: 500, marginTop: "1px" }}>
                          {job.company}
                          {job.type === "startup" && (
                            <span style={{ marginLeft: "0.4rem", fontSize: "0.72rem", padding: "0.1rem 0.4rem", background: "var(--bg-tertiary)", borderRadius: "4px", color: "var(--text-muted)" }}>
                              Startup
                            </span>
                          )}
                          {job.type === "current" && (
                            <span style={{ marginLeft: "0.4rem", fontSize: "0.72rem", padding: "0.1rem 0.4rem", background: "var(--bg-inverse)", borderRadius: "4px", color: "var(--text-inverse)" }}>
                              Current
                            </span>
                          )}
                        </p>
                      </div>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-faint)", fontWeight: 500, whiteSpace: "nowrap" }}>
                        {job.period}
                      </span>
                    </div>

                    <motion.ul
                      variants={shouldReduce ? {} : nestedListContainer}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                      style={{ marginTop: "0.75rem", listStyle: "none", display: "flex", flexDirection: "column", gap: "0.35rem" }}
                    >
                      {job.highlights.map((h, j) => (
                        <motion.li
                          key={j}
                          variants={shouldReduce ? {} : nestedListItem}
                          style={{
                            fontSize: "0.875rem",
                            color: "var(--text-muted)",
                            lineHeight: 1.55,
                            paddingLeft: "1rem",
                            position: "relative",
                          }}
                        >
                          <span style={{ position: "absolute", left: 0, color: "var(--text-faint)" }}>–</span>
                          {h}
                        </motion.li>
                      ))}
                    </motion.ul>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.75rem" }}>
                      {job.tech.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Education */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2rem" }}>
              <GraduationCap size={16} style={{ color: "var(--text-muted)" }} />
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Education
              </span>
            </div>

            <motion.div
              variants={shouldReduce ? {} : staggerContainer}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}
            >
              {EDUCATION.map((edu, i) => (
                <motion.div
                  key={i}
                  variants={shouldReduce ? {} : staggerItem}
                  style={{
                    padding: "1.5rem",
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "12px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "0.5rem" }}>
                    <div>
                      <span style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                        {edu.degree}
                      </span>
                    </div>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-faint)", fontWeight: 500, whiteSpace: "nowrap" }}>
                      {edu.period}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.25rem" }}>
                    {edu.field}
                  </p>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                    {edu.institution}
                  </p>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-faint)" }}>
                    {edu.location}
                  </p>
                  {edu.note && (
                    <p
                      style={{
                        marginTop: "0.75rem",
                        fontSize: "0.8rem",
                        color: "var(--text-secondary)",
                        fontStyle: "italic",
                        borderTop: "1px solid var(--border-subtle)",
                        paddingTop: "0.65rem",
                      }}
                    >
                      &ldquo;{edu.note}&rdquo;
                    </p>
                  )}
                </motion.div>
              ))}

              {/* Skills breakdown */}
              <motion.div
                variants={shouldReduce ? {} : staggerItem}
                style={{
                  padding: "1.5rem",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "12px",
                }}
              >
                <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: "1rem" }}>
                  Core Skills
                </p>
                <SkillsGrid />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function SkillsGrid() {
  const categories = [
    { label: "Languages", items: SKILLS.languages },
    { label: "Frameworks", items: SKILLS.frameworks },
    { label: "Data & DB", items: SKILLS.data },
    { label: "Infra", items: SKILLS.infra },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {categories.map((cat) => (
        <div key={cat.label}>
          <p style={{ fontSize: "0.75rem", color: "var(--text-faint)", fontWeight: 500, marginBottom: "0.4rem" }}>
            {cat.label}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            {cat.items.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

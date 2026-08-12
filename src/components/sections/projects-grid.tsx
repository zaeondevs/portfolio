"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { PROJECTS } from "@/lib/content";
import { GlassPanel } from "@/components/effects/glass-panel";
import {
  MOTION,
  sceneCutContainer,
  sceneCutItem,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";
import { ExternalLink, Zap, Construction } from "lucide-react";

export function ProjectsGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section id="projects" aria-label="Projects" ref={ref} style={{ padding: "6rem 0", background: "var(--bg-inverse)" }}>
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
          <p style={{ fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
            Side Projects
          </p>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--text-inverse)",
            }}
          >
            What I&apos;m Building
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "0.5rem", maxWidth: "480px", lineHeight: 1.6 }}>
            Long-horizon projects built for personal use — designed to compound over years, not ship fast.
          </p>
        </motion.div>

        <motion.div
          variants={shouldReduce ? {} : sceneCutItem}
        >
          <motion.div
          variants={shouldReduce ? {} : staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "1.25rem",
          }}
        >
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={i}
              project={project}
              shouldReduce={Boolean(shouldReduce)}
              variants={shouldReduce ? ({} as Variants) : staggerItem}
            />
          ))}

          {/* "More coming" card */}
          <motion.div
            variants={shouldReduce ? {} : staggerItem}
            style={{
              padding: "2rem",
              border: "1px dashed rgba(255,255,255,0.1)",
              borderRadius: "16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.75rem",
              minHeight: "200px",
            }}
          >
            <Zap size={24} style={{ color: "rgba(255,255,255,0.2)" }} />
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.3)", textAlign: "center" }}>
              More projects in progress.<br />Always shipping something.
            </p>
          </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function ProjectCard({
  project,
  shouldReduce,
  variants,
}: {
  project: (typeof PROJECTS)[number];
  shouldReduce: boolean;
  variants: Variants;
}) {
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const shineXRaw = useMotionValue(50);
  const shineYRaw = useMotionValue(50);
  const rotateX = useSpring(rotateXRaw, MOTION.springSmooth);
  const rotateY = useSpring(rotateYRaw, MOTION.springSmooth);
  const shineX = useSpring(shineXRaw, MOTION.springSmooth);
  const shineY = useSpring(shineYRaw, MOTION.springSmooth);
  const shineGradient = useMotionTemplate`radial-gradient(220px circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.22), transparent 65%)`;

  return (
    <motion.div
      variants={variants}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "16px",
        cursor: "default",
        transformPerspective: "800px",
        rotateX: shouldReduce ? 0 : rotateX,
        rotateY: shouldReduce ? 0 : rotateY,
      }}
      whileHover={
        shouldReduce
          ? {}
          : {
              scale: 1.01,
            }
      }
      onMouseMove={(event) => {
        if (shouldReduce) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        rotateYRaw.set((px - 0.5) * 16);
        rotateXRaw.set((0.5 - py) * 16);
        shineXRaw.set(px * 100);
        shineYRaw.set(py * 100);
      }}
      onMouseLeave={() => {
        rotateXRaw.set(0);
        rotateYRaw.set(0);
        shineXRaw.set(50);
        shineYRaw.set(50);
      }}
    >
      {!shouldReduce && (
        <motion.div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "16px",
            background: shineGradient,
            pointerEvents: "none",
          }}
        />
      )}

      <GlassPanel
        style={{
          padding: "2rem",
          borderRadius: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          minHeight: "100%",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 1 }}>
          <StatusBadge status={project.status} />
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label="Project link">
              <ExternalLink size={16} style={{ color: "var(--text-faint)" }} />
            </a>
          )}
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "var(--text-inverse)",
            letterSpacing: "-0.02em",
            lineHeight: 1.3,
            position: "relative",
            zIndex: 1,
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "0.875rem",
            color: "color-mix(in srgb, var(--text-inverse) 60%, transparent)",
            lineHeight: 1.65,
            position: "relative",
            zIndex: 1,
          }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "auto", position: "relative", zIndex: 1 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                display: "inline-flex",
                padding: "0.18rem 0.6rem",
                fontSize: "0.72rem",
                fontWeight: 500,
                border: "1px solid color-mix(in srgb, var(--text-inverse) 20%, transparent)",
                borderRadius: "999px",
                color: "color-mix(in srgb, var(--text-inverse) 48%, transparent)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </GlassPanel>
    </motion.div>
  );
}

function StatusBadge({ status }: { status: "building" | "live" | "concept" }) {
  const config = {
    building: { label: "Building", icon: <Construction size={11} />, color: "rgba(255,255,255,0.7)", bg: "rgba(255,255,255,0.07)" },
    live: { label: "Live", icon: <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />, color: "rgba(255,255,255,0.7)", bg: "rgba(34,197,94,0.1)" },
    concept: { label: "Concept", icon: <Zap size={11} />, color: "rgba(255,255,255,0.4)", bg: "rgba(255,255,255,0.04)" },
  };

  const c = config[status];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.3rem",
        padding: "0.2rem 0.6rem",
        fontSize: "0.72rem",
        fontWeight: 500,
        background: c.bg,
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "999px",
        color: c.color,
      }}
    >
      {c.icon}
      {c.label}
    </span>
  );
}

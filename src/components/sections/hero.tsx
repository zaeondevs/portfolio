"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, MapPin, Briefcase } from "lucide-react";
import { META, PERSONAL, SKILLS } from "@/lib/content";
import { Tag } from "@/components/ui/tag";
import { AnimatedText } from "@/components/ui/animated-text";
import { useCursorPhysics } from "@/hooks/use-cursor-physics";
import { TextureLayer } from "@/components/effects/texture-layer";
import { MOTION } from "@/lib/animations";

interface HeroProps {
  mode: "professional" | "personal";
}

const floatingOrbs = [
  { top: "14%", left: "8%", size: 230, opacity: 0.2, duration: 9 },
  { top: "72%", left: "68%", size: 290, opacity: 0.14, duration: 13 },
  { top: "30%", left: "78%", size: 170, opacity: 0.12, duration: 11 },
  { top: "68%", left: "16%", size: 160, opacity: 0.1, duration: 15 },
];

export function Hero({ mode }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();
  const { x: mouseX, y: mouseY, velocity } = useCursorPhysics();

  const spotlightXRaw = useMotionValue(0);
  const spotlightYRaw = useMotionValue(0);
  const spotlightX = useSpring(spotlightXRaw, MOTION.springSmooth);
  const spotlightY = useSpring(spotlightYRaw, MOTION.springSmooth);
  const spotlightSize = useTransform(() => 360 + Math.min(320, velocity * 55));
  const spotlightBackground = useMotionTemplate`radial-gradient(${spotlightSize}px circle at ${spotlightX}px ${spotlightY}px, color-mix(in srgb, var(--glow-edge) 70%, transparent), rgba(255,255,255,0.25) 38%, rgba(255,255,255,0.08) 62%, transparent 78%)`;
  const haloBackground = useMotionTemplate`radial-gradient(${spotlightSize}px circle at ${spotlightX}px ${spotlightY}px, color-mix(in srgb, var(--text-primary) 22%, transparent), transparent 72%)`;

  const headingMain = mode === "professional" ? "Senior Software Engineer" : "Builder. Athlete.";
  const headingSub = mode === "professional" ? "& Backend Architect" : "Perpetual learner.";

  const tags = useMemo(
    () =>
      mode === "professional"
        ? [...SKILLS.languages, ...SKILLS.frameworks.slice(0, 3)]
        : [...PERSONAL.sports.slice(0, 3), ...PERSONAL.growth.slice(0, 3)],
    [mode],
  );

  useEffect(() => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    spotlightXRaw.set(mouseX - rect.left);
    spotlightYRaw.set(mouseY - rect.top);
  }, [mouseX, mouseY, spotlightXRaw, spotlightYRaw]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="Introduction"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "var(--bg-primary)",
        paddingTop: "80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          opacity: shouldReduce ? 0 : 1,
          pointerEvents: "none",
          background: spotlightBackground,
        }}
      />
      <motion.div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          opacity: shouldReduce ? 0 : 1,
          pointerEvents: "none",
          background: haloBackground,
          mixBlendMode: "screen",
        }}
      />

      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)",
          backgroundSize: "58px 58px",
          opacity: 0.28,
          maskImage:
            "radial-gradient(ellipse 82% 62% at 50% 0%, black 42%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 62% at 50% 0%, black 42%, transparent 100%)",
          pointerEvents: "none",
        }}
      />
      <TextureLayer opacity={shouldReduce ? 0 : 1} />

      {!shouldReduce &&
        floatingOrbs.map((orb, index) => (
          <motion.div
            key={index}
            aria-hidden
            animate={{ x: [0, 22, -16, 0], y: [0, -18, 12, 0], scale: [1, 1.08, 0.96, 1] }}
            transition={{
              duration: orb.duration,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              top: orb.top,
              left: orb.left,
              width: `${orb.size}px`,
              height: `${orb.size}px`,
              borderRadius: "50%",
              background: "var(--bg-inverse)",
              opacity: orb.opacity,
              filter: "blur(88px)",
              pointerEvents: "none",
            }}
          />
        ))}

      <div
        className="container-wide"
        style={{ width: "100%", position: "relative", zIndex: 2 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: MOTION.easeCinematic }}
          style={{ maxWidth: "860px" }}
        >
          <motion.span
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.35rem 0.95rem",
              border: "1px solid var(--border-default)",
              borderRadius: "999px",
              fontSize: "0.78rem",
              fontWeight: 500,
              color: "var(--text-secondary)",
              background: "color-mix(in srgb, var(--bg-secondary) 86%, transparent)",
              marginBottom: "1.5rem",
              backdropFilter: "blur(6px)",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "var(--text-primary)",
                display: "inline-block",
              }}
            />
            {mode === "professional"
              ? "Open to senior roles & consulting"
              : "Building in public • Mentoring"}
          </motion.span>

          <motion.h1
            animate={
              shouldReduce
                ? {}
                : {
                    textShadow: [
                      "0 0 0px color-mix(in srgb, var(--text-primary) 0%, transparent)",
                      "0 0 28px color-mix(in srgb, var(--text-primary) 18%, transparent)",
                      "0 0 0px color-mix(in srgb, var(--text-primary) 0%, transparent)",
                    ],
                  }
            }
            transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            style={{
              fontSize: "clamp(3rem, 7vw, 5.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.02,
              marginBottom: "1.2rem",
              color: "var(--text-primary)",
            }}
          >
            <CharacterLine text={headingMain} startDelay={0.22} />
            <span
              style={{
                display: "block",
                color: "var(--text-muted)",
                fontWeight: 420,
              }}
            >
              <CharacterLine text={headingSub} startDelay={0.55} />
            </span>
          </motion.h1>

          <AnimatedText
            text={mode === "professional" ? META.bio : PERSONAL.bio}
            delay={0.52}
            style={{
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: "var(--text-secondary)",
              lineHeight: 1.72,
              maxWidth: "620px",
              marginBottom: "1.5rem",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.65 }}
            style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", marginBottom: "2.25rem" }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.35rem",
                fontSize: "0.85rem",
                color: "var(--text-muted)",
              }}
            >
              <MapPin size={14} />
              {META.location}
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.35rem",
                fontSize: "0.85rem",
                color: "var(--text-muted)",
              }}
            >
              <Briefcase size={14} />
              6+ years experience
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.72 }}
            style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2.4rem" }}
          >
            {tags.map((tag) => (
              <motion.div
                key={tag}
                whileHover={shouldReduce ? {} : { y: -4, scale: 1.04 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Tag>{tag}</Tag>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.84 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <MagneticButton href="#contact" primary>
              {mode === "professional" ? "Get in touch" : "Say hello"}
            </MagneticButton>
            <MagneticButton href="#experience">
              {mode === "professional" ? "View experience" : "See what I'm building"}
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

          <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        style={{
          position: "absolute",
          bottom: "2.1rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
        }}
      >
        <motion.div
          animate={shouldReduce ? {} : { y: [0, 7, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={18} style={{ color: "var(--text-faint)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}

function CharacterLine({ text, startDelay }: { text: string; startDelay: number }) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) return <>{text}</>;

  return (
    <>
      {Array.from(text).map((char, index) => (
        <span
          key={`${char}-${index}`}
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "top",
            whiteSpace: char === " " ? "pre" : "normal",
          }}
        >
          <motion.span
            initial={{ y: "122%" }}
            animate={{ y: [ "122%", "0%", "-3%", "0%" ] }}
            transition={{
              duration: 0.78,
              delay: startDelay + index * 0.024,
              ease: MOTION.easeCinematic,
            }}
            style={{
              display: "inline-block",
              textShadow:
                index % 4 === 0
                  ? "0 0 12px color-mix(in srgb, var(--text-primary) 24%, transparent)"
                  : "none",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </>
  );
}

function MagneticButton({
  href,
  primary = false,
  children,
}: {
  href: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  const shouldReduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, MOTION.springSnappy);
  const springY = useSpring(y, MOTION.springSnappy);
  const rotate = useTransform(springX, [-8, 8], [-3, 3]);

  return (
    <motion.a
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.78rem 1.55rem",
        borderRadius: "10px",
        textDecoration: "none",
        fontWeight: primary ? 650 : 500,
        fontSize: "0.9rem",
        letterSpacing: "-0.01em",
        background: primary ? "var(--bg-inverse)" : "transparent",
        color: primary ? "var(--text-inverse)" : "var(--text-primary)",
        border: primary ? "1px solid transparent" : "1px solid var(--border-default)",
        x: shouldReduce ? 0 : springX,
        y: shouldReduce ? 0 : springY,
        rotate: shouldReduce ? 0 : rotate,
      }}
      whileHover={shouldReduce ? {} : { scale: 1.03 }}
      whileTap={shouldReduce ? {} : { scale: 0.98 }}
      onMouseMove={(event) => {
        if (shouldReduce) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const px = event.clientX - rect.left - rect.width / 2;
        const py = event.clientY - rect.top - rect.height / 2;
        const clamp = (value: number) => Math.max(-8, Math.min(8, value));
        x.set(clamp(px * 0.16));
        y.set(clamp(py * 0.16));
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}


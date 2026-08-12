"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { META } from "@/lib/content";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/social-icons";
import { MOTION, sceneCutContainer, sceneCutItem } from "@/lib/animations";

interface ContactCtaProps {
  mode: "professional" | "personal";
}

export function ContactCta({ mode }: ContactCtaProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const socials = [
    { href: META.github, label: "GitHub", icon: <GithubIcon size={20} /> },
    { href: META.linkedin, label: "LinkedIn", icon: <LinkedinIcon size={20} /> },
    { href: META.twitter, label: "Twitter / X", icon: <XIcon size={20} /> },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact"
      ref={ref}
      style={{ padding: "7rem 0", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-subtle)" }}
    >
      <motion.div
        className="container-narrow"
        style={{ textAlign: "center" }}
        variants={shouldReduce ? {} : sceneCutContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div
          variants={shouldReduce ? {} : sceneCutItem}
        >
          <p style={{ fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.1em", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Get in Touch
          </p>

          <motion.h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: "1rem",
              y: headingY,
            }}
          >
            {mode === "professional"
              ? "Let's build something."
              : "Let's connect."}
          </motion.h2>

          <p
            style={{
              fontSize: "1rem",
              color: "var(--text-muted)",
              lineHeight: 1.7,
              maxWidth: "480px",
              margin: "0 auto 2.5rem",
            }}
          >
            {mode === "professional"
              ? "Open to senior engineering roles, consulting, and collaboration on interesting technical problems."
              : "Always happy to meet fellow builders, athletes, readers, and anyone doing something interesting."}
          </p>

          {/* Primary email CTA */}
          <motion.a
            href={`mailto:${META.email}`}
            initial={shouldReduce ? {} : { opacity: 0, scale: 0.96 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.15 }}
            whileHover={shouldReduce ? {} : { scale: 1.03 }}
            whileTap={shouldReduce ? {} : { scale: 0.97 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.9rem 2rem",
              background: "var(--bg-inverse)",
              color: "var(--text-inverse)",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              letterSpacing: "-0.01em",
              marginBottom: "2.5rem",
            }}
          >
            <Mail size={18} />
            {META.email}
          </motion.a>

          {/* Divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "2.5rem",
              color: "var(--text-faint)",
              fontSize: "0.8rem",
            }}
          >
            <div style={{ flex: 1, height: "1px", background: "var(--border-subtle)" }} />
            <span>or find me on</span>
            <div style={{ flex: 1, height: "1px", background: "var(--border-subtle)" }} />
          </div>

          {/* Social links */}
          <motion.div
            initial={shouldReduce ? {} : { opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.25 }}
            style={{ display: "flex", justifyContent: "center", gap: "1rem" }}
          >
            {socials.map((s) => (
              <MagneticSocialLink
                key={s.label}
                href={s.href}
                label={s.label}
              >
                {s.icon}
              </MagneticSocialLink>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <div
        style={{
          marginTop: "5rem",
          paddingTop: "2rem",
          borderTop: "1px solid var(--border-subtle)",
          textAlign: "center",
          color: "var(--text-faint)",
          fontSize: "0.78rem",
        }}
      >
        <p>{META.name} &mdash; Built with Next.js &amp; Framer Motion</p>
      </div>
    </section>
  );
}

function MagneticSocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  const shouldReduce = useReducedMotion();
  const xRaw = useMotionValue(0);
  const yRaw = useMotionValue(0);
  const x = useSpring(xRaw, MOTION.springSnappy);
  const y = useSpring(yRaw, MOTION.springSnappy);
  const rotate = useTransform(x, [-6, 6], [-6, 6]);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "48px",
        height: "48px",
        borderRadius: "10px",
        border: "1px solid var(--border-default)",
        color: "var(--text-muted)",
        background: "var(--bg-primary)",
        textDecoration: "none",
        x: shouldReduce ? 0 : x,
        y: shouldReduce ? 0 : y,
        rotate: shouldReduce ? 0 : rotate,
      }}
      whileHover={
        shouldReduce
          ? {}
          : {
              borderColor: "var(--text-primary)",
              color: "var(--text-primary)",
              scale: 1.04,
            }
      }
      whileTap={shouldReduce ? {} : { scale: 0.98 }}
      onMouseMove={(event) => {
        if (shouldReduce) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const px = event.clientX - rect.left - rect.width / 2;
        const py = event.clientY - rect.top - rect.height / 2;
        xRaw.set(Math.max(-6, Math.min(6, px * 0.22)));
        yRaw.set(Math.max(-6, Math.min(6, py * 0.22)));
      }}
      onMouseLeave={() => {
        xRaw.set(0);
        yRaw.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}

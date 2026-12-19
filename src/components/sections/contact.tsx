"use client";

import { META } from "@/lib/content";
import { AnimatedHeading } from "@/components/ui/animated-heading";

export function ContactSection() {
  const contactLinks = [
    {
      label: "Messages welcome on LinkedIn.",
      href: META.linkedin,
      external: true,
      meta: "LinkedIn",
    },
    {
      label: "GitHub for tinkering & side projects.",
      href: META.github,
      external: true,
      meta: "GitHub",
    },
    {
      label: "Twitter / X for tech takes.",
      href: META.twitter,
      external: true,
      meta: "X / Twitter",
      /* Disabled for now: shown, but not clickable. Delete this line to re-enable. */
      disabled: true,
    },
    {
      label: "Email, IYKYK.",
      href: `mailto:${META.email}`,
      external: false,
      meta: META.email,
    },
  ];

  return (
    <section id="contact" style={{ padding: "6rem 0" }}>
      <div className="container-wide section-content">
        <p
          style={{
            fontSize: "0.72rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--text-faint)",
            marginBottom: "0.45rem",
            fontFamily: "var(--font-mono)",
          }}
        >
          REACH
        </p>
        <AnimatedHeading
          as="h2"
          text="Contact."
          style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", letterSpacing: "-0.03em", fontWeight: 800 }}
        />
        <p style={{ marginTop: "0.7rem", color: "var(--text-muted)", lineHeight: 1.7, maxWidth: "620px" }}>
          Open to engineering collaboration, product strategy, and long-horizon systems work.
        </p>

        <div style={{ marginTop: "2rem", borderTop: "0.5px solid var(--border-default)" }}>
          {contactLinks.map((item, idx) => (
            <a
              key={item.label}
              href={item.disabled ? undefined : item.href}
              target={item.external && !item.disabled ? "_blank" : undefined}
              rel={item.external && !item.disabled ? "noopener noreferrer" : undefined}
              aria-disabled={item.disabled || undefined}
              className="contact-row"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) auto",
                alignItems: "center",
                gap: "1rem",
                textDecoration: "none",
                color: "inherit",
                padding: "0.95rem 0",
                borderBottom: "0.5px solid var(--border-default)",
              }}
            >
              <span
                style={{
                  fontSize: "0.98rem",
                  color: "var(--text-primary)",
                  letterSpacing: "-0.01em",
                  fontWeight: 600,
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-faint)",
                  fontFamily: "var(--font-mono)",
                  textTransform: "uppercase",
                }}
              >
                {String(idx + 1).padStart(2, "0")} • {item.meta}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

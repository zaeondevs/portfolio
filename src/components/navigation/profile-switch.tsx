"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export type ProfileMode = "professional" | "personal";

const options: { id: ProfileMode; label: string }[] = [
  { id: "professional", label: "Professional" },
  { id: "personal", label: "Personal" },
];

interface ProfileSwitchProps {
  size?: "sm" | "md";
}

export function ProfileSwitch({ size = "md" }: ProfileSwitchProps) {
  const pathname = usePathname();
  const active: ProfileMode = pathname.startsWith("/personal") ? "personal" : "professional";

  const pad = size === "sm" ? "0.3rem 0.75rem" : "0.4rem 1rem";
  const fontSize = size === "sm" ? "0.78rem" : "0.85rem";

  return (
    <div
      role="tablist"
      aria-label="Switch profile view"
      style={{
        display: "inline-flex",
        position: "relative",
        background: "var(--bg-secondary)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "999px",
        padding: "3px",
        gap: "2px",
      }}
    >
      {options.map((opt) => {
        const isActive = active === opt.id;
        return (
          <Link
            key={opt.id}
            href={`/${opt.id}`}
            role="tab"
            aria-selected={isActive}
            style={{
              position: "relative",
              zIndex: 1,
              padding: pad,
              fontSize,
              fontWeight: 500,
              borderRadius: "999px",
              textDecoration: "none",
              color: isActive ? "var(--text-inverse)" : "var(--text-muted)",
              transition: "color 0.2s ease",
              outline: "none",
              userSelect: "none",
            }}
          >
            {/* Active pill background */}
            {isActive && (
              <motion.span
                layoutId="profile-pill"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "var(--bg-inverse)",
                  borderRadius: "999px",
                  zIndex: -1,
                }}
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            {opt.label}
          </Link>
        );
      })}
    </div>
  );
}

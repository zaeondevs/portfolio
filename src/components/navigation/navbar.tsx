"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { META } from "@/lib/content";
import { Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";

const navLinks = [
  { href: "/#about", label: "Home" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#takes", label: "Takes" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: scrolled ? "12px" : "0px",
          left: scrolled ? "12px" : "0px",
          right: scrolled ? "12px" : "0px",
          zIndex: 100,
          transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
          background: scrolled ? "var(--glass-bg)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          border: scrolled ? "0.5px solid var(--glass-border)" : "0.5px solid transparent",
          borderRadius: scrolled ? "14px" : "0px",
          boxShadow: scrolled ? "0 4px 30px rgba(0, 0, 0, 0.03)" : "none",
        }}
      >
        <div
          className="container-wide"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: scrolled ? "56px" : "64px",
            transition: "height 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Logo / name */}
          <Link
            href="/"
            style={{
              textDecoration: "none",
              color: "var(--text-primary)",
              fontWeight: 800,
              fontSize: "1.05rem",
              letterSpacing: "-0.03em",
            }}
          >
            {META.name}
            <span style={{ color: "var(--text-primary)", marginLeft: "2px" }}>.</span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            style={{ display: "flex", alignItems: "center", gap: "2rem" }}
            className="hidden-mobile"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={pathname === link.href ? "page" : undefined}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.02em",
                  textTransform: "uppercase",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            {/* Social icons — desktop */}
            <div
              style={{ display: "flex", gap: "0.75rem" }}
              className="hidden-mobile"
            >
              <a
                href={META.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", transition: "color 0.2s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={META.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", transition: "color 0.2s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                <LinkedinIcon size={18} />
              </a>
            </div>

            {/* Hamburger */}
            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--text-primary)",
                display: "flex",
                alignItems: "center",
                padding: "4px",
              }}
              className="show-mobile"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed",
              top: scrolled ? "76px" : "64px",
              left: scrolled ? "12px" : "0px",
              right: scrolled ? "12px" : "0px",
              zIndex: 99,
              background: "var(--bg-primary)",
              border: "0.5px solid var(--border-default)",
              borderRadius: scrolled ? "14px" : "0px",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
              boxShadow: "0 4px 30px rgba(0, 0, 0, 0.05)",
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.85rem",
                  letterSpacing: "0.02em",
                  textTransform: "uppercase",
                }}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <div style={{ display: "flex", gap: "1rem", borderTop: "0.5px solid var(--border-subtle)", paddingTop: "1rem" }}>
              <a
                href={META.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", fontFamily: "var(--font-mono)" }}
              >
                <GithubIcon size={16} /> GITHUB
              </a>
              <a
                href={META.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", fontFamily: "var(--font-mono)" }}
              >
                <LinkedinIcon size={16} /> LINKEDIN
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}

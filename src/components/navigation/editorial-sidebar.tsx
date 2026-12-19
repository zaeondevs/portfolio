"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const editorialLinks = [
  { href: "/#about", label: "Home", index: "01", id: "about" },
  { href: "/#beginnings", label: "Beginnings", index: "02", id: "beginnings" },
  { href: "/#trajectory", label: "Trajectory", index: "03", id: "trajectory" },
  { href: "/#approach", label: "Approach", index: "04", id: "approach" },
  { href: "/#experience", label: "Experience", index: "05", id: "experience" },
  { href: "/#education", label: "Education", index: "06", id: "education" },
  { href: "/#skills", label: "Skills", index: "07", id: "skills" },
  { href: "/#projects", label: "Projects", index: "08", id: "projects" },
  { href: "/#takes", label: "Takes", index: "09", id: "takes" },
  { href: "/#colophon", label: "Colophon", index: "10", id: "colophon" },
  { href: "/#contact", label: "Contact", index: "11", id: "contact" },
];

export function EditorialSidebar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("about");
  const mobileNavRef = useRef<HTMLElement>(null);

  /* Mobile section bar: slide it sideways so the highlighted section sits in the
     middle (as far as the ends of the list allow). Only scrolls the bar itself,
     never the page, and does nothing while the bar is hidden on desktop. */
  useEffect(() => {
    const nav = mobileNavRef.current;
    if (!nav || nav.offsetParent === null) return;
    const link = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (!link) return;
    const left = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nav.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  }, [activeSection]);

  useEffect(() => {
    if (pathname !== "/") return;

    /*
     * Active = the last section whose top has passed 35% of the viewport.
     * Short sections at the end (Contact) can never scroll that far, so
     * reaching the bottom of the page always selects the last section.
     */
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
      const sections = editorialLinks
        .map((link) => document.getElementById(link.id))
        .filter((el): el is HTMLElement => el !== null);
      if (sections.length === 0) return;

      let current = sections[0].id;
      if (atBottom) {
        current = sections[sections.length - 1].id;
      } else {
        const line = window.innerHeight * 0.35;
        for (const el of sections) {
          if (el.getBoundingClientRect().top <= line) current = el.id;
        }
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  /* Section navigation belongs to the home (resume) page only */
  if (pathname !== "/") return null;

  return (
    <>
      <aside className="editorial-sidebar">
        <div className="editorial-sidebar-inner">
          <p className="editorial-sidebar-title">Navigation</p>
          <nav aria-label="Editorial sidebar navigation">
            {editorialLinks.map((link) => {
              const isHome = pathname === "/";
              const active = isHome ? activeSection === link.id : false;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="editorial-sidebar-link"
                  aria-current={active ? "page" : undefined}
                  style={{
                    color: active ? "var(--text-primary)" : "var(--text-faint)",
                    fontWeight: active ? 700 : 500,
                  }}
                >
                  <span className="editorial-sidebar-index">{link.index}</span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <div className="editorial-mobile-nav">
        <nav ref={mobileNavRef} aria-label="Editorial mobile navigation">
          {editorialLinks.map((link) => {
            const isHome = pathname === "/";
            const active = isHome ? activeSection === link.id : false;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                style={{
                  color: active ? "var(--text-primary)" : "var(--text-faint)",
                  fontWeight: active ? 700 : 500,
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}

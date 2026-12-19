"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    if (pathname !== "/") return;

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    editorialLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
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
        <nav aria-label="Editorial mobile navigation">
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

import Link from "next/link";
import { META, SKILLS } from "@/lib/content";
import { SystemSchematic } from "@/components/ui/system-schematic";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { Beginnings } from "@/components/sections/beginnings";
import { Trajectory } from "@/components/sections/trajectory";
import { Approach } from "@/components/sections/approach";
import { ExperienceSection } from "@/components/sections/experience";
import { ProjectsSection } from "@/components/sections/projects";
import { WritingsTakes } from "@/components/sections/writings-takes";
import { Colophon } from "@/components/sections/colophon";
import { ContactSection } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      {/* 01 / HOME */}
      <section id="about" className="section-with-numeral" style={{ padding: "7.5rem 0 3.5rem" }}>
        <span className="section-numeral" aria-hidden>
          01
        </span>
        <div className="container-wide section-content">
          <div className="split-hero">
            {/* Left Column: Content */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <p
                style={{
                  fontSize: "0.74rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-faint)",
                  marginBottom: "0.6rem",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {META.title} {"// ARCHITECTURE"}
              </p>
              <AnimatedHeading
                as="h1"
                text="Clean systems. Focused execution. Long-horizon building."
                style={{
                  fontSize: "clamp(2.3rem, 5vw, 4rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.08,
                  maxWidth: "920px",
                  color: "var(--text-primary)",
                }}
              />
              <p
                style={{
                  marginTop: "1.2rem",
                  fontSize: "0.95rem",
                  color: "var(--text-muted)",
                  maxWidth: "600px",
                  lineHeight: 1.65,
                }}
              >
                {META.bio}
              </p>

              {/* Monospace Manifesto Callout */}
              <div
                style={{
                  marginTop: "1.5rem",
                  padding: "0.85rem 1.1rem",
                  borderLeft: "2px solid var(--text-primary)",
                  background: "var(--bg-secondary)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  color: "var(--text-secondary)",
                  maxWidth: "520px",
                }}
              >
                &ldquo;Reliability comes from consistency; consistency comes from clarity.&rdquo;
              </div>

              {/* Tech Stack Tags */}
              <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {[...SKILLS.languages, ...SKILLS.frameworks.slice(0, 3)].map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
                <Link
                  href="#experience"
                  style={{
                    textDecoration: "none",
                    padding: "0.75rem 1.4rem",
                    borderRadius: "10px",
                    border: "1px solid var(--text-primary)",
                    background: "var(--text-primary)",
                    color: "var(--text-inverse)",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    transition: "all 0.2s ease",
                  }}
                >
                  View Experience
                </Link>
                <Link
                  href="#projects"
                  style={{
                    textDecoration: "none",
                    padding: "0.75rem 1.4rem",
                    borderRadius: "10px",
                    border: "1px solid var(--border-default)",
                    color: "var(--text-primary)",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    transition: "all 0.2s ease",
                  }}
                >
                  Explore Projects
                </Link>
                <Link
                  href="#takes"
                  style={{
                    textDecoration: "none",
                    padding: "0.75rem 1.4rem",
                    borderRadius: "10px",
                    border: "1px solid var(--border-default)",
                    color: "var(--text-primary)",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    transition: "all 0.2s ease",
                  }}
                >
                  Read Takes
                </Link>
              </div>
            </div>

            {/* Right Column: High-Fidelity Interactive Schematic */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <SystemSchematic />
            </div>
          </div>
        </div>
      </section>

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* 02 / BEGINNINGS */}
      <Beginnings />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* 03 / TRAJECTORY */}
      <Trajectory />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* 04 / APPROACH */}
      <Approach />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* 05 / EXPERIENCE */}
      <ExperienceSection />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* 06 / PROJECTS */}
      <ProjectsSection />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* 07 / TAKES */}
      <WritingsTakes />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* 08 / COLOPHON */}
      <Colophon />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* 09 / CONTACT */}
      <ContactSection />
    </>
  );
}

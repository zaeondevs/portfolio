import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { META } from "@/lib/content";
import { ArchitectureDiagram } from "@/components/ui/architecture-diagram";
import { GithubIcon, LinkedinIcon } from "@/components/ui/social-icons";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { Beginnings } from "@/components/sections/beginnings";
import { Trajectory } from "@/components/sections/trajectory";
import { Approach } from "@/components/sections/approach";
import { ExperienceSection } from "@/components/sections/experience";
import { EducationSection } from "@/components/sections/education";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { WritingsTakes } from "@/components/sections/writings-takes";
import { Colophon } from "@/components/sections/colophon";
import { ContactSection } from "@/components/sections/contact";

const HERO_STACK = ["Java", "Spring Boot", "Kafka", "Microservices", "MongoDB", "PostgreSQL", "AWS", "Docker"];

export default function HomePage() {
  return (
    <>
      {/* HOME */}
      <section id="about" style={{ padding: "7.5rem 0 3.5rem" }}>
        <div className="container-wide section-content">
          <div className="split-hero">
            {/* Left column: who, what, proof, actions */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <p
                className="hero-fade"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.55rem",
                  fontSize: "0.74rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "1.1rem",
                  fontFamily: "var(--font-mono)",
                }}
              >
                <MapPin size={13} aria-hidden /> {META.location} · 6+ years
              </p>

              <AnimatedHeading as="h1" text={META.name} className="hero-name" />

              <p
                className="hero-fade"
                style={{
                  animationDelay: "0.2s",
                  marginTop: "1rem",
                  fontSize: "clamp(1.15rem, 2.2vw, 1.5rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.015em",
                  color: "var(--text-secondary)",
                }}
              >
                {META.title}
              </p>

              <p
                className="hero-fade"
                style={{
                  animationDelay: "0.3s",
                  marginTop: "1.1rem",
                  fontSize: "1.02rem",
                  color: "var(--text-muted)",
                  maxWidth: "560px",
                  lineHeight: 1.65,
                }}
              >
                I build Java Spring Boot microservices and Kafka event-driven systems that hold up in
                production. Currently at <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>Zinnia</strong>;
                previously Archer and TCS (Humana, Eli Lilly).
              </p>

              <div
                className="hero-fade"
                style={{ animationDelay: "0.4s", marginTop: "1.4rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
              >
                {HERO_STACK.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>

              <div
                className="hero-fade"
                style={{ animationDelay: "0.5s", marginTop: "2rem", display: "flex", gap: "0.7rem", flexWrap: "wrap", alignItems: "center" }}
              >
                <Link href="#experience" className="hero-cta hero-cta--primary">
                  View experience <ArrowRight size={15} aria-hidden />
                </Link>
                <Link href="#contact" className="hero-cta">
                  Get in touch
                </Link>
                <a href={META.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hero-icon-link">
                  <GithubIcon size={18} />
                </a>
                <a href={META.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hero-icon-link">
                  <LinkedinIcon size={18} />
                </a>
              </div>
            </div>

            {/* Right column: the kind of system I build */}
            <div className="hero-diagram hero-fade" style={{ animationDelay: "0.35s", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ArchitectureDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* BEGINNINGS */}
      <Beginnings />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* TRAJECTORY */}
      <Trajectory />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* APPROACH */}
      <Approach />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* EXPERIENCE */}
      <ExperienceSection />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* EDUCATION */}
      <EducationSection />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* SKILLS */}
      <SkillsSection />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* PROJECTS */}
      <ProjectsSection />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* TAKES */}
      <WritingsTakes />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* COLOPHON */}
      <Colophon />

      {/* Thin structural grid line */}
      <div className="container-wide">
        <div className="grid-line-x" />
      </div>

      {/* CONTACT */}
      <ContactSection />
    </>
  );
}

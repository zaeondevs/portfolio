import type { Metadata } from "next";
import Link from "next/link";
import { META } from "@/lib/content";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { TakesIndex } from "@/components/sections/takes-index";
import { getVisibleTakes } from "@/lib/takes-visibility";

export const metadata: Metadata = {
  title: `Writings & Takes — ${META.name}`,
  description: "Field notes on systems, engineering decisions, and product execution.",
};

export default async function TakesPage() {
  const takes = await getVisibleTakes();
  return (
    <section style={{ padding: "7.5rem 0 5rem" }}>
      <div className="container-narrow section-content">
        <Link href="/#takes" className="back-link">
          ← Back to home
        </Link>

        <header style={{ marginTop: "1.4rem", marginBottom: "2rem" }}>
          <p className="eyebrow">WRITING</p>
          <AnimatedHeading
            as="h1"
            text="Writings & Takes"
            style={{
              marginTop: "0.4rem",
              fontSize: "clamp(2.1rem, 5vw, 3.2rem)",
              letterSpacing: "-0.03em",
              fontWeight: 800,
            }}
          />
          <p style={{ marginTop: "0.6rem", color: "var(--text-muted)", lineHeight: 1.7, maxWidth: "620px" }}>
            Field notes on systems, engineering decisions, and product execution.
          </p>
        </header>

        <TakesIndex takes={takes} />
      </div>
    </section>
  );
}

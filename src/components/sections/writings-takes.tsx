import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_TAKES_LIMIT } from "@/lib/takes";
import { getVisibleTakes } from "@/lib/takes-visibility";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { TakeCard } from "@/components/ui/take-card";

export async function WritingsTakes() {
  const takes = await getVisibleTakes();
  return (
    <section id="takes" style={{ padding: "6rem 0" }} aria-label="Writings and takes">
      <div className="container-wide section-content">
        <div style={{ marginBottom: "1.6rem" }}>
          <p
            style={{
              fontSize: "0.72rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-faint)",
              marginBottom: "0.4rem",
              fontFamily: "var(--font-mono)",
            }}
          >
            WRITING
          </p>
          <AnimatedHeading
            as="h2"
            text="Writings & Takes"
            style={{
              fontSize: "clamp(2rem, 4.2vw, 3rem)",
              letterSpacing: "-0.03em",
              fontWeight: 800,
            }}
          />
          <p style={{ color: "var(--text-muted)", marginTop: "0.35rem", maxWidth: "640px" }}>
            Field notes on systems, engineering decisions, and product execution.
          </p>
        </div>

        <ol className="takes-list">
          {takes.slice(0, HOME_TAKES_LIMIT).map((take) => (
            <li key={take.slug}>
              <TakeCard take={take} />
            </li>
          ))}
        </ol>

        <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "flex-end" }}>
          <Link href="/takes" className="more-link">
            View all writings ({takes.length}) <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

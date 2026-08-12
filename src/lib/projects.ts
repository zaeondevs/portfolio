export interface ProjectDetail {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  outcomes: string[];
  stack: string[];
  status: "building" | "live" | "concept";
  links?: {
    label: string;
    href: string;
  }[];
}

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    slug: "personal-wealth-intelligence-system",
    title: "Personal Wealth Intelligence System",
    summary:
      "A fully local multi-asset intelligence platform for long-horizon wealth compounding.",
    problem:
      "Personal investing decisions were fragmented across tools, with no unified regime-aware decision layer.",
    approach: [
      "Designed modular architecture across regime detection, simulation, optimization, and orchestration.",
      "Built async ingestion and storage strategy for high-frequency and EOD datasets.",
      "Integrated ML workflows and explainable signal outputs for disciplined decision support.",
    ],
    outcomes: [
      "Single command-center for market context, simulations, and portfolio guidance.",
      "Clear traceability from features to predictions and model reasoning.",
      "Foundation ready for long-term experimentation and controlled scaling.",
    ],
    stack: ["Python", "PyTorch", "TimescaleDB", "PostgreSQL", "MongoDB", "Redis", "FastAPI"],
    status: "building",
  },
  {
    slug: "automated-ecommerce-platform",
    title: "Automated Ecommerce Platform",
    summary:
      "An automation-first ecommerce stack with minimal manual intervention from sourcing to operations.",
    problem:
      "Manual operations and repetitive workflows were bottlenecks for speed and consistency.",
    approach: [
      "Mapped the full order lifecycle and removed manual handoffs via automation pipelines.",
      "Built monitoring and fallback routines for operational reliability.",
      "Designed product and workflow UX for quick operator control when exceptions happen.",
    ],
    outcomes: [
      "Significant reduction in repetitive operations.",
      "More predictable and repeatable process flow.",
      "Reusable automation foundation for future stores/channels.",
    ],
    stack: ["Python", "Automation", "Operations Design", "Product Systems"],
    status: "building",
  },
];

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return PROJECT_DETAILS.find((project) => project.slug === slug);
}

/* ============================================================
   PORTFOLIO CONTENT — Single source of truth for all copy
   Update this file to change any portfolio text/data
   ============================================================ */

export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  note?: string;
}

export interface CareerEntry {
  role: string;
  company: string;
  period: string;
  type: "full-time" | "startup" | "current";
  highlights: string[];
  tech: string[];
}

export interface Project {
  title: string;
  description: string;
  status: "building" | "live" | "concept";
  tags: string[];
  url?: string;
}

export interface Hobby {
  category: string;
  items: string[];
  icon: string;
}

export interface WritingTake {
  slug: string;
  title: string;
  date: string;
  tag: "systems" | "engineering" | "product";
  excerpt: string;
  readingTime: string;
  content: string[];
}

export const META = {
  name: "Arpit",
  title: "Software Engineer & Builder",
  tagline: "7+ years engineering across ML, Java, Python & product.",
  bio: "I build software at scale — from ML pipelines at TCS to full-stack systems at startups. Currently exploring where AI meets product at Zinnia, and shipping side projects that compound over time.",
  location: "India",
  email: "your@email.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
};

export const SKILLS = {
  languages: ["Python", "Java", "TypeScript", "Go", ".NET/C#"],
  frameworks: ["Spring Boot", "FastAPI", "Next.js", "Selenium"],
  data: ["ML / PyTorch", "Polars", "TimescaleDB", "PostgreSQL", "MongoDB", "Redis"],
  infra: ["Docker", "Apache Airflow", "Grafana", "Linux / WSL2"],
  tools: ["Git", "IntelliJ", "VS Code", "Cursor"],
};

export const EDUCATION: EducationEntry[] = [
  {
    degree: "MCA",
    field: "Master of Computer Applications",
    institution: "Dr. APJ Abdul Kalam Technical University",
    location: "Lucknow, Uttar Pradesh",
    period: "2020 – 2022",
    note: "Completed while working full-time — discipline over comfort.",
  },
  {
    degree: "BCA",
    field: "Bachelor of Computer Applications",
    institution: "C.C.S. University",
    location: "Meerut, Uttar Pradesh",
    period: "2015 – 2018",
  },
];

export const CAREER: CareerEntry[] = [
  {
    role: "Software Engineer",
    company: "Zinnia",
    period: "2023 – Present",
    type: "current",
    highlights: [
      "Building and maintaining Java-based insurance domain applications",
      "Python scripting for data processing and automation",
      "Migrating Go and .NET applications to Java — full lifecycle ownership",
    ],
    tech: ["Java", "Python", "Spring Boot", ".NET migration", "Go"],
  },
  {
    role: "Generalist Software Engineer",
    company: "Archer (Startup)",
    period: "2021 – 2023",
    type: "startup",
    highlights: [
      "One of 5 engineers in the entire tech team — wore every hat",
      "Owned development, design decisions, and deployment end-to-end",
      "Built Java backend services and Selenium/Python scraping pipelines",
      "Contributed to product direction in a fast-moving, resource-lean environment",
    ],
    tech: ["Java", "Python", "Selenium", "Web Scraping", "Full-stack"],
  },
  {
    role: "Software Engineer",
    company: "Tata Consultancy Services (TCS)",
    period: "2018 – 2021",
    type: "full-time",
    highlights: [
      "2 years in ML Research & Automation using Python",
      "Built automation frameworks reducing manual testing effort significantly",
      "2.6 years on large-scale Java enterprise project delivery",
    ],
    tech: ["Python", "ML", "Java", "Automation", "Enterprise Systems"],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Personal Wealth Intelligence System",
    description:
      "A fully local, self-learning financial AI covering Indian, German, US markets and crypto. Multi-agent architecture with TimescaleDB, PostgreSQL, MongoDB, Redis, PyTorch, and Ray. Runs on RTX 5070 Ti — built for personal wealth compounding.",
    status: "building",
    tags: ["Python", "PyTorch", "TimescaleDB", "FastAPI", "Airflow", "CUDA"],
  },
  {
    title: "Automated Ecommerce Platform",
    description:
      "Fully automated ecommerce store — from product sourcing to order fulfillment. Minimal human intervention by design. Exploring how far autonomous pipelines can go in retail operations.",
    status: "building",
    tags: ["Automation", "Python", "Product Design", "E-commerce"],
  },
];

export const PERSONAL = {
  tagline: "Engineer by day. Builder, reader, and athlete by choice.",
  bio: "I believe in building things that matter — in code, in fitness, and in the people I mentor. When I'm not shipping software, I'm on a field, on a court, or deep in a book.",
  sports: ["Football (Soccer)", "Badminton", "Basketball", "Cricket", "Online games"],
  fitness: ["Calisthenics", "Functional training"],
  growth: ["Book reading", "Mentoring", "Tech exploration"],
  currently: [
    "Building a financial AI system from scratch",
    "Designing and launching an automated ecommerce store",
    "Deep-diving into distributed systems and CUDA programming",
    "Mentoring junior engineers on their first serious projects",
  ],
  funFacts: [
    "Did my masters degree while working full-time — parallel processing in real life",
    "Part of a 5-person startup team that did everything: code, design, infra, and coffee",
    "Currently training RTX 5070 Ti on financial data instead of games",
    "Believe calisthenics and clean code have the same principle: master basics first",
  ],
};

export const WRITING_TAKES: WritingTake[] = [
  {
    slug: "why-local-first-ai-is-the-future-of-personal-wealth",
    title: "Why local-first AI is the future of personal wealth intelligence",
    date: "May 2026",
    tag: "systems",
    excerpt:
      "Local-first architectures reduce latency, protect sensitive decisions, and make model behavior easier to audit.",
    readingTime: "6 min read",
    content: [
      "When financial decisions are made on a remote black box, you inherit latency, privacy risk, and explainability gaps. A local-first system reduces those trade-offs by keeping core decision logic and sensitive context close to the user.",
      "For personal wealth workflows, local inference means faster feedback loops. Backtests, feature checks, and what-if simulations become interactive rather than queued tasks, which changes how confidently you can iterate on strategy.",
      "Local-first does not mean isolated. It means selective coupling: external data feeds can remain remote, while decision-critical reasoning and history stay on-device or within private infrastructure. That split improves resilience and trust at the same time.",
      "The long-term value is compounding clarity. If your models, prompts, and outcomes are observable in your own environment, you can continuously audit and improve without waiting on external platform priorities."
    ],
  },
  {
    slug: "moving-from-go-and-dotnet-to-java-a-lifecycle-migration-perspective",
    title: "Moving from Go and .NET to Java: a lifecycle migration perspective",
    date: "Apr 2026",
    tag: "engineering",
    excerpt:
      "Migration success depends on domain mapping, test parity, and rollout choreography more than syntax conversion.",
    readingTime: "7 min read",
    content: [
      "Most migrations fail when teams treat them as language rewrites instead of lifecycle transitions. The hard parts are domain contracts, data behavior under load, and release choreography across dependent systems.",
      "The first milestone should be parity of behavior, not elegance of architecture. Build contract tests around critical workflows, then move service boundaries one by one while preserving data semantics and external API guarantees.",
      "A practical approach is dual-running old and new paths during a controlled window. Instrument both with comparable telemetry so drift becomes visible early. This cuts migration risk more than any framework preference.",
      "Once parity is stable, then optimize for developer velocity and maintainability. Teams regain momentum when the platform is coherent, observability is first-class, and release operations are predictable."
    ],
  },
  {
    slug: "one-of-five-designing-engineering-systems-inside-a-startup",
    title: "One of five: designing engineering systems inside a startup",
    date: "Mar 2026",
    tag: "product",
    excerpt:
      "Small teams win by reducing handoffs, shipping clearer interfaces, and balancing speed with maintainability.",
    readingTime: "5 min read",
    content: [
      "In a five-person team, every boundary is a potential bottleneck. The objective is not to mimic big-company process, but to remove unnecessary handoffs and create clear ownership for each production path.",
      "The highest leverage investment is interface clarity: API contracts, naming conventions, and operational runbooks. These decisions prevent confusion and allow fast context switching without quality collapse.",
      "Speed without system thinking turns into recurring fire-fighting. The right balance is lightweight standards plus aggressive shipping cadence—small increments, tight feedback loops, and explicit rollback paths.",
      "Startup engineering compounds when people can build, deploy, and debug without waiting for ceremony. Reliability then becomes a byproduct of clarity, not a separate project."
    ],
  },
];

export const HOBBIES: Hobby[] = [
  {
    category: "Sports & Fitness",
    icon: "⚽",
    items: ["Football", "Badminton", "Basketball", "Cricket", "Calisthenics"],
  },
  {
    category: "Building & Creating",
    icon: "🔧",
    items: ["Product Design", "Side Projects", "AI Systems", "Automation"],
  },
  {
    category: "Mind & Growth",
    icon: "📚",
    items: ["Book Reading", "Mentoring", "Tech Exploration", "Online Games"],
  },
];

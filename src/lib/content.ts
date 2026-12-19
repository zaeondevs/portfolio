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
  points: string[];
}

export interface ClientEngagement {
  name: string;
  period: string;
  role: string;
  points: string[];
}

export interface CareerEntry {
  role: string;
  company: string;
  period: string;
  type: "full-time" | "startup" | "current" | "break";
  highlights: string[];
  clients?: ClientEngagement[];
  tech: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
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
  name: "Harsh Pal",
  title: "AI Based Software Engineer & Builder",
  tagline: "6+ years building Java Spring Boot microservices, event-driven systems & cloud backends.",
  bio: "Senior Software Engineer building Java Spring Boot microservices and event-driven systems with Kafka. Delivered for Humana, Eli Lilly and TCS Research at TCS, built financial data APIs at Archer, and now architect greenfield microservices at Zinnia — while building personal AI tools on the side.",
  location: "India",
  email: "dev.harshpal@gmail.com",
  github: "https://github.com/zaeondevs",
  linkedin: "https://www.linkedin.com/in/dev-harshpal/",
  twitter: "https://twitter.com/yourusername",
};

/* Full skills list, grouped exactly as on the resume */
export const SKILL_GROUPS: SkillGroup[] = [
  { label: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "HTML/CSS"] },
  {
    label: "Libraries & Frameworks",
    items: ["Spring Boot", "Spring Data JPA", "React.js", "Hibernate", "GraphQL", "JUnit", "Mockito"],
  },
  {
    label: "Tools & Platforms",
    items: ["Git", "Docker", "Jenkins", "Postman", "Kafka", "Terraform", "ELK Stack"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS (EC2, S3, Lambda)", "Azure (Active Directory, Logic Apps)", "Azure DevOps", "CI/CD"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "MS SQL Server", "Redis (Caching)"],
  },
  { label: "AI Coding Assistants", items: ["Cursor AI", "Claude Code", "Antigravity"] },
  {
    label: "Core & Architecture Concepts",
    items: [
      "Microservices",
      "Distributed Systems",
      "Event-Driven Architecture (EDA)",
      "Domain-Driven Design (DDD)",
      "REST/GraphQL",
      "OOP",
      "High Availability",
    ],
  },
  {
    label: "Testing & Reliability Engineering",
    items: ["Test-Driven Development (TDD)", "JUnit 5", "Mockito", "SonarQube", "Jacoco"],
  },
  {
    label: "Agile & Leadership",
    items: ["Cross-functional Mentorship", "Code Reviews", "Pair Programming", "Sprint Planning"],
  },
];

/* Short skill lists used for tags in the hero and other compact spots */
export const SKILLS = {
  languages: ["Java", "Python", "JavaScript", "TypeScript", "HTML/CSS"],
  frameworks: ["Spring Boot", "Spring Data JPA", "React.js", "Hibernate", "GraphQL", "JUnit", "Mockito"],
  data: ["PostgreSQL", "MongoDB", "MySQL", "MS SQL Server", "Redis"],
  infra: ["Docker", "Kafka", "Terraform", "Jenkins", "AWS", "Azure", "Azure DevOps", "CI/CD", "ELK Stack"],
  tools: ["Git", "Postman", "SonarQube", "Jacoco", "Cursor AI", "Claude Code", "Antigravity"],
};

export const EDUCATION: EducationEntry[] = [
  {
    degree: "MCA",
    field: "Master of Computer Applications",
    institution: "Dr. A.P.J. Abdul Kalam Technical University",
    location: "Lucknow, Uttar Pradesh",
    period: "Aug 2020 – Sep 2022",
    points: [
      "CGPA: 8.2/10.0",
      "Concentrations: Cloud Computing, Web Development",
      "Coursework: Advanced Software Engineering, Cloud Architectures, Web Technologies, Database Systems, Data Structures & Algorithms",
    ],
  },
  {
    degree: "BCA",
    field: "Bachelor of Computer Applications",
    institution: "Chaudhary Charan Singh University",
    location: "Meerut, Uttar Pradesh",
    period: "Aug 2015 – Jun 2018",
    points: [
      "Concentrations: Computer Science",
      "Coursework: Object-Oriented Programming, Computer Organization, Database Systems, Computer Networks, Operating Systems",
    ],
  },
];

export const CAREER: CareerEntry[] = [
  {
    role: "Senior Software Engineer",
    company: "Zinnia (via Steeprise Infotech)",
    period: "Sep 2025 – Present",
    type: "current",
    highlights: [
      "Architected and delivered greenfield enterprise-scale microservices with Java Spring Boot and MongoDB, across the full SDLC",
      "Designed event-driven architectures on Apache Kafka for high-throughput, fault-tolerant real-time data streaming",
      "Completed and optimized two partially built legacy backend applications, reducing technical debt",
      "Migrating Go and .NET applications to Java — full lifecycle ownership",
      "Python scripting for data processing and automation",
    ],
    tech: ["Java", "Spring Boot", "MongoDB", "Kafka", "Python", "Go / .NET migration"],
  },
  {
    role: "Senior Software Engineer",
    company: "Archer (via Steeprise Infotech)",
    period: "Sep 2024 – Aug 2025",
    type: "full-time",
    highlights: [
      "One of 5 engineers in the entire tech team",
      "Built REST APIs with Spring Boot and Spring Data JPA for automated financial data extraction and large-scale file processing with Apache POI",
      "Built email-parsing automation combining Selenium and OpenAI ChatGPT models, cutting processing times",
      "Tuned PostgreSQL queries and transaction management to reduce API latency",
      "Deployed and ran the application infrastructure on Azure",
    ],
    tech: ["Java", "Spring Boot", "Spring Data JPA", "Apache POI", "Selenium", "OpenAI", "PostgreSQL", "Azure"],
  },
  {
    role: "Planned Career Break",
    company: "Sabbatical & family time",
    period: "Jan 2023 – Aug 2024",
    type: "break",
    highlights: [
      "Took a planned break to focus on family matters",
      "Kept skills current by studying Agentic AI, cloud infrastructure and modern architecture patterns",
    ],
    tech: ["Agentic AI", "Cloud", "Architecture patterns"],
  },
  {
    role: "Junior → Senior Software Developer",
    company: "Tata Consultancy Services (TCS)",
    period: "Jul 2018 – Dec 2022",
    type: "full-time",
    highlights: [],
    clients: [
      {
        name: "Humana Inc.",
        period: "May 2020 – Dec 2022",
        role: "Software Developer → Senior Software Developer",
        points: [
          "Led the migration of legacy monolithic architectures to highly scalable Spring Boot microservices",
          "Engineered hybrid database integrations spanning relational SQL and NoSQL (MongoDB), depending on each microservice's needs",
          "Designed event-driven messaging architectures on Apache Kafka for high-throughput, asynchronous data streaming",
          "Containerized core application services with Docker and orchestrated automated deployments on Google Cloud Platform (GCP)",
        ],
      },
      {
        name: "Eli Lilly",
        period: "Jul 2019 – May 2020",
        role: "Junior Software Developer",
        points: [
          "Contributed to critical life sciences applications using a full-stack approach with Java, Spring Boot, React and Python",
          "Configured real-time system monitoring and health tracking by customizing Spring Boot Actuator, decreasing incident mean time to resolution",
          "Collaborated closely with cross-functional Agile teams to deliver features, participating heavily in code reviews and TDD",
        ],
      },
      {
        name: "TCS Research",
        period: "Jul 2018 – Jun 2019",
        role: "Junior Software Developer",
        points: [
          "Contributed to critical life sciences applications using a full-stack approach with Java, Spring Boot, React and Python",
          "Used neural networks (YOLOv3 model) to build an AI-based web application that makes recruitment quicker for TCS HR personnel",
          "Developed an AI-based assessment system that advises trainers which technology to give each trainee for the best performance",
        ],
      },
    ],
    tech: ["Java", "Spring Boot", "Kafka", "MongoDB", "Docker", "GCP", "React", "Python", "YOLOv3"],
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

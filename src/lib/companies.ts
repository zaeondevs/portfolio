export interface CompanyProject {
  title: string;
  role: string;
  period: string;
  problem: string;
  approach: string[];
  outcomes: string[];
  stack: string[];
}

export interface CompanyDetail {
  slug: string;
  name: string;
  role: string;
  period: string;
  summary: string;
  projects: CompanyProject[];
}

export const COMPANY_DETAILS: CompanyDetail[] = [
  {
    slug: "zinnia",
    name: "Zinnia (via Steeprise Infotech)",
    role: "Senior Software Engineer",
    period: "Sep 2025 – Present",
    summary:
      "Building backend platforms in InsurTech and life insurance, turning legacy life insurance and annuity capabilities into scalable digital services.",
    projects: [
      {
        title: "Greenfield Enterprise Microservices",
        role: "Senior Software Engineer",
        period: "Sep 2025 – Present",
        problem: "New enterprise-scale capabilities needed to be built from scratch as independent, scalable services.",
        approach: [
          "Architected and delivered microservices from scratch using Java Spring Boot and MongoDB.",
          "Drove the full software development lifecycle, from design through delivery.",
        ],
        outcomes: [
          "Delivered greenfield, enterprise-scale microservices into production.",
        ],
        stack: ["Java", "Spring Boot", "MongoDB", "Microservices"],
      },
      {
        title: "Event-Driven Data Streaming",
        role: "Senior Software Engineer",
        period: "Sep 2025 – Present",
        problem: "Real-time processing needed high-throughput, fault-tolerant data movement between services.",
        approach: [
          "Designed and implemented event-driven architectures on Apache Kafka.",
        ],
        outcomes: [
          "Enabled high-throughput, fault-tolerant data streaming for real-time processing.",
        ],
        stack: ["Apache Kafka", "Java", "Spring Boot", "Event-Driven Architecture"],
      },
      {
        title: "Legacy Backend Completion",
        role: "Senior Software Engineer",
        period: "Sep 2025 – Present",
        problem: "Two backend applications had been left partially developed.",
        approach: [
          "Led the completion and optimization of both legacy backend applications.",
        ],
        outcomes: [
          "Reduced technical debt and improved system reliability.",
        ],
        stack: ["Java", "Spring Boot"],
      },
      {
        title: "Go & .NET to Java Migration",
        role: "Senior Software Engineer",
        period: "Sep 2025 – Present",
        problem: "Services split across Go and .NET made the platform harder to maintain as one codebase.",
        approach: [
          "Migrating Go and .NET applications to Java, owning the full lifecycle.",
        ],
        outcomes: [
          "Moving services onto a single Java stack.",
        ],
        stack: ["Java", "Go", ".NET", "Spring Boot"],
      },
      {
        title: "Python Data Processing & Automation",
        role: "Senior Software Engineer",
        period: "Sep 2025 – Present",
        problem: "Recurring data processing tasks needed to be automated.",
        approach: [
          "Wrote Python scripts for data processing and automation.",
        ],
        outcomes: [
          "Automated recurring data-processing work.",
        ],
        stack: ["Python", "Automation"],
      },
    ],
  },
  {
    slug: "archer",
    name: "Archer (via Steeprise Infotech)",
    role: "Senior Software Engineer",
    period: "Sep 2024 – Aug 2025",
    summary:
      "One of 5 engineers in the entire tech team. Built data-driven REST APIs and financial parsing microservices for a PropTech and real estate platform.",
    projects: [
      {
        title: "Financial Data Extraction APIs",
        role: "Senior Software Engineer",
        period: "Sep 2024 – Aug 2025",
        problem: "Financial data had to be extracted automatically from large volumes of unstructured files.",
        approach: [
          "Built REST APIs with Java Spring Boot and Spring Data JPA for automated financial data extraction.",
          "Processed large-scale unstructured files with Apache POI.",
        ],
        outcomes: [
          "Automated financial data extraction from large-scale unstructured files.",
        ],
        stack: ["Java", "Spring Boot", "Spring Data JPA", "Apache POI", "REST APIs"],
      },
      {
        title: "AI-Assisted Email Parsing",
        role: "Senior Software Engineer",
        period: "Sep 2024 – Aug 2025",
        problem: "Processing incoming emails by hand was slow.",
        approach: [
          "Built data automation workflows combining Selenium with OpenAI ChatGPT models for email parsing.",
        ],
        outcomes: [
          "Significantly reduced processing times.",
        ],
        stack: ["Selenium", "OpenAI", "ChatGPT", "Automation"],
      },
      {
        title: "PostgreSQL Performance & Azure Infrastructure",
        role: "Senior Software Engineer",
        period: "Sep 2024 – Aug 2025",
        problem: "API latency depended on database performance, and client-facing operations needed high availability.",
        approach: [
          "Tuned PostgreSQL queries and transaction management (via DBeaver).",
          "Deployed and ran the application infrastructure on Azure.",
        ],
        outcomes: [
          "Decreased API latency.",
          "Highly available client-facing operations on Azure.",
        ],
        stack: ["PostgreSQL", "DBeaver", "Azure"],
      },
    ],
  },
  {
    slug: "tcs",
    name: "Tata Consultancy Services (TCS)",
    role: "Junior → Senior Software Developer",
    period: "Jul 2018 – Dec 2022",
    summary:
      "Four and a half years across three client programs: AI research at TCS Research, life sciences at Eli Lilly, and healthcare microservices at Humana.",
    projects: [
      {
        title: "Humana — Microservices Migration",
        role: "Software Developer → Senior Software Developer",
        period: "May 2020 – Dec 2022",
        problem: "Legacy monolithic applications needed to scale as independent services.",
        approach: [
          "Led the migration of legacy monoliths to Spring Boot microservices.",
          "Built hybrid database integrations across relational SQL and MongoDB, per service needs.",
          "Designed event-driven messaging on Apache Kafka for high-throughput, asynchronous data streaming.",
          "Containerized core services with Docker and automated deployments on Google Cloud Platform.",
        ],
        outcomes: [
          "Moved core healthcare and insurance workloads onto scalable Spring Boot microservices.",
        ],
        stack: ["Java", "Spring Boot", "Kafka", "SQL", "MongoDB", "Docker", "GCP"],
      },
      {
        title: "Eli Lilly — Life Sciences Applications",
        role: "Junior Software Developer",
        period: "Jul 2019 – May 2020",
        problem: "Critical pharmaceutical applications needed full-stack feature work and better production visibility.",
        approach: [
          "Built features across the stack with Java, Spring Boot, React and Python.",
          "Customized Spring Boot Actuator for real-time monitoring and health tracking.",
          "Worked in cross-functional Agile teams with code reviews and TDD.",
        ],
        outcomes: [
          "Reduced incident mean time to resolution.",
        ],
        stack: ["Java", "Spring Boot", "React", "Python", "Spring Boot Actuator"],
      },
      {
        title: "TCS Research — AI for HR & Training",
        role: "Junior Software Developer",
        period: "Jul 2018 – Jun 2019",
        problem: "HR recruitment and trainee skill planning were slow, manual processes.",
        approach: [
          "Contributed to critical life sciences applications using a full-stack approach with Java, Spring Boot, React and Python.",
          "Built an AI-based web application using neural networks (YOLOv3) to speed up recruitment for TCS HR.",
          "Built an AI-based assessment system that advises trainers which technology to assign each trainee.",
        ],
        outcomes: [
          "Faster recruitment for TCS HR personnel.",
          "Data-driven technology recommendations for trainee performance.",
        ],
        stack: ["Python", "Java", "Spring Boot", "React", "Neural Networks", "YOLOv3"],
      },
    ],
  },
];

export function getCompanyBySlug(slug: string): CompanyDetail | undefined {
  return COMPANY_DETAILS.find((c) => c.slug === slug);
}

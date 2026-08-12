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
    name: "Zinnia",
    role: "Software Engineer",
    period: "2023 – Present",
    summary: "Building and maintaining Java-based insurance domain applications, Python scripting for data processing, and owning full lifecycle migrations.",
    projects: [
      {
        title: "Insurance Domain Core Engine",
        role: "Lead Java Developer",
        period: "2023 – Present",
        problem: "Insurance workflow processing was bottlenecked by legacy database access patterns and synchronous execution blocks.",
        approach: [
          "Refactored Spring Boot database layer to utilize optimized connection pooling and async processing.",
          "Implemented robust multi-threading patterns to process high-volume insurance transactions concurrently.",
          "Designed clean, domain-driven API endpoints to decouple core business logic from presentation layers."
        ],
        outcomes: [
          "Reduced transaction processing latency by 35%.",
          "Improved database throughput under peak loads by 50% without increasing resource costs.",
          "Delivered highly maintainable, type-safe API contracts for downstream consumers."
        ],
        stack: ["Java", "Spring Boot", "PostgreSQL", "REST APIs", "Multi-threading"]
      },
      {
        title: "Go & .NET Migration Pipeline",
        role: "Migration Architect",
        period: "2023 – 2024",
        problem: "Maintaining separate Go and .NET microservices led to fragmented deployment pipelines and high developer cognitive load.",
        approach: [
          "Mapped all endpoints, data models, and business logic from Go and .NET services to Java equivalents.",
          "Built automated migration scripts to validate data schema consistency during translation.",
          "Established zero-downtime blue-green deployment strategies for the newly migrated Java services."
        ],
        outcomes: [
          "Successfully migrated 100% of target Go and .NET services to a unified Java architecture.",
          "Unified deployment pipelines, reducing infrastructure maintenance overhead by 40%.",
          "Improved team velocity as all engineers could now contribute to a single, cohesive codebase."
        ],
        stack: ["Java", "Go", ".NET", "Spring Boot", "Docker", "CI/CD"]
      },
      {
        title: "High-Throughput Python Data Processors",
        role: "Python Scripting Specialist",
        period: "2024",
        problem: "Large-scale daily data ingestion files required manual verification and slow, sequential processing.",
        approach: [
          "Developed optimized Python scripts using Polars for ultra-fast, memory-efficient data manipulation.",
          "Integrated automated schema validation checks to reject malformed records before ingestion.",
          "Scheduled and orchestrated processing workflows using lightweight cron and background workers."
        ],
        outcomes: [
          "Replaced manual verification with 100% automated validation pipelines.",
          "Sped up daily ingestion processing times from hours to minutes.",
          "Eliminated data corruption issues in downstream databases."
        ],
        stack: ["Python", "Polars", "Data Ingestion", "Automation Scripts"]
      }
    ]
  },
  {
    slug: "archer",
    name: "Archer (Startup)",
    role: "Generalist Software Engineer",
    period: "2021 – 2023",
    summary: "One of 5 engineers in the entire tech team. Owned development, design decisions, deployment, and scraping pipelines end-to-end.",
    projects: [
      {
        title: "Java Backend Services from Scratch",
        role: "Core Backend Engineer",
        period: "2021 – 2022",
        problem: "The startup needed to launch a robust, scalable backend MVP with extremely limited time and resources.",
        approach: [
          "Designed and built the core Java backend architecture from the ground up.",
          "Implemented clean, modular services with strict separation of concerns.",
          "Established robust error handling and logging systems to catch production bugs early."
        ],
        outcomes: [
          "Delivered a production-ready backend MVP within 3 months.",
          "Created a scalable foundation that supported subsequent product iterations without major refactoring.",
          "Maintained 99.9% uptime during early user onboarding phases."
        ],
        stack: ["Java", "Spring Boot", "PostgreSQL", "REST APIs", "System Design"]
      },
      {
        title: "Selenium & Python Scraping Engine",
        role: "Lead Scraping Engineer",
        period: "2022 – 2023",
        problem: "Target websites utilized heavy dynamic rendering and anti-bot measures, causing existing scraping tools to fail.",
        approach: [
          "Built a resilient, distributed scraping pipeline using Python and Selenium.",
          "Implemented smart rotation of user-agents, proxies, and dynamic wait times to bypass detection.",
          "Designed robust parsing logic to handle unexpected layout changes gracefully."
        ],
        outcomes: [
          "Achieved a 98% success rate on highly protected target websites.",
          "Ingested millions of clean records daily to power the core product database.",
          "Reduced scraping pipeline failures due to layout changes by 80%."
        ],
        stack: ["Python", "Selenium", "Web Scraping", "Data Extraction"]
      },
      {
        title: "End-to-End Startup DevOps",
        role: "DevOps & Infrastructure Lead",
        period: "2021 – 2023",
        problem: "With no dedicated DevOps team, the startup lacked automated deployment pipelines and infrastructure monitoring.",
        approach: [
          "Containerized all backend and scraping services using Docker.",
          "Built automated CI/CD pipelines to build, test, and deploy services on every commit.",
          "Set up lightweight monitoring and alerting systems to notify the team of production issues instantly."
        ],
        outcomes: [
          "Reduced deployment times from manual, error-prone hours to a single automated click.",
          "Enabled the 5-person team to deploy multiple times a day with high confidence.",
          "Drastically reduced mean-time-to-resolution (MTTR) for production incidents."
        ],
        stack: ["Docker", "Linux / WSL2", "CI/CD", "Cloud Infrastructure", "Nginx"]
      }
    ]
  },
  {
    slug: "tcs",
    name: "Tata Consultancy Services (TCS)",
    role: "Software Engineer",
    period: "2018 – 2021",
    summary: "Worked in ML Research and Automation using Python for 2 years, and on large-scale Java enterprise project delivery for 2.6 years.",
    projects: [
      {
        title: "ML Research & Automation Frameworks",
        role: "Machine Learning Researcher",
        period: "2018 – 2020",
        problem: "Manual testing and verification workflows for ML models were slow, repetitive, and lacked standardized metrics.",
        approach: [
          "Developed custom automation frameworks in Python to evaluate model performance metrics dynamically.",
          "Researched and implemented optimized data preprocessing pipelines for machine learning inputs.",
          "Created clean, interactive dashboards to visualize model training progress and feature importance."
        ],
        outcomes: [
          "Reduced manual testing effort by over 70% across multiple research projects.",
          "Standardized model evaluation metrics, enabling faster and more reliable deployment decisions.",
          "Published internal research findings on automated model validation techniques."
        ],
        stack: ["Python", "Machine Learning", "Data Preprocessing", "Automation"]
      },
      {
        title: "Enterprise Java Delivery",
        role: "Java Enterprise Developer",
        period: "2020 – 2021",
        problem: "A major enterprise client required critical feature updates on a massive, legacy Java application under tight compliance deadlines.",
        approach: [
          "Collaborated with a large cross-functional team to design and implement compliant Java enterprise features.",
          "Refactored legacy code blocks to improve performance and adhere to modern security standards.",
          "Wrote extensive unit and integration tests to guarantee zero regressions in production."
        ],
        outcomes: [
          "Successfully delivered all critical compliance features on time.",
          "Improved application performance by 20% through targeted refactoring of database queries.",
          "Maintained a pristine production record with zero regressions introduced."
        ],
        stack: ["Java", "Enterprise Systems", "Oracle SQL", "JUnit", "Spring"]
      },
      {
        title: "Automated Regression Suite",
        role: "Automation Engineer",
        period: "2019 – 2020",
        problem: "Enterprise release cycles were delayed by weeks due to the time required for manual regression testing.",
        approach: [
          "Designed and implemented a comprehensive automated regression suite from scratch.",
          "Integrated the suite directly into the CI/CD pipeline to run automatically on every build.",
          "Built detailed reporting modules to generate clear, actionable bug reports on failure."
        ],
        outcomes: [
          "Reduced regression testing times from 2 weeks to under 4 hours.",
          "Enabled the development team to release updates with significantly higher confidence.",
          "Caught critical production-blocking bugs early in the release cycle."
        ],
        stack: ["Python", "Selenium", "Test Automation", "CI/CD"]
      }
    ]
  }
];

export function getCompanyBySlug(slug: string): CompanyDetail | undefined {
  return COMPANY_DETAILS.find((c) => c.slug === slug);
}

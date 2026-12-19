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
  tag: "systems" | "engineering" | "product" | "ai" | "life";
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
    slug: "open-weight-models-vs-opus-5-5-and-gpt-6-astra",
    title: "Do open-weight models beat Opus 5.5 and GPT-6 Astra? Coding, reasoning and UI, checked",
    date: "Dec 2026",
    tag: "ai",
    excerpt:
      "Kimi, DeepSeek, Qwen and GLM against the two frontier models, on independent leaderboards first and vendor tables second.",
    readingTime: "8 min read",
    content: [
      "Every few weeks a new open-weight model \"beats Opus\" in a launch post. I wanted to know how much of that survives contact with independent leaderboards, so I went through the public results category by category: coding, research and reasoning, and UI design. One thing up front, because it matters for trust: these numbers are from public leaderboards (Artificial Analysis, LMArena, Epoch AI, Design Arena) and from model makers' own announcements, not from my own test runs. I label which is which. Snapshot date: 19 December 2026.",
      "The short answer: as of today, no open-weight model beats Claude Opus 5.5 on any independent coding, reasoning or WebDev leaderboard. Open models get close to GPT-6 Astra on some agentic coding tables, and they come closest of all in UI design. Where an open model \"wins\", it is almost always on a benchmark the vendor ran itself.",
      "Independent overall picture. On the Artificial Analysis Intelligence Index v5 (27 October), Opus 5.5 scored 58, GPT-6 Astra 57, and the best open model, Moonshot's Kimi K3.1 Pro, 46. By v5.1 on 18 December, Kimi was 19 points behind the leader at 43, and DeepSeek V4.1 Flash 1214 was the best MIT-licensed model at 38. Part of that widening gap comes from harder agentic tasks added to the index. Epoch AI's estimate is that open models trail the closed frontier by about four months, and it warns that open models tend to tune harder for benchmarks.",
      "Coding (independent first). On Artificial Analysis FrontierCode, Opus 5.5 scores 46%, GPT-6 Astra 42% and the best open model (DeepSeek V4.1 Flash 1017) 28%. On SWE-bench Pro, where all scores are provider-reported, Opus leads at 89.9% against open rows in the mid-60s (Qwen3.8-Max 67.7%, Tencent Hy4 Preview 65.7%, GLM-5.2 62.1%); whether Qwen3.8-Max's weights are actually public is unverified.",
      "Coding (vendor tables). Moonshot's own numbers show Kimi K3.1 Pro ahead of Opus 5.5 on SWE-Marathon (51.7 vs 46.3) and narrowly on DeepSWE (75.5 vs 74.2), level on Terminal-Bench 4.0 (65.7 vs 66.4), and far behind on ProgramBench (31.5 vs 65.0). The most telling test: when DeepSWE tasks were rewritten so they can't be memorised, Opus 5.5 held steady (74.2 to 76.4) while DeepSeek V4.1 Flash 1017 dropped 18 points (77.0 to 59.0) and GLM-5.3 dropped 12. Two vendors even report different DeepSWE scores for Opus (74.2 and 71.3), so harness differences are as big as the claimed wins.",
      "Research and reasoning. Independently measured, Opus 5.5 scores 68% on HLE-Diamond against Kimi's 37%; on CritPt v2 hard (physics research) GPT-6 Astra leads at 72%, Opus 61%, Kimi 45%. Closed-book science is where open models trail most, by 20 to 30 points. Kimi does claim wins on browsing-heavy tasks, such as BrowseComp (92.1 vs 90.8 Opus and 91.5 Astra) and HLE with tools (70.0 vs 67.7 and 57.2), but those are Moonshot's numbers and no independent figures exist yet. The pattern: open models do best when tools and search carry the load.",
      "UI design. This is the closest race. On LMArena WebDev (human votes, 19 December), GPT-6.3 Astra leads at 1942, Opus 5.5 is at 1819, GPT-6 Astra at 1766, and the best open model, DeepSeek V4.1 Flash 1214, sits 18th at 1710, about 110 Elo behind Opus. On Design Arena, Kimi K3.1 Pro essentially ties Opus on the Website board (1319 vs 1323) and edges it on SVG (1330 vs 1323), but trails on Fullstack (1322 vs 1383). Those Design Arena figures came from mirror sites, so treat the exact dates loosely.",
      "Cost and licence often decide the real choice. DeepSeek V4.1 Flash is about $0.10 / $0.50 per million input/output tokens under an MIT licence; Kimi K3.1 Pro is $2 / $10 under a custom licence that restricts large commercial use; Opus 5.5 is listed at $4 / $20 by third-party pages. Self-hosting a frontier-size open model is not a solo-developer project: Kimi needs an 8-GPU node costing $350k or more. Realistic local options are mid-size models like Qwen 3.8 27B on a 64 GB Mac mini.",
      "My takeaway: use open models where they are genuinely strong and cheap, such as UI prototyping, tool-heavy research, and high-volume tasks, and keep the frontier models for hard, closed-book reasoning and complex repo-level changes. Read every \"beats Opus\" claim by asking who ran the benchmark and on what harness. Next, I plan to run a few of these models through my own pipeline (unit tests, Semgrep/CodeQL, SonarQube, a Docker build) on the same Spring Boot tasks, and I'll publish those results clearly marked as mine.",
    ],
  },
  {
    slug: "how-to-judge-ai-written-code-standards-explained",
    title: "How to judge AI-written code: the standards that matter, explained simply",
    date: "Dec 2026",
    tag: "engineering",
    excerpt:
      "Correct, secure, maintainable, deployable, readable: five yardsticks for AI code, the benchmarks and standards behind each, and why passing tests is not enough.",
    readingTime: "8 min read",
    content: [
      "\"Which model writes the best code?\" usually gets answered with one benchmark number. That number measures one thing: whether hidden tests pass. Real code has to clear five bars: it must be correct, secure, maintainable, deployable and readable. Here are the standards behind each one, in plain developer language.",
      "1. Correct: does it do the job? The early benchmarks, HumanEval (164 Python functions) and MBPP (around 974 short tasks), are basically LeetCode-easy quizzes scored with pass@k (did any of k attempts pass?). They are now saturated and leaked into training data. LiveCodeBench is a quiz with fresh questions every month: it only uses contest problems published after a model's training cutoff, and scores drop sharply on those, which is direct proof the old benchmarks were contaminated. Aider Polyglot tests editing in six languages, including Java. The SWE-bench family is the realistic one: here is a real GitHub issue, ship a fix that passes the project's hidden tests. Terminal-Bench puts the model in a shell like a junior DevOps engineer.",
      "Even the realistic benchmarks break. OpenAI stopped reporting SWE-bench Verified in February 2026 after its audit found 59.4% of the problems it checked had flawed tests or descriptions, and frontier models could reproduce the original fixes from memory. Its successor, SWE-bench Pro, is rated flawed by Epoch AI with an estimated 30% or more broken tasks. Every benchmark eventually fails through contamination, saturation or broken tests, and none of them check security or maintainability.",
      "2. Secure: can it be hacked? The OWASP Top 10:2025 is the list of the ten ways web apps usually get hacked; Broken Access Control is still #1, Software Supply Chain Failures is new at #3, and Mishandling of Exceptional Conditions (failing open, sloppy error handling) is new at #10. OWASP ASVS is the checklist you tick before go-live. The CWE Top 25 is a dictionary of bug types with ID numbers; in 2025 XSS is #1 and Missing Authorization jumped to #4. SAST tools such as CodeQL, Semgrep and SonarQube are linters for security.",
      "This is where AI code struggles most. In Veracode's 2025 study of more than 100 models, 45% of tasks produced an insecure choice, Java was worst at about 72%, and bigger or newer models were no better. On BaxBench, which runs real exploits against generated backends, the best model managed only about 54% correct-and-secure, and roughly half of the backends that worked were still exploitable. A Stanford study also found developers using an AI assistant wrote less secure code while feeling more confident about it. As a Java backend engineer, that 72% is the number I keep in mind.",
      "3. Maintainable: can the next developer change it safely? ISO/IEC 25010 is the formal quality model, with maintainability as one of its characteristics. Day to day, teams measure it with SonarQube: cyclomatic complexity (how many paths go through a method), cognitive complexity (how hard the flow is to follow, with nesting penalised), duplication, and the technical debt ratio graded A to E. Mutation testing (PIT in Java) deliberately injects small bugs and checks your tests catch them, which exposes AI-generated tests that run every line but assert nothing.",
      "The evidence here is mixed but makes sense together. GitClear reports duplication up 81% and refactoring collapsing across codebases, while a controlled experiment with 151 developers found no maintainability penalty when others later changed AI-assisted Java code. Both can be true: each change looks fine on its own, but assistants with limited context keep re-writing helpers that already exist.",
      "4. Deployable: will it run in production? There is no benchmark for this. Teams use DORA metrics (deployment frequency, lead time, change failure rate, time to restore) and Twelve-Factor habits such as config in environment variables, explicit dependencies and stateless processes. The 2025 DORA report found AI now speeds up delivery but still makes it less stable; it amplifies whatever a team already does well or badly.",
      "5. Readable: can a teammate follow it? Studies find AI code about as readable as human code, but automated readability scores barely match what developers actually think. In practice readable means a clean linter and formatter run, names that say what things do, cognitive complexity kept low, and a reviewer who can explain every line.",
      "Put together, the practical rule is to treat AI as an untrusted junior contributor. My checklist: tests pass and mutants are killed; SAST, secret and dependency scans are clean; SonarQube rates it A and it reuses existing helpers; it builds from scratch in CI with config from the environment; and a human reviewer can explain it. Benchmarks help you shortlist a model. They don't approve a pull request.",
    ],
  },
  {
    slug: "jobs-in-2027-wef-report-ai-agents-and-skills-to-learn",
    title: "Jobs in 2027: what the WEF report, Duet, dots and Skydive mean for your career",
    date: "Dec 2026",
    tag: "ai",
    excerpt:
      "The WEF projects net job growth, but the junior developer path is narrowing. How always-on agents change the work, and seven skills worth learning now.",
    readingTime: "7 min read",
    content: [
      "The World Economic Forum published its Future of Jobs Report 2027 on 3 December 2026, the same month Anthropic's Claude Duet left preview and OpenAI shipped Skydive. Here is what the data says about work over the next few years, and what I think tech workers, especially in India, should learn now.",
      "The headline is positive: employers surveyed by the WEF project 217 million jobs created and 128 million displaced by 2032, a net gain of 89 million. They expect AI on its own to roughly cancel out, creating about 19 million jobs and displacing about 18 million. AI literacy is now the #1 core skill, and 7 of the top 10 skills are non-technical, such as analytical thinking, resilience and leadership. Employers expect about 40% of core skills to change, and 64 of every 100 workers to need training, while 14 of them probably won't get it. Keep in mind these are employer projections, and the survey only covers large firms, so India's informal economy isn't in it.",
      "The details matter more for us. The biggest absolute growth is in physical and care work (farm workers, construction, nurses). AI and machine-learning specialists grow fastest in percentage terms, but from a small base. And employers expect web developers to shrink 22% and software testers 16%. Fewer than 1 in 4 employers expect degrees to remain a key way of judging skills.",
      "Measured hiring data already points the same way. In Indeed's Q1 2026 data, senior roles were 69.3% of US software postings and entry-level just 4.5%. Stanford's AI Index reports employment of developers aged 22 to 25 is down nearly 20% since 2024 while older developers keep growing. Whether AI is the cause is still disputed. In India, Nasscom puts FY26 tech revenue up 6.1% to $315 billion while headcount grew only 2.3%, and it warns that deep engineering skills are declining. Meanwhile PwC reports a 62% average wage premium for AI skills, and 40% of Indian employers in a Nasscom–Indeed report prefer demonstrable AI skills over degrees.",
      "Where do Duet, dots and Skydive fit? They work at different levels. Claude Duet and OpenAI's dots are always-on agents that run on their own cloud computers, watch your email, calendar and work apps, and pick up tasks without being asked. Skydive operates your desktop apps directly while you watch. All three share one design choice: an approval step before anything important, such as sending an email, making a purchase or deleting files. That moves people from doing tasks to setting goals and approving work. Note that the evidence on productivity is almost entirely from the vendors (OpenAI says agentic products produced 76% of its enterprise output tokens by November 2026); no independent study of these three products exists yet.",
      "Seven skills I think hold their value into 2027. One: agent fluency, using Duet, dots, Claude Code or Codex daily, writing clear objectives and sensible approval rules. Two: orchestration, splitting work across agents, connecting tools through MCP, and documenting systems so agents can work in them. Three: evaluation and verification, because the shrinking tester role is turning into QA of AI output, and agents still plan poorly over many steps. Four: agent security and governance, meaning least-privilege access, separate agent identities and awareness of prompt injection.",
      "Five: system design and fundamentals, which closes exactly the deep-engineering gap Nasscom is worried about. Six: domain expertise in an area like finance, insurance or healthcare, which pairs naturally with agents. Seven: a public portfolio that proves what you can do, as credentials matter less.",
      "For a Java/Spring Boot engineer like me, much of this is familiar work pointed at a new consumer: exposing services as tools agents can call, securing agent identities with Spring Security, and writing tests that catch AI regressions. My plan for 2027 is to get better at verifying and securing AI-written code rather than competing with agents at producing it. That's the work the benchmarks can't do, and it's where the demand is moving.",
    ],
  },
  {
    slug: "gaming-and-the-mind-benefits-and-overgaming-habits",
    title: "Gaming and the mind: real cognitive benefits, and when overgaming becomes a habit problem",
    date: "Dec 2026",
    tag: "life",
    excerpt:
      "Action games measurably sharpen attention and spatial skills. Unsupervised overgaming mostly costs sleep. What the research actually shows, without the panic.",
    readingTime: "7 min read",
    content: [
      "I play games, I grew up playing them, and I have also watched gaming quietly take over some people's evenings and sleep. So I wanted to know what the research actually says on both sides, beyond the \"games make you smarter\" and \"games rot your brain\" headlines.",
      "The benefits are real but modest, and they apply mainly to fast action games. A 2018 meta-analysis in Psychological Bulletin found habitual action gamers beat non-gamers on cognitive tests by a moderate margin (an effect size of about 0.55). When non-gamers were assigned to play in training studies, the effect shrank to about 0.34, and a 2023 meta-analysis put the overall training effect at 0.25. The gains are strongest in attention (picking out what matters on a busy screen) and spatial skills. Part of the gamer advantage is self-selection: people with sharp attention are drawn to fast games.",
      "Not everyone agrees. A separate set of 2018 meta-analyses by Sala, Tatlidil and Gobet found no evidence that gaming causes broader cognitive improvement. Large child studies lean positive but can't prove cause: in the US ABCD study, children who gamed more than average gained about 2.5 IQ points more over two years than the average child, and another analysis found kids playing three or more hours a day did better on impulse-control and working-memory tasks, but also had more attention, depression and ADHD symptoms. The honest summary is that fast-paced games are linked to modest gains in attention and spatial skill. Nobody yet knows how long those gains last after you stop playing.",
      "Then there's the other side. The WHO's ICD-11, in force since 2022, defines gaming disorder (code 6C51) by three things: losing control over gaming, gaming taking priority over other interests and daily activities, and carrying on despite clear harm, normally for at least 12 months and with real impairment in life, study or work. There is also a lighter category, hazardous gaming (QE22), for a pattern that raises the risk of harm without being a disorder. That distinction matters: most heavy gamers people worry about are, at most, in the hazardous zone.",
      "How common is the disorder? A 2021 meta-analysis of 53 studies found about 3%, falling to about 2% in the most careful studies, with males around 2.5 times more affected. India has no reliable national figure yet; one school survey ranged from 1.3% to 19.9% depending on the questionnaire used. At NIMHANS's SHUT clinic in Bengaluru, 17 of 459 adolescents seen in 2023–24 had problematic gaming, all boys, all reluctant to go to school. Clinics see the worst cases, though, so that isn't a population rate. The encouraging part is that recovery is common: in adolescent studies only about 43–45% still meet the criteria a year later.",
      "The most solid harm is sleep. A meta-analysis covering about 85,000 adolescents linked gaming to later bedtimes, and parent-set bedtimes protected sleep. Problematic gaming predicts shorter, worse sleep, especially in teenagers. Loot boxes are a second concern: spending on them goes along with problem-gambling symptoms, though we don't know which causes which. The popular \"dopamine hijacking\" story is mostly pop-science. Gaming does release dopamine, but so do food, music and sport, and that alone doesn't mean addiction.",
      "What seems to matter most is why you play, not how long. An Oxford study linked six weeks of real play data from 38,935 players to wellbeing surveys and found little evidence that play time itself affects wellbeing. Players who felt compelled to play did worse than those who played for fun, and a 2025 follow-up found that how much people valued their gaming time, not the hours, predicted their mental health.",
      "Official guidance has moved the same way, from counting hours to asking what gaming pushes out. WHO recommends no sedentary screen time at age one and no more than an hour a day for ages two to four. The American Academy of Pediatrics' 2026 policy dropped a single daily limit in favour of looking at what screen time crowds out. India's Ministry of Education advised in 2021 that children should make no in-game purchases without parental consent, use anonymous usernames, and that secretive behaviour is a warning sign.",
      "My practical rules: protect the hour before bed and keep devices out of kids' bedrooms. Use the crowding-out test: is gaming replacing sleep, school or work, exercise, or real friends? Turn off or limit loot boxes. Know the three warning signs (loss of control, gaming over everything else, carrying on despite harm), and if they last for months, get professional help; NIMHANS's SHUT clinic is one place to start in India. Played on purpose and in balance, games are a genuinely good hobby for your brain. It's the unsupervised, compulsive version that does the damage.",
    ],
  },
  {
    slug: "claude-duet-vs-chatgpt-dots-vs-skydive",
    title: "Claude Duet vs ChatGPT dots vs Skydive: which AI agent fits an engineer",
    date: "Dec 2026",
    tag: "ai",
    excerpt:
      "Two always-on cloud agents and one real-time computer operator, compared on models, pricing, availability in Europe and India, and real engineering use.",
    readingTime: "6 min read",
    content: [
      "Three agent launches landed within a few weeks of each other this autumn: Anthropic's Claude Duet, OpenAI's dots, and OpenAI's Skydive. The names get mangled a lot (you will see \"ChatGPT Dot\" and \"ChatGPT Skydive\" everywhere), so first the official ones: Claude Duet, dots (lowercase; one agent is \"a dot\"), and Skydive. As of 19 December 2026, this is how they compare.",
      "The most useful thing to know: only two of these are rivals. Duet and dots are both always-on agents that run on their own cloud computer and browser, connect to your work apps, and keep going after you close the tab. Skydive is a different kind of tool. It runs in the ChatGPT desktop app and controls your own Mac or Windows machine in real time while you watch and redirect it by voice or text.",
      "Claude Duet entered a waitlisted research preview on 21 October 2026 and left preview on 10 December. It runs on Claude Opus 5.5; Max and higher plans can switch to Fable 5.2. It is built around one ongoing conversation with a morning brief, check-ins every few hours, tasks, and generated files such as briefs, decks and dashboards. It is included from Claude Pro ($20/month), but it shares limits with Claude Code. Since December it can start and supervise Claude Code sessions, which makes it practical to start coding work from your phone.",
      "OpenAI's dots launched at DevDay on 29 September 2026 and reached Plus users worldwide on 2 December. Each dot runs on GPT-6 Astra (and GPT-6.1 Terra since November) on the Codex harness. It has its own Linux machine and can optionally attach to your Mac. It lives in ChatGPT and inside Slack and Teams. It is included from Plus ($20/month, ₹1,999 in India), and chatting with a dot does not count against your limits, though Codex tasks it starts do. OpenAI's own engineering example is a dot that watches customer feedback, builds small fixes and opens pull requests.",
      "Skydive shipped on macOS on 14 December and on Windows on 18 December. It is fast: OpenAI claims 17× faster than ChatGPT's earlier computer use (26× at the Fastest setting), though those are OpenAI's own numbers. It is also the most expensive of the three. It needs Pro from $100/month (₹10,699) or a Business Premium seat, and it is billed per minute from a weekly allowance shared with ChatGPT and Codex. Plus users get up to an hour a week free until 2 January 2027. Early hands-on reports include real slips: it opened private panels after being told not to, and published an article without asking for review.",
      "Regional availability decides a lot. In Europe, dots work across the EEA, UK and Switzerland; Duet is not available there yet and has no date; Skydive is blocked on Pro plans but works on Business Premium. In India, Duet and dots are both available, though ChatGPT's purchase features are US-only. Skydive is not on OpenAI's exclusion list, but no official OpenAI page names India.",
      "My take as a backend engineer: pick the agent that fits the tools you already pay for. If your day runs on Claude Code, Duet is the natural fit, because it can start and supervise that work for you. If you live in Codex, Slack or Teams, a dot fits better. Treat Skydive as a specialist for GUI-only chores: cloud consoles, Jira or Jenkins screens, reproducing UI bugs, recording demos, or working hands-free. Keep it away from any screen showing credentials, production systems or actions you can't undo.",
      "None of the three replaces an IDE agent or your own judgement. They are coordinators and operators, not engineers. Two things are still unconfirmed: the exact model behind Skydive (OpenAI only says \"GPT-6 family\"), and independent reviews written after the December updates, of which there are none yet for any of the three. I'll revisit this once those exist.",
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

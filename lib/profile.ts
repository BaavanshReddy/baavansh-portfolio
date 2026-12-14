// ============================================================================
//  PROFILE CONTENT
//  The site and live chat share this profile. Offline chat uses knowledge.ts.
// ============================================================================

export interface ProfileLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  tag: string;
  blurb: string;
  description: string;
  tech: string[];
  highlights: string[];
  links: ProfileLink[];
  flagship?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  points: string[];
  current?: boolean;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Edge {
  title: string;
  detail: string;
}

export interface KnowledgeChunk {
  id: string;
  title: string;
  source: string;
  keywords: string[];
  text: string;
}

// ----------------------------------------------------------------------------
//  CORE PROFILE
// ----------------------------------------------------------------------------

export const profile = {
  name: "Baavansh Reddy Gundlapalli",
  shortName: "Baavansh",
  initials: "BG",
  headline: "Backend & AI Systems Engineer",
  tagline: "I build backend APIs, retrieval tools, and connected systems.",
  status:
    "Open to forward deployed engineering, backend, AI/ML, Python, IoT, and systems roles",
  location: "New Brunswick, NJ",
  university: "Rutgers University",
  major: "Computer Science",
  gradYear: "May 2026",
  email: "baavanshreddy@gmail.com",
  github: "https://github.com/BaavanshReddy",
  linkedin: "https://www.linkedin.com/in/baavansh-reddy-gundlapalli",
  pypi: "https://pypi.org/project/agentmemry/",
  availability: "Open to engineering roles",
  summary:
    "I'm a backend and AI systems engineer and a Rutgers Computer Science graduate (Magna Cum Laude, 3.76 GPA). My work spans TypeScript APIs and PostgreSQL access controls at TAIRC, stakeholder presentations and live API integration at LIVELY, and device telemetry at KAVACH. I published AgentMemry on PyPI and co-authored a BM25 and RAG evaluation study. My projects include a Python healthcare data API, local ML deployment and monitoring, and systems work in compilers, RISC-V, and filesystems.",
};

// ----------------------------------------------------------------------------
//  HERO PROOF STRIP — the four numbers a recruiter scans for
// ----------------------------------------------------------------------------

export const heroStats: { label: string; value: string }[] = [
  { label: "Experience", value: "4 years" },
  { label: "Open source", value: "Live on PyPI" },
  { label: "IoT platform", value: "2 years" },
  { label: "Systems in C", value: "3 projects" },
];

// ----------------------------------------------------------------------------
//  WHAT MAKES ME DIFFERENT  (the "unfair edges")
// ----------------------------------------------------------------------------

export const edges: Edge[] = [
  {
    title: "Engineering experience since 2022",
    detail:
      "I've built Java and Spring Boot business systems, spent two years on an IoT security platform at KAVACH, completed two engineering externships, and developed TypeScript APIs and PostgreSQL access controls at TAIRC.",
  },
  {
    title: "Published open source",
    detail:
      "AgentMemry is my memory library for AI agents: ~500 lines, a 15-test pytest suite, local-first, and published on PyPI where anyone can pip install it.",
  },
  {
    title: "Stakeholder communication and delivery",
    detail:
      "As a LIVELY extern, I spoke directly with nontechnical stakeholders, presented our project work, and connected the event-search interface to the team's live FastAPI and Supabase backend.",
  },
  {
    title: "Rare systems depth",
    detail:
      "I built a full compiler (lexer, recursive-descent parser, AST, and code generation), a single-cycle RISC-V CPU in C, and a Unix-style filesystem with inodes and persistence. I reason about how code actually runs on real hardware, not just how to call an API.",
  },
  {
    title: "Hardware-to-cloud range",
    detail:
      "IoT telemetry and device-data flows on one end, PostgreSQL, REST APIs, authentication, AWS-deployed services, and React front ends on the other. I've worked at both ends of that line in production codebases.",
  },
  {
    title: "Tests what I build",
    detail:
      "15-test pytest suite on AgentMemry, JUnit coverage on RuPizza. I don't ship code I haven't verified.",
  },
];

// ----------------------------------------------------------------------------
//  PROJECTS
// ----------------------------------------------------------------------------

export const projects: Project[] = [
  {
    id: "agentmemry",
    name: "AgentMemry: Open-Source Memory for AI Agents",
    tag: "AI / Open Source · Published on PyPI",
    blurb:
      "My open-source, local-first memory library for AI agents: SQLite, on-device embeddings, no cloud. Published on PyPI.",
    description:
      "AgentMemry is a ~500-line Python library I built, open-sourced, and published to PyPI that gives AI agents persistent memory without a cloud database or any API keys. It stores memories in a single SQLite file, embeds them locally with sentence-transformers, and retrieves them by cosine similarity. I added a Maximal Marginal Relevance (MMR) diversity mode and per-agent namespacing so multiple agents can share one database safely. The public API is covered by 15 passing unit tests.",
    tech: [
      "Python",
      "SQLite",
      "sentence-transformers",
      "Semantic Search",
      "MMR",
      "pytest",
    ],
    highlights: [
      "Published on PyPI: pip install agentmemry",
      "Local-first: no cloud database, no API keys, works offline",
      "Semantic retrieval (cosine similarity) + MMR diversity mode",
      "Per-agent namespacing inside a single SQLite database",
      "Public API covered by 15 pytest tests",
      "~500 lines, no heavy dependencies, MIT licensed",
    ],
    links: [
      { label: "PyPI", href: "https://pypi.org/project/agentmemry/" },
      { label: "Source", href: "https://github.com/BaavanshReddy/agentmemry" },
    ],
    flagship: true,
  },
  {
    id: "healthresearch-omop-lab",
    name: "HealthResearch OMOP Lab",
    tag: "Backend / Data Integration",
    blurb:
      "A Dockerized Python and FastAPI service for loading synthetic health records, searching notes, and exposing FHIR-style resources.",
    description:
      "I built a personal healthcare data integration lab with FastAPI and PostgreSQL. It loads synthetic records into an OMOP-inspired relational schema, exposes five FHIR-style resource types, and searches notes with BM25 and TF-IDF reranking. Docker Compose runs the stack, and GitHub Actions runs pytest.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Docker Compose", "pytest"],
    highlights: [
      "Synthetic health-record ingestion and data quality checks",
      "FastAPI routes for five FHIR-style resource types",
      "Clinical note search with BM25 and TF-IDF reranking",
      "Automated tests in GitHub Actions",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/BaavanshReddy/healthresearch-omop-lab",
      },
    ],
  },
  {
    id: "portfolio",
    name: "Chat-with-Baavansh Portfolio",
    tag: "AI / Full-stack",
    blurb:
      "The site you're on: a Next.js portfolio with an embedded assistant that answers from a structured knowledge base.",
    description:
      "I paired a Next.js front end with an assistant that answers questions about my projects and experience. With an API key configured, a server route sends the knowledge base to Claude and checks the reply for unsupported claims. If the live engine is unavailable, a keyword-retrieval engine ranks knowledge chunks in the browser and returns answers with their sources.",
    tech: ["Next.js", "TypeScript", "Claude API", "Retrieval", "Tailwind CSS"],
    highlights: [
      "Answers grounded in a structured knowledge base",
      "Live Claude API engine with an in-browser retrieval fallback",
      "Offline answers cite their knowledge-base sources",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/BaavanshReddy/baavansh-portfolio",
      },
    ],
  },
  {
    id: "tinyl",
    name: "TinyL Compiler",
    tag: "Compilers",
    blurb:
      "A full compiler for the TinyL language: lexer, parser, AST, code generation.",
    description:
      "I built a complete compiler (lexer, recursive-descent parser, AST, intermediate representation, and code generation) translating the TinyL language from a formal grammar down to stack-based bytecode.",
    tech: ["Python", "Compilers", "Parsing", "ASTs", "Code Generation"],
    highlights: [
      "Lexer and recursive-descent parser with AST construction",
      "Intermediate representation and translation pipeline",
      "End-to-end: source text to generated target bytecode",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/BaavanshReddy/tinyl-compiler",
      },
    ],
  },
  {
    id: "neuralnet",
    name: "Neural Network from Scratch",
    tag: "AI / Fundamentals",
    blurb:
      "Perceptron and 3-layer neural net implemented from scratch, with hand-coded forward pass and backprop.",
    description:
      "I implemented a perceptron and a 3-layer neural network with hand-coded forward propagation and backpropagation in NumPy. A later benchmark rebuilt the same network in PyTorch and Keras on identical data, weights, and batch order: all three agree to within 1e-15 in float64 and reach 90.2% digit and 90.9% face test accuracy over 3 seeds.",
    tech: ["Python", "NumPy", "PyTorch", "TensorFlow/Keras"],
    highlights: [
      "Hand-coded forward pass and backprop, no ML framework for the core",
      "90.2% digits, 90.9% faces (test, 3 seeds)",
      "Matches PyTorch and Keras to within 1e-15 in float64",
    ],
    links: [
      {
        label: "Case study",
        href: "/projects/neural-network-training-benchmark",
      },
      {
        label: "Source",
        href: "https://github.com/BaavanshReddy/neural-net-from-scratch",
      },
    ],
  },
  {
    id: "riscv",
    name: "RISC-V CPU Simulator",
    tag: "Systems / C",
    blurb:
      "A single-cycle RV32I processor in C: full instruction decode, datapath, and a 1 KiB direct-mapped cache.",
    description:
      "I wrote a single-cycle RISC-V RV32I CPU simulator in C: instruction fetch and decode, the datapath and register file, and a 1 KiB direct-mapped cache with the memory hierarchy modelled around it. This is the project that turned computer architecture from a lecture topic into something I can reason about while debugging real systems.",
    tech: ["C", "RISC-V", "Computer Architecture", "Caches"],
    highlights: [
      "Full RV32I instruction decode and single-cycle datapath",
      "1 KiB direct-mapped cache with hit/miss accounting",
      "Memory hierarchy simulation end to end",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/BaavanshReddy/risc-v-simulator",
      },
    ],
  },
  {
    id: "filesystem",
    name: "Unix-Style Filesystem",
    tag: "Systems / C",
    blurb:
      "A Linux-like virtual filesystem in C: inodes, Unix permissions, persistence, and an interactive shell.",
    description:
      "I built a Linux-like virtual filesystem in C around a real inode architecture, with Unix-style permissions, serialization so the filesystem persists across runs, and an interactive shell to drive it. Writing it is why system calls, file descriptors, and permission bits stopped being abstractions.",
    tech: ["C", "Operating Systems", "Inodes", "Serialization"],
    highlights: [
      "Inode-based layout with directory and file allocation",
      "Unix permission model and ownership checks",
      "Persistent serialization plus an interactive shell",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/BaavanshReddy/linux-filesystem",
      },
    ],
  },
  {
    id: "rupizza",
    name: "RuPizza: OOP Ordering App",
    tag: "OOP / Java",
    blurb:
      "JavaFX ordering app designed around OOP: inheritance, polymorphism, Factory pattern.",
    description:
      "I developed a JavaFX desktop ordering application designed around object-oriented principles (inheritance, polymorphism, and the Factory pattern), featuring an order builder, store-order management, and JUnit test coverage.",
    tech: ["Java", "JavaFX", "JUnit", "OOP"],
    highlights: [
      "Order builder + store-order management UI",
      "Factory pattern for pizza-type construction",
      "JUnit coverage across the domain layer",
    ],
    links: [
      { label: "Source", href: "https://github.com/BaavanshReddy/RUPizza" },
    ],
  },
  {
    id: "scraper",
    name: "Campus Event Scraper",
    tag: "Python / Automation",
    blurb:
      "Python scraping pipeline → indexed SQLite, with exponential-backoff retries and offline fallback.",
    description:
      "I built a Python web-scraping pipeline that collects and normalizes university event listings into an indexed SQLite database, staying reliable through exponential-backoff retries, URL-based deduplication, and graceful offline fallback when sources are unavailable.",
    tech: ["Python", "BeautifulSoup", "SQLite"],
    highlights: [
      "Normalized event listings into an indexed SQLite database",
      "Exponential-backoff retries and URL-based deduplication",
      "Graceful offline fallback when sources are unavailable",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/BaavanshReddy/campus-event-scraper",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
//  RESEARCH
// ----------------------------------------------------------------------------

export const research = {
  title: "LLM FactCheck: Factual QA Evaluation Framework",
  tech: ["Python", "RAG", "BM25", "TriviaQA"],
  description:
    "I co-authored a two-person course research paper benchmarking LLM factual question-answering across direct prompting, BM25 retrieval, and RAG on a controlled 100-question TriviaQA evaluation set. BM25 surfaced supporting evidence for 90% of questions, yet moving from direct answering to RAG raised normalized exact match by only 3 points (0.66 to 0.69) and token F1 from 0.784 to 0.803, pointing to evidence use and answer generation, not retrieval, as the main bottleneck. The framework includes an 11-class error taxonomy from a manual review and a Streamlit dashboard for inspecting individual failures.",
  repo: "https://github.com/BaavanshReddy/LLM_factcheck",
};

// ----------------------------------------------------------------------------
//  EXPERIENCE  — reverse chronological, mirrors the résumé
// ----------------------------------------------------------------------------

export const experience: ExperienceItem[] = [
  {
    id: "tairc",
    role: "Backend & AI Systems Engineer",
    org: "TAIRC (The AI Research Center)",
    period: "Jun 2026 – Nov 2026",
    summary:
      "Built versioned TypeScript APIs, tenant access controls, and source intake for an AI platform.",
    points: [
      "Built versioned REST APIs for organizations and projects in TypeScript and generated a Next.js client from OpenAPI.",
      "Used idempotency keys and atomic PostgreSQL writes to prevent duplicate records on retries.",
      "Implemented tenant isolation and immediate access revocation with PostgreSQL row-level security. Verified access rules with 113 Vitest tests.",
      "Built a source intake service that classifies prompts, documents, URLs, and images, records provenance, and treats embedded instructions as data. Verified it with 143 TypeScript tests.",
    ],
  },
  {
    id: "lively",
    role: "Full-Stack Engineering Extern",
    org: "LIVELY (Jillcyn Enterprises, LLC), Rutgers MBS Externship Exchange",
    period: "Jan 2026 – May 2026",
    summary:
      "Presented project work to stakeholders and integrated live event search in LIVEY.",
    points: [
      "Spoke directly with nontechnical stakeholders and presented project work as part of a five-person team.",
      "Connected Next.js search and filters to the team's live FastAPI and Supabase backend, replacing mock data with live event results.",
    ],
  },
  {
    id: "lrrh",
    role: "Software Engineering Extern",
    org: "Little Red Riding Hood Inc. (Rutgers MBS Externship Exchange)",
    period: "Sep 2025 – Dec 2025",
    summary:
      "Built secure authentication and real-time tracking for a safety-focused rideshare platform.",
    points: [
      "Engineered secure authentication for a safety-focused rideshare platform, implementing role-based login and credential management for separate rider and driver accounts.",
      "Built driver session tracking and real-time geolocation handling on cloud-deployed (AWS) services, supporting dispatch coordination and passenger-safety workflows.",
    ],
  },
  {
    id: "kavach-iot",
    role: "Backend & IoT Engineering Intern",
    org: "KAVACH (VIANSEC Solutions Pvt. Ltd.), Hyderabad, India",
    period: "Aug 2024 – Aug 2025",
    summary:
      "Integrated IoT telemetry and AI-generated detections into incident and alert workflows.",
    points: [
      "Collaborated with the engineering team to integrate IoT telemetry and AI-generated detections into incident and alert workflows.",
      "Validated device-data flows, monitored system behavior, documented integration issues, and supported troubleshooting.",
    ],
  },
  {
    id: "kavach-swe",
    role: "Software Engineering Intern",
    org: "KAVACH (VIANSEC Solutions Pvt. Ltd.), Hyderabad, India",
    period: "Sep 2023 – Aug 2024",
    summary:
      "Built dashboard functionality for site operations, incident tracking, and alert management.",
    points: [
      "Contributed to dashboard functionality for user access, site operations, incident tracking, and alert management.",
      "Performed software testing, documented defects, and supported Docker-based deployments and application debugging.",
    ],
  },
  {
    id: "rnr",
    role: "Software & Business Systems Intern",
    org: "RNR Facilities Pvt. Ltd. (now RNR Infra Pvt. Ltd.), Hyderabad, India",
    period: "Aug 2022 – Aug 2023",
    summary:
      "Java and Spring Boot work-order and vendor-tracking application backed by MySQL.",
    points: [
      "Contributed to development of a Java and Spring Boot work-order and vendor-tracking application backed by MySQL.",
      "Tested and documented application features while maintaining database records and operational reports.",
    ],
  },
];

// ----------------------------------------------------------------------------
//  LEADERSHIP & ACTIVITIES
// ----------------------------------------------------------------------------

export interface LeadershipItem {
  role: string;
  org: string;
  period: string;
  detail: string;
}

export const leadership: LeadershipItem[] = [
  {
    role: "Community Service Officer",
    org: "Rutgers University Police Department",
    period: "Jan 2025 – May 2026",
    detail:
      "Supported incident response and crowd management for large-scale university events.",
  },
  {
    role: "Risk Management Chair · Head of Judiciary Board · Co-Brotherhood Chair",
    org: "Alpha Phi Delta Fraternity",
    period: "May 2024 – May 2026",
    detail:
      "Three elected positions across two years, leading safety compliance, conduct governance, and member engagement.",
  },
  {
    role: "Administration Secretary",
    org: "ENIGMA Technical Society",
    period: "Aug 2023 – May 2024",
    detail:
      "Organized technical workshops and streamlined communication across society events.",
  },
];

export const languages = ["English", "Hindi", "Telugu"];

// ----------------------------------------------------------------------------
//  SKILLS — aligned to the current résumé
// ----------------------------------------------------------------------------

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: [
      "Python",
      "Java",
      "C",
      "C++",
      "JavaScript",
      "TypeScript",
      "SQL",
      "HTML",
      "CSS",
    ],
  },
  {
    label: "Frameworks & Web",
    items: ["FastAPI", "Node.js", "Express", "Spring Boot", "React", "Next.js"],
  },
  {
    label: "Databases & Storage",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Supabase",
      "MinIO (S3-compatible)",
    ],
  },
  {
    label: "AI & ML",
    items: [
      "LLM integration",
      "RAG pipelines",
      "Vector search",
      "Embeddings",
      "Semantic search",
      "Prompt engineering",
      "LLM evaluation",
      "PyTorch",
      "NumPy",
      "sentence-transformers",
      "Claude API",
    ],
  },
  {
    label: "ML Systems & MLOps (projects)",
    items: [
      "scikit-learn",
      "TensorFlow/Keras",
      "ONNX Runtime",
      "MLflow",
      "Feast",
      "SHAP",
      "Fairlearn",
      "Evidently",
      "Prometheus",
      "Locust",
    ],
  },
  {
    label: "Cloud & DevOps",
    items: ["Docker", "AWS", "Vercel", "Git", "GitHub"],
  },
  {
    label: "Systems & Low-level",
    items: [
      "Computer architecture",
      "RISC-V",
      "Compilers",
      "Operating systems",
      "Memory hierarchies",
      "IoT telemetry",
    ],
  },
  {
    label: "Tools & Concepts",
    items: [
      "pytest",
      "JUnit",
      "Object-oriented design",
      "System design",
      "REST API design",
      "Microservices",
      "Agile collaboration",
    ],
  },
];

// ----------------------------------------------------------------------------
//  CHAT: suggested starter questions
// ----------------------------------------------------------------------------

export const suggestedQuestions: string[] = [
  "How do you fit a Forward Deployed Engineer role?",
  "What ML systems have you built?",
  "Have you trained models on GPUs?",
  "What is AgentMemry?",
  "Tell me about your IoT experience",
  "Why should I hire you?",
  "What's your backend experience?",
  "How many years have you been engineering?",
];

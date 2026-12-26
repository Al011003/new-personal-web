// lib/data.ts

export const personal = {
  name: "Alfarhad Maulana",
  firstName: "Alfarhad",
  lastName: "Maulana",
  location: "Jakarta, Indonesia",
  email: "alfarhad2003@gmail.com",
  phone: "082384965056",
  tagline: "Building the pipeline behind the insight.",
  bio: "I build the warehouse pipelines, lineage, and quality checks that make government procurement data usable.",
  bioLong:
    "I'm a Data Engineer at LKPP, Indonesia's National Public Procurement Agency. I work on the internal data warehouse from end to end: pulling data from APIs, databases, and files, modeling it from staging to datamart, and delivering it for the Satu Data portal.",
  bioLong2:
    "Most of my recent work is about making that data trustworthy: column-level lineage and data quality in OpenMetadata, an app that monitors data availability, and an Iceberg lakehouse with Trino and Spark. I graduated Summa Cumlaude in Information Technology from Telkom University and am first author of an IEEE-published paper.",
  linkedin: "https://linkedin.com/in/al-farhad",
  github: "https://github.com/Al011003",
  tags: ["PostgreSQL", "Airflow", "Trino", "OpenMetadata", "Python"],
  stats: [
    { num: "3.97", label: "GPA / 4.00" },
    { num: "6+", label: "Projects Built" },
    { num: "5+", label: "Technologies" },
    { num: "1", label: "IEEE Publication" },
  ],
};

export const currentWork = {
  logo: "/images/logo-lkpp.png",
  companyFull: "LKPP, Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah",
  status: "Currently working as",
  role: "Data Engineer",
  unit: "Center for Data and Information (Pusdatin), National Public Procurement Agency",
  layers: ["Staging", "Raw", "Core", "Datamart"],
};

export const skills = {
  proficiencies: [
    { label: "SQL / PostgreSQL", pct: 90 },
    { label: "ETL & Orchestration (Airflow)", pct: 90 },
    { label: "Python", pct: 88 },
    { label: "Lineage & Data Quality (OpenMetadata)", pct: 80 },
    { label: "Lakehouse (Trino, Iceberg, Spark)", pct: 75 },
  ],
  categories: [
    {
      name: "Data Engineering",
      items: [
        "Apache Airflow",
        "PostgreSQL",
        "ETL / ELT",
        "Data Warehouse Modeling",
        "Query Optimization",
        "Pandas",
      ],
    },
    {
      name: "Lakehouse",
      items: ["Trino", "Apache Iceberg", "Apache Spark", "MinIO", "DuckDB"],
    },
    {
      name: "Governance & Analytics",
      items: [
        "OpenMetadata",
        "Data Lineage",
        "Data Quality",
        "Power BI",
      ],
    },
    {
      name: "Languages & Tools",
      items: ["Python", "SQL", "Go", "FastAPI", "Docker", "Git", "Linux"],
    },
  ],
  orbit: [
    // ring 1 (inner)
    { icon: "postgresql", label: "PostgreSQL", ring: 1, angle: 0 },
    { icon: "airflow", label: "Airflow", ring: 1, angle: 90 },
    { icon: "trino", label: "Trino", ring: 1, angle: 180 },
    { icon: "spark", label: "Spark", ring: 1, angle: 270 },
    // ring 2 (outer)
    { icon: "minio", label: "MinIO", ring: 2, angle: 0 },
    { icon: "docker", label: "Docker", ring: 2, angle: 51 },
    { icon: "powerbi", label: "Power BI", ring: 2, angle: 103 },
    { icon: "git", label: "Git", ring: 2, angle: 154 },
    { icon: "fastapi", label: "FastAPI", ring: 2, angle: 206 },
    { icon: "duckdb", label: "DuckDB", ring: 2, angle: 257 },
    { icon: "pandas", label: "Pandas", ring: 2, angle: 309 },
  ],
  marquee: [
    "PostgreSQL",
    "Airflow",
    "Trino",
    "Iceberg",
    "Spark",
    "MinIO",
    "OpenMetadata",
    "Power BI",
    "Python",
    "SQL",
    "DuckDB",
    "FastAPI",
    "Docker",
    "Pandas",
    "Git",
  ],
};

export const iconUrl: Record<string, string> = {
  python: "/images/icons/tech/python.svg",
  postgresql: "/images/icons/tech/postgresql.svg",
  airflow: "/images/icons/tech/airflow.svg",
  trino: "/images/icons/tech/trino.svg",
  spark: "/images/icons/tech/spark.svg",
  minio: "/images/icons/tech/minio.svg",
  docker: "/images/icons/tech/docker.svg",
  powerbi: "/images/bi.png",
  git: "/images/icons/tech/git.svg",
  fastapi: "/images/icons/tech/fastapi.svg",
  pandas: "/images/icons/tech/pandas.svg",
  duckdb: "/images/db.png",
};

export type Project = {
  id: string;
  title: string;
  shortDesc: string;
  desc: string;
  period: string;
  image: string;
  emoji: string;
  bg: string;
  role: string;
  /** Work done at LKPP: shown as featured, no public repo */
  internal?: boolean;
  repo?: { label: string; url: string }[];
  highlights: string[];
  badges: string[];
};

export const projects: Project[] = [
  {
    id: "data-availability-monitoring",
    title: "Data Availability Monitoring",
    shortDesc:
      "A web app that shows which datasets have reached the warehouse, for which years, and how far each unit is from its target.",
    desc: "LKPP keeps an inventory of the data every unit is expected to provide. This app tracks how much of it is actually available in the data warehouse, per year, per producer, and per source application. Teams manage the inventory in the app itself, import updates from Excel, and follow progress against yearly targets. I built the backend, the frontend, and the documentation.",
    period: "Oct 2026 – Dec 2026",
    image: "/images/covers/dam.svg",
    emoji: "",
    bg: "#E9ECF1",
    role: "Full Stack Developer",
    internal: true,
    highlights: [
      "FastAPI backend and Reflex frontend, both in Python, organized with Clean Architecture",
      "3,563 automated tests passing in the October 2026 test report, with 100% backend statement coverage",
      "Activity log chained with SHA-256 hashes, so tampering can be detected from the UI",
      "Refresh token rotation with reuse detection, and tokens that never reach the browser",
      "Role-based permissions, Excel import with preview, and configurable columns",
      "User guide, technical guide, and a database inventory generated from the schema",
    ],
    badges: ["Python", "FastAPI", "Reflex", "PostgreSQL", "Docker"],
  },
  {
    id: "openmetadata-lineage",
    title: "Warehouse Lineage in OpenMetadata",
    shortDesc:
      "Scripts that read the warehouse SQL and trace every datamart column back to its source.",
    desc: "It was hard to answer a simple question: where does this datamart column come from? Instead of drawing lineage by hand, I wrote three scripts that read the SQL files and Airflow DAGs in the repository, work out the table and column relationships, and send them to OpenMetadata. Nothing has to be installed in the running pipelines.",
    period: "Nov 2026 – Dec 2026",
    image: "/images/covers/lineage.svg",
    emoji: "",
    bg: "#E9ECF1",
    role: "Data Engineer",
    internal: true,
    highlights: [
      "1,117 SQL files parsed without failures",
      "1,518 table-level edges and about 15,700 column pairs mapped",
      "Covers source databases, APIs, object storage, and SFTP, not only warehouse tables",
      "Compared Marquez / OpenLineage first, then settled on OpenMetadata as the single place for lineage",
    ],
    badges: ["Python", "OpenMetadata", "Airflow", "SQL"],
  },
  {
    id: "data-quality-airflow",
    title: "Data Quality from Airflow",
    shortDesc:
      "Quality checks in OpenMetadata that Airflow can start as soon as a table finishes loading.",
    desc: "Loading a table successfully does not mean its data is right. I designed an integration where Airflow starts a table's quality checks in OpenMetadata through its API, waits for the outcome, and reads back the results. Checks sit on a side branch, so a failed test is reported without holding up the rest of the pipeline. It was piloted on one employee-data table before being prepared for the rest of that DAG.",
    period: "Dec 2026",
    image: "/images/covers/dq.svg",
    emoji: "",
    bg: "#E9ECF1",
    role: "Data Engineer",
    internal: true,
    highlights: [
      "718 test cases created through the REST API for 82 tables in the first DAG",
      "Checks for nulls, uniqueness, formats, column counts, and custom SQL rules",
      "Non-blocking by design: downstream loads continue when a test fails",
      "Dedicated service account limited to the permissions it needs",
      "A wider catalog of 7,301 proposed tests across 29 DAGs, prepared for review",
    ],
    badges: ["Airflow", "OpenMetadata", "Python", "REST API"],
  },
  {
    id: "warehouse-pipelines",
    title: "Warehouse Pipelines and Core Layer",
    shortDesc:
      "Airflow pipelines that carry procurement data from source files and APIs to ready-to-use datamarts.",
    desc: "The warehouse moves data through four layers: staging, raw, core, and datamart. I built pipelines for file-based data requests and new procurement APIs, modeled procurement plan transactions in the core layer, and exported datamarts to MinIO for downstream use.",
    period: "Aug 2026 – Nov 2026",
    image: "/images/covers/warehouse.svg",
    emoji: "",
    bg: "#E9ECF1",
    role: "Data Engineer",
    internal: true,
    highlights: [
      "Ingestion from SFTP, Excel, and procurement APIs into a typed PostgreSQL warehouse",
      "Core tables for procurement plans, with up to 3.7 million rows each",
      "Index lookups measured about 200x faster than a full scan, using EXPLAIN ANALYZE with a warm cache",
      "Rule for picking the valid version of duplicated tenders, checked against the public portal for all 110 cases",
    ],
    badges: ["Airflow", "PostgreSQL", "MinIO", "SQL", "Python"],
  },
  {
    id: "lakehouse-study",
    title: "Lakehouse or PostgreSQL?",
    shortDesc:
      "An Iceberg lakehouse setup, and a study of when a distributed stack is worth its cost.",
    desc: "I set up an Iceberg lakehouse with MinIO, Trino, and Spark, then asked whether the warehouse needs it yet. The study compares published ClickBench results across engines and turns them into a recommendation: at the current scale, most of the speed comes from columnar storage, which PostgreSQL can also use. Keep PostgreSQL as the core, use the lakehouse for open datamarts and archives, and scale out once clear limits are reached.",
    period: "Sep 2026 – Dec 2026",
    image: "/images/covers/lakehouse.svg",
    emoji: "",
    bg: "#E9ECF1",
    role: "Data Engineer",
    internal: true,
    highlights: [
      "Lakehouse environment with MinIO storage, Trino for queries, and Spark for batch jobs",
      "Datamart tables partitioned in Trino",
      "Engine comparison based on ClickBench: 100 GB, 43 queries, same machine size",
      "Four-stage roadmap with thresholds for when to move to a distributed stack",
    ],
    badges: ["Trino", "Iceberg", "Spark", "MinIO", "PostgreSQL"],
  },
  {
    id: "financial-prediction",
    title: "Financial Profitability Prediction",
    shortDesc:
      "IEEE-published ML system predicting securities firm profitability using XGBoost",
    desc: "A full end-to-end machine learning pipeline developed as a thesis project and published in an IEEE International Proceeding. The system ingests raw financial market data, applies rigorous preprocessing and feature engineering, then trains an XGBoost model tuned via hyperparameter optimization. Results are surfaced through an interactive React dashboard built for non-technical stakeholders.",
    period: "Oct 2025 – Dec 2025",
    image: "/images/ml.png",
    emoji: "📈",
    bg: "linear-gradient(135deg, #dde8f5, #e4f0e8)",
    role: "ML Engineer",
    repo: [
      { label: "Backend", url: "https://github.com/Al011003/skripsi_backend" },
      {
        label: "Frontend",
        url: "https://github.com/Al011003/skripsi_frontend",
      },
    ],
    highlights: [
      "End-to-end ML pipeline: ingestion → preprocessing → feature engineering → deployment",
      "XGBoost model with hyperparameter tuning & cross-validation",
      "Published in IEEE International Proceeding",
      "Interactive React dashboard for stakeholder reporting",
    ],
    badges: ["Python", "XGBoost", "React", "IEEE", "Pandas", "FastAPI"],
  },
  {
    id: "inventory-loan",
    title: "Inventory Loan System",
    shortDesc:
      "Backend system automating equipment loan tracking and operational workflows",
    desc: "Designed and built a backend system in Golang to fully automate equipment loan and tracking processes across an organization. Replaced manual spreadsheet workflows with a structured REST API and relational database schema, significantly reducing operational overhead and human error.",
    period: "Dec 2025 – Mar 2026",
    image: "/images/ab.png",
    emoji: "📦",
    bg: "linear-gradient(135deg, #f0e4f5, #f5e8dd)",
    role: "Backend Developer",
    repo: [{ label: "Repository", url: "https://github.com/Al011003/arshaka" }],
    highlights: [
      "Full backend architecture designed and implemented in Golang",
      "Replaced manual spreadsheet workflows with automated REST API",
      "Relational schema design with production-grade deployment",
      "Improved data reliability and reporting efficiency",
    ],
    badges: ["Golang", "MySQL", "REST API"],
  },
  {
    id: "tel-u-coin",
    title: "Tel-U Coin Blockchain Wallet",
    shortDesc:
      "Full-stack blockchain wallet with Ethereum smart contracts and mobile frontend",
    desc: "Built the backend infrastructure in Golang to manage transaction data flows and wallet state for a university-scale blockchain application. Deployed Ethereum-based smart contracts and integrated the backend with a React Native mobile frontend, delivering a complete end-to-end Web3 experience.",
    period: "Sep 2025 – Nov 2025",
    image: "/images/tc.png",
    emoji: "🪙",
    bg: "linear-gradient(135deg, #e4f0e8, #f5f0e4)",
    role: "Full Stack Developer",
    repo: [
      { label: "Repository", url: "https://github.com/Al011003/Telu-Coin" },
    ],
    highlights: [
      "Golang backend for wallet state management and transaction flows",
      "Smart contracts deployed on Ethereum",
      "React Native mobile frontend with real-time wallet sync",
      "End-to-end Web3 architecture",
    ],
    badges: ["Golang", "Ethereum", "React Native", "Blockchain", "Solidity"],
  },
  {
    id: "stridex",
    title: "Stridex – Shoe Shopping App",
    shortDesc:
      "Cross-platform Flutter e-commerce app for footwear with real-time Firebase backend",
    desc: "A cross-platform shoe shopping application built with Flutter and backed by Firebase — inspired by the experience of apps like Adidas and Nike. Stridex enables users to browse curated footwear collections, manage a cart, and complete purchases through a seamless mobile interface. Built with clean architecture principles, the app targets both Android and iOS from a single Dart codebase, with a Node.js + Express backend handling business logic and Firebase for real-time data sync.",
    period: "2025",
    image: "/images/std.png",
    emoji: "👟",
    bg: "linear-gradient(135deg, #e4eef5, #e8f0e4)",
    role: "Fullstack Developer",
    repo: [{ label: "Repository", url: "https://github.com/Al011003/stridex" }],
    highlights: [
      "Cross-platform Flutter app targeting Android & iOS",
      "Firebase Firestore for real-time product & order data sync",
      "Full e-commerce flow: browse, cart, checkout, and order tracking",
      "Node.js + Express REST API as backend service layer",
      "Clean architecture with modular Dart codebase",
    ],
    badges: ["Flutter", "Dart", "Firebase", "Node.js", "Express", "Android"],
  },
  {
    id: "clickncart",
    title: "ClickNCart – In-Store Virtual Cart",
    shortDesc:
      "Laravel-based in-store shopping assistant for bulky items — no physical cart needed",
    desc: "ClickNCart is a web-based in-store shopping assistant designed for retail environments like supermarkets and furniture stores. Instead of physically hauling heavy or bulky items — like TVs, refrigerators, or wardrobes — into a cart, shoppers can browse, add items virtually, and complete their purchase digitally. Store staff then handles fulfillment. Built on Laravel with MySQL, the app covers the full assisted-shopping flow with an admin panel for store inventory and order management.",
    period: "2025",
    image: "/images/cnc.png",
    emoji: "🛒",
    bg: "linear-gradient(135deg, #fde8e8, #f5eedd)",
    role: "Full Stack Developer",
    repo: [
      { label: "Repository", url: "https://github.com/Al011003/clickncart" },
    ],
    highlights: [
      "In-store virtual cart — shop bulky items without physically carrying them",
      "Designed for retail stores: supermarkets, electronics, furniture outlets",
      "Full assisted-shopping flow: browse → virtual cart → checkout → staff fulfillment",
      "Admin dashboard for store inventory and order management",
      "Laravel Eloquent ORM with MySQL database",
      "Tailwind CSS frontend with dynamic JS interactions",
    ],
    badges: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript"],
  },
  {
    id: "krukolab",
    title: "Krukolab – Lab Management System",
    shortDesc:
      "Laravel-based laboratory management platform with SCSS-driven UI",
    desc: "A web-based laboratory management system built with Laravel and a heavily customized SCSS frontend. Krukolab streamlines lab resource allocation, scheduling, and reporting for academic or institutional environments. The system includes user role management and a clean, responsive interface built from scratch with SCSS.",
    period: "2025",
    image: "/images/kr.png",
    emoji: "🔬",
    bg: "linear-gradient(135deg, #e8e4f0, #dde8f5)",
    role: "Full Stack Developer",
    repo: [
      { label: "Repository", url: "https://github.com/Al011003/krukolab" },
    ],
    highlights: [
      "Laboratory resource scheduling and allocation system",
      "Role-based access control for staff and administrators",
      "Custom SCSS design system built from scratch",
      "Laravel backend with Blade templating and MySQL",
    ],
    badges: ["Laravel", "PHP", "SCSS", "MySQL", "Blade"],
  },
  {
    id: "pizza-sales",
    title: "Pizza Sales Dashboard",
    shortDesc:
      "Interactive Excel dashboard analyzing pizza sales trends and revenue insights",
    desc: "An end-to-end data analysis project on a pizza restaurant's sales dataset. Covers data cleaning, transformation, and exploratory analysis using Python and SQL, with findings visualized in an interactive Excel dashboard. The report surfaces key business metrics including total revenue, order volume, top-selling pizzas, category breakdown, and monthly revenue trends — designed for non-technical stakeholders.",
    period: "May 2024 – Jun 2024",
    image: "/images/pizza.png",
    emoji: "🍕",
    bg: "linear-gradient(135deg, #fde8c8, #f5e4e4)",
    role: "Data Analyst",
    repo: [
      {
        label: "View Spreadsheet",
        url: "https://docs.google.com/spreadsheets/d/1jhszqjMcpi4x9PztFse1Q1hwy17ex-tE/edit?usp=sharing&ouid=107173122936173874242&rtpof=true&sd=true",
      },
    ],
    highlights: [
      "Interactive Excel dashboard with slicers for date, size, category, and pizza name",
      "KPI cards: Total Revenue (Rp 817K+), Total Orders (21.350), Avg Order Value",
      "Top 10 best-selling pizzas ranked by quantity",
      "Category breakdown (Chicken, Classic, Supreme, Veggie) via pie chart",
      "Monthly revenue trend analysis across the year",
    ],
    badges: ["Excel", "EDA", "Dashboard"],
  },
  {
    id: "semwas",
    title: "SEMWAS – Installment Monitor",
    shortDesc:
      "Branch-wide installment tracking and automated reporting system",
    desc: "Contributed to the backend and database layer of a branch-wide installment monitoring and reporting system. Focused on database optimization and data reliability improvements to ensure accurate, timely reporting across multiple branches. The system reduced manual reporting overhead significantly.",
    period: "Sep 2025 – Dec 2025",
    image: "/images/pnm.png",
    emoji: "💳",
    bg: "linear-gradient(135deg, #e8e4f0, #dde8f5)",
    role: "Junior Backend Developer",
    repo: [{ label: "Repository", url: "https://github.com/Al011003" }],
    highlights: [
      "Branch-wide installment tracking across multiple locations",
      "Database query optimization for reporting performance",
      "Data reliability improvements reducing manual intervention",
      "Automated report generation for branch managers",
    ],
    badges: ["Backend", "Database", "Reporting", "SQL"],
  },
];

export const education = {
  degree: "Bachelor's Degree in Information Technology",
  university: "Telkom University",
  campus: "Campus Jakarta",
  period: "2022 – 2026",
  gpa: "3.97",
  maxGpa: "4.00",
  distinction: "Graduated with Distinction (Summa Cumlaude)",
  publication: {
    title:
      "A Two-Stage Predictive Model for Securities Firms Profitability in Indonesia Based on Market Volatility Using Extreme Gradient Boosting (XGBoost)",
    venue: "IEEE International Proceeding (2025)",
    role: "First Author",
  },
  achievements: [
    { icon: "🏆", label: "Summa Cumlaude", sub: "Top of class distinction" },
    { icon: "📜", label: "IEEE Published", sub: "First author, 2025" },
    {
      icon: "🎓",
      label: "GPA 3.97 / 4.00",
      sub: "Consistent academic excellence",
    },
    {
      icon: "🥇",
      label: "Innovillage",
      sub: "Top 163 – Social Project Program",
    },
    {
      icon: "🎨",
      label: "Poster Design",
      sub: "2nd Place – University League",
    },
    { icon: "🌐", label: "English B2", sub: "EPrT Score: 517" },
  ],
};

export const experience = [
  {
    company: "LKPP – National Public Procurement Agency",
    image: "/images/logo-lkpp.png",
    logo: true,
    role: "Data Engineer",
    period: "2026 – Present",
    location: "Jakarta, Indonesia",
    type: "Current",
    color: "#ffffff",
    points: [
      "Build Airflow pipelines that bring data from APIs, databases, and files into a four-layer PostgreSQL warehouse, then export datamarts to MinIO.",
      "Mapped table and column lineage for the warehouse in OpenMetadata by parsing 1,117 SQL files.",
      "Designed data quality checks in OpenMetadata that Airflow can trigger after each load, starting with 718 test cases on 82 tables.",
      "Built and handed over a data availability monitoring app with FastAPI and Reflex.",
      "Set up an Iceberg lakehouse with Trino and Spark, and wrote the study comparing it with PostgreSQL.",
    ],
    badges: ["PostgreSQL", "Airflow", "Trino", "Iceberg", "OpenMetadata", "Python"],
  },
  {
    company: "PT. Permodalan Nasional Madani (Persero)",
    image: "/images/pnm-logo.jpg",
    logo: false,
    role: "Back-end Developer",
    period: "Jul 2025 – Dec 2025",
    location: "Jakarta, Indonesia",
    type: "Internship",
    color: "#e8f0ff",
    points: [
      "Built and optimized production backend services using Golang to support internal applications at scale.",
      "Designed and maintained RESTful APIs enabling reliable structured data communication across distributed systems.",
      "Managed data workflows and improved system reliability through structured backend architecture.",
      "Collaborated with senior engineers in Agile sprints to deliver features on time.",
    ],
    badges: ["Golang", "REST API", "Agile", "Backend"],
  },
];

export const achievements = [
  { icon: "🏆", title: "Top 163", desc: "Innovillage Social Project Program" },
  {
    icon: "🥈",
    title: "2nd Place",
    desc: "University League Poster Design Competition",
  },
  {
    icon: "📄",
    title: "IEEE Published",
    desc: "First Author – International Proceeding 2025",
  },
  {
    icon: "🎓",
    title: "Summa Cumlaude",
    desc: "Graduated with Distinction, GPA 3.97/4.00",
  },
];

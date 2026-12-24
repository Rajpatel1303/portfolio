export const siteProfile = {
  name: "Raj",
  fullName: "Raj Gogari",
  wordmark: "Raj",
  avatar: "/images/raj-editorial.jpg",
  role: "Creative Developer",
  availability: "Available for new projects",
  year: "2026",
  email: "rajgogari1303@gmail.com",
  location: "India · Remote worldwide",
  metaDescription:
    "Creative developer crafting web applications, AI products, directories, and mobile apps people actually use.",
  hero: {
    eyebrow: "PORTFOLIO / INDEX OF PRODUCTS BUILT",
    subEyebrow: "CREATIVE DEVELOPER —",
    headline: "I build products people actually use.",
    bio: "Full-stack product engineer turning raw ideas into fast, tactile web apps, AI tools, and mobile products with obsessive attention to craft.",
    metrics: [
      { value: "08", label: "Products built" },
      { value: "5,000+", label: "LandAP downloads · 4.8 ★" },
    ],
  },
  about: {
    label: "(About)",
    lead: "I'm Raj, a Creative Developer who lives in the gap between an idea and a product people can actually use.",
    italicParagraph:
      "Most products fail not because the technology is weak, but because the experience feels unfinished. I care equally about database queries, interface rhythm, and the micro-details that make software feel alive.",
    bodyParagraph:
      "From zero-to-one MVPs and high-traffic SEO directories to React Native apps on Google Play, I design, engineer, and ship complete products end to end.",
    pillars: [
      {
        code: "A",
        title: "Web applications & SaaS",
        description:
          "Fast, full-stack Next.js and TypeScript products built with clean architecture, real-time state, and resilient APIs.",
      },
      {
        code: "B",
        title: "Directories & AI platforms",
        description:
          "Searchable datasets, programmatic SEO directories, and practical AI workflows backed by structured evaluation.",
      },
      {
        code: "C",
        title: "Mobile apps in React Native",
        description:
          "Store-ready iOS and Android applications engineered with native gestures, smooth animations, and offline resilience.",
      },
    ],
  },
  process: [
    {
      num: "01",
      title: "Understand",
      description:
        "Map the core user problem, cut unnecessary scope, and define what a genuinely useful v1 looks like.",
    },
    {
      num: "02",
      title: "Shape",
      description:
        "Design the information architecture, bespoke visual language, and interactive flows directly in code and prototypes.",
    },
    {
      num: "03",
      title: "Build",
      description:
        "Engineer the frontend, backend, and deployment pipeline with fast load times, crisp motion, and measurable reliability.",
    },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Rajpatel1303", active: true },
    { label: "Startup Team", href: "https://versatilearm.com/team", active: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/raj-gogari", active: true },
    { label: "Instagram · soon", href: "#", active: false },
  ],
  resume: {
    subtitle: "Creative Developer · Full-Stack Web & React Native Engineer",
    educationLine: "BCA · SMIT Bhuj (2022 — 2025)",
    summary:
      "Full-Stack Engineer & Creative Developer building legal-tech infrastructure, AI recruitment platforms, hyperlocal commerce systems, and React Native mobile apps.",
    metrics: [
      { value: "08", label: "Shipped products", accent: false },
      { value: "5,000+", label: "LandAP downloads · 4.8 ★", accent: true },
      { value: "5.0 ★", label: "15 client reviews", accent: false },
      { value: "BCA '25", label: "SMIT Bhuj", accent: false },
    ],
    links: [
      {
        label: "Portfolio",
        display: "portfolio.rajgogari.workers.dev",
        href: "https://portfolio.rajgogari.workers.dev/",
      },
      {
        label: "Startup Team",
        display: "versatilearm.com/team",
        href: "https://versatilearm.com/team",
      },
      {
        label: "GitHub",
        display: "github.com/Rajpatel1303",
        href: "https://github.com/Rajpatel1303",
      },
      {
        label: "LinkedIn",
        display: "linkedin.com/in/raj-gogari",
        href: "https://www.linkedin.com/in/raj-gogari",
      },
      {
        label: "Email",
        display: "rajgogari1303@gmail.com",
        href: "mailto:rajgogari1303@gmail.com",
      },
    ],
    experience: [
      {
        period: "Jan 2025 — Oct 2026",
        role: "Full-Stack Engineer (Technical Core)",
        subtitle: "Product & Engineering · Legal Process Automation & Live Databases",
        company: "Versatile Arm Group · OwnMyLand",
        highlights: [
          "Specializing in reliable legal process automation portals, AES-256 document encryption vaults, and live PostgreSQL/PostGIS databases.",
          "Engineered core portals for OwnMyLand (fractional land co-ownership) and the Versatile Arm Group infrastructure ecosystem.",
          "Built high-throughput admin, audit, and verification workflows across Next.js, TypeScript, and Node/NestJS services.",
        ],
      },
      {
        period: "2024 — Present",
        role: "Full-Stack & Product Engineer",
        subtitle: "AI Recruitment, Hyperlocal Commerce & Mobile Applications",
        company: "SwipeHired · Talent LocalIQ · Independent Studio",
        highlights: [
          "Owned Next.js 15 Admin Console (moderation, payment ledger, DPDP PII masking, and reports) in the SwipeHired microservices monorepo.",
          "Built Talent LocalIQ (hyperlocal agri-commerce, Bolo Mitra Voice AI crop doctor, 15km PostGIS live stock, 4-digit handover OTPs).",
          "Shipped LandAP (5,000+ Google Play downloads, 4.8★) and Hirly AI end to end.",
        ],
      },
    ],
    phpProjects: [
      {
        slug: "exim-platform",
        title: "EXIM Document & Compliance Automation Platform",
        tag: "Laravel 11/12 · PHP 8.3+",
        summary:
          "B2B import/export platform managing each shipment from a single master record to auto-generate Commercial Invoices, Packing Lists, Certificates of Origin, Bill of Lading drafts, and Letter of Credit checklists without re-entering data.",
        highlights:
          "Master shipment workflow · JSONB compliance rules · Async PDF & signed R2 downloads",
        stack:
          "PHP 8.3+ · Laravel 11/12 · PostgreSQL · Redis · Laravel Horizon · Inertia.js · React (TS) · Cloudflare R2 · Pest PHP",
      },
      {
        slug: "property-portal",
        title: "Property Listing & Management Portal",
        tag: "PHP · MySQL · BCA Project",
        summary:
          "College capstone web application built with core PHP and MySQL for listing, searching, and managing residential and commercial properties with role-based admin controls.",
        highlights:
          "Relational MySQL schema · AJAX search & filters · Responsive property & inquiry management",
        stack:
          "PHP · MySQL · HTML5 · CSS3 · JavaScript · jQuery · AJAX · REST APIs",
      },
    ],
    skillGroups: [
      {
        title: "Frontend & UI/UX",
        items:
          "Next.js 15, React, TypeScript, HTML5, CSS3, JavaScript, jQuery, AJAX, Tailwind CSS, React Native, Flutter",
      },
      {
        title: "Backend & Databases",
        items:
          "PHP (8.3+), Laravel (11/12), Python, FastAPI, NestJS, Node.js, MySQL, PostgreSQL (pgvector/PostGIS), MS SQL Server, MongoDB, Redis, SQLite",
      },
      {
        title: "APIs, Queues & Infrastructure",
        items:
          "RESTful APIs, JSON, Laravel Horizon, BullMQ, Docker, Nginx, Cloudflare Workers/R2, MinIO (S3), Git / GitHub",
      },
      {
        title: "Engineering & AI Practices",
        items:
          "Query & index optimization, stored procedures/views, Pest PHP, AI-assisted coding, refactoring, test generation & security validation",
      },
    ],
    education: {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "SMIT Bhuj",
      period: "2022 — 2025",
      details: "Full-Stack Systems · Database Architecture · Software Engineering",
    },
    skills: [
      "Next.js 15",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PHP",
      "Laravel",
      "NestJS",
      "MySQL",
      "PostgreSQL + pgvector",
      "MongoDB",
      "Redis",
      "SQLite",
      "PostGIS",
      "React Native",
      "Motion / GSAP / Lenis",
      "Cloudflare Workers",
    ],
  },
};

export type ProjectLayoutVariant =
  | "flagship"
  | "split-browser"
  | "perspective-grid"
  | "dossier"
  | "tilted-marquee"
  | "category-pills"
  | "editorial-centered"
  | "mobile-fan";

export interface ProjectTheme {
  bg: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  border: string;
  surface: string;
}

export interface ProjectMedia {
  icon?: string;
  desktop?: string;
  mobile?: string;
  screens?: string[];
}

export interface ProjectItem {
  num: string;
  slug: string;
  title: string;
  shortTag: string;
  category: string;
  year: string;
  tagline: string;
  summary: string;
  liveUrl: string;
  liveLabel: string;
  layout: ProjectLayoutVariant;
  theme: ProjectTheme;
  media?: ProjectMedia;
  highlights: string[];
  pills?: string[];
  moodPills?: { label: string; color: string }[];
  tickerItems?: string[];
  dossierRows?: { num: string; title: string; detail: string }[];
  flagshipStats?: {
    eyebrowLeft: string;
    eyebrowRight: string;
    leadPrefix: string;
    metricValue: string;
    leadSuffix: string;
    subline: string;
    milestones: { label: string; value: string }[];
    screens: { title: string; subtitle: string; badge: string; image?: string }[];
  };
  caseStudy: {
    problem: string;
    approach: string;
    outcome: string;
    architecture?: {
      apiLayer: string;
      dataLayer: string;
      infraLayer: string;
    };
    stack: string[];
    metrics: { label: string; value: string }[];
  };
}

export const projects: ProjectItem[] = [
  {
    num: "01",
    slug: "landap",
    title: "LandAP",
    shortTag: "Mobile App · React Native",
    category: "Google Play · React Native",
    year: "2026",
    tagline: "AP Land Records",
    summary:
      "A mobile-first app for accessing Andhra Pradesh land records and related land information — built with React Native and live on Google Play.",
    liveUrl: "https://play.google.com/store/apps/details?id=com.landap.records",
    liveLabel: "Google Play",
    layout: "flagship",
    theme: {
      bg: "#06231B",
      text: "#ECFDF5",
      muted: "#8FB8A6",
      accent: "#6BF0B0",
      accentText: "#06231B",
      border: "rgba(107, 240, 176, 0.2)",
      surface: "rgba(107, 240, 176, 0.08)",
    },
    media: {
      icon: "/projects/landap/icon.webp",
      screens: [
        "/projects/landap/shot-1.webp",
        "/projects/landap/shot-2.webp",
        "/projects/landap/shot-3.webp",
        "/projects/landap/shot-4.webp",
        "/projects/landap/shot-5.webp",
        "/projects/landap/shot-6.webp",
        "/projects/landap/shot-7.webp",
        "/projects/landap/shot-8.webp",
      ],
    },
    highlights: [
      "ROR 1-B records",
      "Village Adangal",
      "Encumbrance Certificates (EC)",
      "Section 22-A prohibited land check",
    ],
    flagshipStats: {
      eyebrowLeft: "Flagship / Verified achievement",
      eyebrowRight: "Google Play · React Native",
      leadPrefix: "LandAP reached",
      metricValue: "5,000+",
      leadSuffix: "downloads on Google Play.",
      subline: "4.8 ★ across 108 reviews · launched with 2,000 in 10 days.",
      milestones: [
        { label: "Day 1 · Launch", value: "v1.0 Shipped" },
        { label: "Day 10", value: "2,000 downloads" },
        { label: "Live now", value: "5,000+ downloads (4.8 ★)" },
      ],
      screens: [
        { title: "Home Dashboard", subtitle: "Quick record lookup", badge: "Screen 01", image: "/projects/landap/shot-1.webp" },
        { title: "ROR 1-B Lookup", subtitle: "District & Mandal filter", badge: "Screen 02", image: "/projects/landap/shot-2.webp" },
        { title: "Village Adangal", subtitle: "Survey number records", badge: "Screen 03", image: "/projects/landap/shot-3.webp" },
        { title: "EC Verification", subtitle: "Encumbrance check", badge: "Screen 04", image: "/projects/landap/shot-4.webp" },
        { title: "Section 22-A", subtitle: "Prohibited land status", badge: "Screen 05", image: "/projects/landap/shot-5.webp" },
        { title: "Saved Records", subtitle: "Offline access", badge: "Screen 06", image: "/projects/landap/shot-6.webp" },
        { title: "PDF Export", subtitle: "Shareable reports", badge: "Screen 07", image: "/projects/landap/shot-7.webp" },
        { title: "Multi-Language", subtitle: "English & Telugu UI", badge: "Screen 08", image: "/projects/landap/shot-8.webp" },
      ],
    },
    caseStudy: {
      problem:
        "Citizens and property buyers struggled with slow, desktop-only government portals when checking ROR 1-B, Adangal, and Section 22-A records on mobile.",
      approach:
        "Built a clean React Native app with guided district/mandal/village lookups, saved history, and readable PDF exports.",
      outcome:
        "Crossed 2,000 installs within 10 days of launch and grew to 5,000+ downloads with a 4.8-star Play Store rating.",
      stack: ["React Native", "TypeScript", "Expo", "REST APIs", "Play Store"],
      metrics: [
        { label: "Downloads", value: "5,000+" },
        { label: "Play Store Rating", value: "4.8 ★" },
        { label: "10-Day Launch", value: "2,000+" },
      ],
    },
  },
  {
    num: "02",
    slug: "hirly-ai",
    title: "Hirly AI",
    shortTag: "AI SaaS / Recruitment",
    category: "AI SaaS / Recruitment Platform",
    year: "2026",
    tagline: "AI-powered candidate matching and voice copilot.",
    summary:
      "An end-to-end hiring platform that parses resumes, ranks candidate fit transparently, and automates initial screening workflows.",
    liveUrl: "https://hirly.online/",
    liveLabel: "Live site",
    layout: "split-browser",
    theme: {
      bg: "#F1F0FF",
      text: "#17153B",
      muted: "#54517A",
      accent: "#5B4BFF",
      accentText: "#FFFFFF",
      border: "rgba(23, 21, 59, 0.14)",
      surface: "#FFFFFF",
    },
    media: {
      desktop: "/projects/hirly/desktop.webp",
      mobile: "/projects/hirly/mobile.webp",
    },
    highlights: [
      "Deterministic rubric-based candidate scoring",
      "Voice AI copilot for first-round screening",
      "Structured PDF/DOCX resume parsing",
      "Collaborative hiring pipeline workspace",
    ],
    pills: ["AI candidate matching", "Voice AI copilot", "Resume parsing"],
    caseStudy: {
      problem:
        "Recruiters spend hours manually skimming mismatched resumes before speaking to qualified candidates.",
      approach:
        "Engineered a Next.js SaaS dashboard combining automated resume parsing, transparent scoring rubrics, and a voice screening copilot.",
      outcome:
        "Delivered a fast, unified recruitment workspace deployed at hirly.online.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Voice AI"],
      metrics: [
        { label: "Screening speed", value: "3x faster" },
        { label: "Pipeline stages", value: "End-to-End" },
        { label: "Live deployment", value: "hirly.online" },
      ],
    },
  },
  {
    num: "03",
    slug: "ownmyland",
    title: "OwnMyLand",
    shortTag: "Managed Land Platform",
    category: "Real Estate & Co-Ownership Platform",
    year: "2026",
    tagline: "Own premium land together.",
    summary:
      "Managed fractional land ownership marketplace across India featuring verified legal title audits, unit converters, and transparent exit workflows.",
    liveUrl: "https://ownmyland.co/",
    liveLabel: "Live site",
    layout: "perspective-grid",
    theme: {
      bg: "#F2EBDD",
      text: "#2A2016",
      muted: "#6B5A48",
      accent: "#0D9488",
      accentText: "#FFFFFF",
      border: "rgba(42, 32, 22, 0.16)",
      surface: "#FAF6EE",
    },
    media: {
      icon: "/projects/ownmyland/logo.png",
      desktop: "/projects/ownmyland/desktop.png",
    },
    highlights: [
      "Fractional co-ownership starting ₹3 Lakhs",
      "2-phase seller verification & title audit",
      "Multi-unit land calculator (Sq. Yard, Acre, Cent)",
    ],
    pills: ["Co-ownership", "Verified chain", "8-10% yield"],
    caseStudy: {
      problem:
        "High-growth land investments require large upfront capital and complex legal diligence that locks out individual investors.",
      approach:
        "Built OwnMyLand with curated asset classes, a transparent 2-phase verification chain, and city/unit discovery tools.",
      outcome:
        "Launched live at ownmyland.co supporting land, private housing, and commercial co-ownership.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Verification APIs"],
      metrics: [
        { label: "Entry starts", value: "₹3 Lakhs" },
        { label: "Target yield", value: "8–10%" },
        { label: "Repeat investors", value: "70%" },
      ],
    },
  },
  {
    num: "04",
    slug: "versatile-arm",
    title: "Versatile Arm",
    shortTag: "Land Infrastructure · 3D",
    category: "India's Land Infrastructure Holding Company",
    year: "2026",
    tagline: "Building the infrastructure for a more equitable world.",
    summary:
      "Institutional land infrastructure portal featuring an interactive WebGL VLands 3D City Model for Hyderabad, M1–M9 mutation pipelines, and investor relations.",
    liveUrl: "https://versatilearm.com/",
    liveLabel: "Live site",
    layout: "dossier",
    theme: {
      bg: "#071510",
      text: "#ECF5F0",
      muted: "#94B3A4",
      accent: "#34D399",
      accentText: "#071510",
      border: "rgba(236, 245, 240, 0.14)",
      surface: "#0D211A",
    },
    media: {
      icon: "/projects/versatilearm/logo.png",
      desktop: "/projects/versatilearm/desktop.png",
    },
    highlights: [
      "Interactive WebGL VLands 3D City Model",
      "Aadhaar + Blockchain dual validation architecture",
      "UDS Legal Framework M1–M9 mutation pipeline",
    ],
    dossierRows: [
      { num: "01", title: "VLands 3D City Model", detail: "Hitech City WebGL" },
      { num: "02", title: "Registration Bill 2025", detail: "Native architecture" },
      { num: "03", title: "Dual Validation", detail: "Aadhaar + Ledger" },
      { num: "04", title: "UDS Legal Framework", detail: "M1–M9 mutation" },
      { num: "05", title: "AES-256 Vault", detail: "Encrypted deeds" },
      { num: "06", title: "Investor Portal", detail: "Pitch decks & updates" },
    ],
    caseStudy: {
      problem:
        "India's land market lacks digital liquidity, real-time parcel visualization, and standardized mutation workflows.",
      approach:
        "Engineered an editorial institutional platform paired with a real-time WebGL 3D city grid inspector for live parcel status.",
      outcome:
        "Live at versatilearm.com powering investor relations and the VLands + OwnMyLand ecosystem.",
      stack: ["React", "Three.js / WebGL", "TypeScript", "Tailwind CSS", "AES-256"],
      metrics: [
        { label: "Addressable market", value: "$1T" },
        { label: "VLands target", value: "5 Clicks" },
        { label: "R1 Pipeline", value: "25 days" },
      ],
    },
  },
  {
    num: "05",
    slug: "swipehired",
    title: "SwipeHired",
    shortTag: "AI Hiring Platform · Mobile & Web",
    category: "AI Recruitment & Swipe-to-Apply Platform",
    year: "2026",
    tagline: "Your next opportunity is just a swipe away.",
    summary:
      "Full-stack AI recruitment ecosystem combining a Flutter swipe-to-apply mobile app, Next.js 15 HR & Admin portals, NestJS API, and PostgreSQL pgvector semantic matching.",
    liveUrl: "https://swipehired.in/",
    liveLabel: "Live site",
    layout: "tilted-marquee",
    theme: {
      bg: "#0F172A",
      text: "#FFFFFF",
      muted: "#A6B4D0",
      accent: "#F05232",
      accentText: "#FFFFFF",
      border: "rgba(255, 255, 255, 0.16)",
      surface: "#17223B",
    },
    media: {
      desktop: "/projects/swipehired/desktop.png",
    },
    highlights: [
      "Hybrid pgvector 1536-dim AI semantic matching (<25ms)",
      "Python FastAPI PDF & Tesseract OCR resume parser",
      "Next.js 15 Admin Console & Recruiter Kanban portals",
      "JWT rotation, Admin TOTP 2FA & DPDP PII masking",
    ],
    tickerItems: [
      "Flutter swipe-to-apply app",
      "pgvector 1536-dim AI matching",
      "FastAPI OCR resume parser",
      "Next.js 15 HR & Admin portals",
      "NestJS + Drizzle ORM",
    ],
    caseStudy: {
      problem:
        "Job seekers face endless application forms while recruiters drown in unranked resumes without fast skill-to-role matching.",
      approach:
        "Engineered a monorepo platform with a NestJS + Drizzle ORM backend, PostgreSQL 16 pgvector HNSW embeddings, BullMQ async workers, FastAPI OCR parsing, and Next.js 15 Admin & HR portals.",
      outcome:
        "Launched live at swipehired.in with sub-25ms hybrid vector matching and full Docker + Nginx production deployment.",
      stack: [
        "Next.js 15",
        "NestJS",
        "Flutter",
        "FastAPI",
        "PostgreSQL + pgvector",
        "Redis / BullMQ",
      ],
      metrics: [
        { label: "Vector matching", value: "<25ms" },
        { label: "Embedding dims", value: "1536" },
        { label: "Live platform", value: "swipehired.in" },
      ],
    },
  },
  {
    num: "06",
    slug: "localiq",
    title: "LocalIQ",
    shortTag: "Agri-Commerce · Voice AI",
    category: "Hyperlocal Agriculture Intelligence & Direct Commerce",
    year: "2026",
    tagline: "Smart farming & hyperlocal agri-input commerce.",
    summary:
      "Hyperlocal agri-commerce and advisory ecosystem featuring Bolo Mitra Voice AI Crop Doctor, 15km PostGIS live store inventory, 4-digit handover OTPs, and multilingual EN / हिं / ગુજ support.",
    liveUrl: "https://localiq.telentai79.workers.dev/",
    liveLabel: "Live site",
    layout: "category-pills",
    theme: {
      bg: "#071A14",
      text: "#ECFDF5",
      muted: "#8FB8A6",
      accent: "#10B981",
      accentText: "#052E16",
      border: "rgba(16, 185, 129, 0.22)",
      surface: "#0C261D",
    },
    media: {
      desktop: "/projects/localiq/desktop.png",
    },
    highlights: [
      "Bolo Mitra Voice AI Crop Doctor (0.8s diagnosis)",
      "PostGIS geospatial store lookup within 15km",
      "Fraud-proof 4-digit handover OTP & Digital Khata",
      "Vernacular UI in Gujarati, Hindi, and English",
    ],
    pills: [
      "Bolo Mitra Voice AI",
      "15km Live Stock",
      "4-Digit Handover OTP",
      "Digital Khata Ledger",
      "PostGIS Geospatial",
      "EN / हिं / ગુજ",
    ],
    caseStudy: {
      problem:
        "Farmers face unpredictable agro-input pricing, language barriers, and difficulty finding verified nearby stock during peak crop cycles.",
      approach:
        "Built a Next.js + PostGIS platform on Cloudflare Workers pairing a multilingual voice crop doctor with live 15km retailer inventory, PIN auth, and OTP-verified order handovers.",
      outcome:
        "Deployed live at localiq.telentai79.workers.dev with DPDP Act 2023 compliance and instant farmer-to-retailer workflows.",
      stack: [
        "Next.js",
        "TypeScript",
        "PostGIS",
        "Tailwind CSS",
        "Voice AI",
        "Cloudflare Workers",
      ],
      metrics: [
        { label: "Store radius", value: "15 km" },
        { label: "AI diagnosis", value: "0.8 sec" },
        { label: "Languages", value: "3 (EN/HI/GU)" },
      ],
    },
  },
  {
    num: "07",
    slug: "exim-platform",
    title: "EXIMFlow",
    shortTag: "Laravel 11/12 · PHP 8.3+",
    category: "EXIM Document & Compliance Automation Platform",
    year: "2026",
    tagline: "One master shipment record. Five trade documents automated.",
    summary:
      "A B2B web platform built with PHP/Laravel that lets import/export businesses manage a shipment from one master record and automatically generate Commercial Invoices, Packing Lists, Certificates of Origin, Bill of Lading drafts, and Letter of Credit checklists without re-entering data.",
    liveUrl: "",
    liveLabel: "Laravel App",
    layout: "split-browser",
    theme: {
      bg: "#0B192C",
      text: "#F8FAFC",
      muted: "#94A3B8",
      accent: "#38BDF8",
      accentText: "#0B192C",
      border: "rgba(56, 189, 248, 0.2)",
      surface: "#122640",
    },
    media: {
      desktop: "/projects/exim-platform/desktop.jpg",
    },
    highlights: [
      "Single master shipment record (zero duplicate entry)",
      "Auto-generated Invoices, Packing Lists, COO, BL & LC",
      "PostgreSQL JSONB compliance rules & strict FKs",
      "Redis + Laravel Horizon async PDF & R2 signed URLs",
    ],
    pills: ["Laravel 11/12", "PostgreSQL JSONB", "Laravel Horizon", "Inertia + React"],
    caseStudy: {
      problem:
        "Import/export teams re-enter the same container, HS code, and consignee data across 5+ trade documents, leading to costly customs holds and Letter of Credit discrepancies.",
      approach:
        "Engineered a Laravel 11/12 (PHP 8.3+) + Inertia.js/React TypeScript platform backed by PostgreSQL JSONB rule definitions, Redis + Laravel Horizon queues for Browsershot/DomPDF generation, Cloudflare R2 signed URLs, and Pest PHP tests.",
      outcome:
        "Eliminates manual re-entry across Commercial Invoices, Packing Lists, Certificates of Origin, Bill of Lading drafts, and LC checklists from a single verified record.",
      stack: [
        "PHP 8.3+",
        "Laravel 11/12",
        "PostgreSQL",
        "Redis",
        "Laravel Horizon",
        "Inertia.js + React",
        "Cloudflare R2",
        "Pest PHP",
      ],
      metrics: [
        { label: "Documents automated", value: "5 types" },
        { label: "Queue failures", value: "0" },
        { label: "Data re-entry", value: "Eliminated" },
      ],
      architecture: {
        apiLayer:
          "Laravel 12 FormRequests, policy-guarded REST endpoints, and Inertia.js typed props for zero-drift validation.",
        dataLayer:
          "PostgreSQL 16 with strict foreign keys across shipments/line-items and GIN-indexed JSONB compliance rules.",
        infraLayer:
          "Redis + Laravel Horizon async PDF workers (Browsershot/DomPDF), signed Cloudflare R2 URLs, and Pest PHP suites.",
      },
    },
  },
  {
    num: "08",
    slug: "property-portal",
    title: "PropEstate",
    shortTag: "PHP · MySQL · Capstone",
    category: "Property Listing & Management Portal",
    year: "2025",
    tagline: "Search, filter, and manage residential & commercial properties.",
    summary:
      "Full-stack real estate web application built during BCA at SMIT Bhuj using core PHP and MySQL—featuring location/budget AJAX search, verified property listings, and an admin inquiry management dashboard.",
    liveUrl: "",
    liveLabel: "PHP / MySQL",
    layout: "perspective-grid",
    theme: {
      bg: "#F7F3EB",
      text: "#1C1917",
      muted: "#57534E",
      accent: "#EA580C",
      accentText: "#FFFFFF",
      border: "rgba(28, 25, 23, 0.14)",
      surface: "#FFFFFF",
    },
    media: {
      desktop: "/projects/property-portal/desktop.jpg",
    },
    highlights: [
      "Relational MySQL schema with indexed queries",
      "Dynamic AJAX location, type & budget filtering",
      "Role-based admin CRUD & buyer inquiry queue",
      "Responsive HTML5, CSS3, JavaScript & jQuery UI",
    ],
    pills: ["PHP + MySQL", "jQuery + AJAX", "Admin Inquiry Queue"],
    caseStudy: {
      problem:
        "Local property listings in Bhuj and Mundra relied on scattered brochures and unsearchable spreadsheets with no live availability tracking.",
      approach:
        "Built a core PHP and MySQL web portal featuring normalized property/inquiry tables, instant jQuery + AJAX filter queries, and a responsive admin dashboard.",
      outcome:
        "Delivered a fast, end-to-end BCA capstone demonstrating relational SQL modeling, server-side validation, and clean front-end usability.",
      stack: [
        "PHP",
        "MySQL",
        "HTML5",
        "CSS3",
        "JavaScript",
        "jQuery",
        "AJAX",
        "REST APIs",
      ],
      metrics: [
        { label: "Database", value: "MySQL" },
        { label: "Search mode", value: "AJAX" },
        { label: "Academic", value: "BCA Capstone" },
      ],
      architecture: {
        apiLayer:
          "Core PHP endpoints with prepared PDO statements, server-side input sanitization, and JSON AJAX responses.",
        dataLayer:
          "Normalized MySQL InnoDB schema (users, properties, inquiries) with composite (city, type, status, price) indexes.",
        infraLayer:
          "Session-based RBAC admin moderation queue, image upload validation, and responsive HTML5/CSS3/jQuery UI.",
      },
    },
  },
];

export interface CapabilityItem {
  num: string;
  title: string;
  description: string;
  projectSlugs: string[];
}

export const capabilities: CapabilityItem[] = [
  {
    num: "01",
    title: "Directories & search",
    description:
      "Programmatic SEO architectures, faceted filtering, and fast full-text datasets engineered for discovery.",
    projectSlugs: ["ownmyland", "versatile-arm", "localiq", "property-portal"],
  },
  {
    num: "02",
    title: "Maps & location",
    description:
      "Geospatial queries, interactive 3D/vector maps, and city-by-city routing built for real-world navigation.",
    projectSlugs: ["landap", "ownmyland", "versatile-arm", "localiq", "property-portal"],
  },
  {
    num: "03",
    title: "AI-powered products",
    description:
      "Practical AI interfaces—from pgvector semantic matching and OCR resume parsers to voice copilots.",
    projectSlugs: ["hirly-ai", "swipehired", "localiq"],
  },
  {
    num: "04",
    title: "SaaS dashboards",
    description:
      "Clean, responsive workspaces with real-time pipelines, role permissions, and zero-clutter data tables.",
    projectSlugs: ["hirly-ai", "ownmyland", "versatile-arm", "swipehired", "localiq", "exim-platform"],
  },
  {
    num: "05",
    title: "Mobile apps",
    description:
      "React Native and Flutter apps built mobile-first from the first screen.",
    projectSlugs: ["landap", "swipehired"],
  },
];

export const toolkitItems = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "PHP",
  "Laravel",
  "NestJS",
  "FastAPI",
  "MySQL",
  "PostgreSQL + pgvector",
  "MongoDB",
  "Redis",
  "SQLite",
  "Flutter",
  "React Native",
  "Three.js / WebGL",
  "Cloudflare Workers",
];

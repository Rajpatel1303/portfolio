export interface ArchitectureBlueprint {
  id: string;
  num: string;
  title: string;
  project: string;
  slug: string;
  stack: string;
  summary: string;
  highlights: { label: string; value: string }[];
  flow: { step: string; layer: string; detail: string }[];
  schemaSql: string;
  apiJson: string;
}

export const architectureBlueprints: ArchitectureBlueprint[] = [
  {
    id: "exim-pipeline",
    num: "01",
    title: "Async Trade Document & Queue Engine",
    project: "EXIMFlow",
    slug: "exim-platform",
    stack: "PHP 8.3 · Laravel 12 · PostgreSQL · Redis Horizon · R2",
    summary:
      "Single-source-of-truth shipment ledger that compiles 5 compliance documents via Redis queues without blocking HTTP requests.",
    highlights: [
      { label: "Queue Latency", value: "< 1.4s / doc" },
      { label: "Schema", value: "PostgreSQL JSONB" },
      { label: "Storage", value: "Signed R2 URLs" },
    ],
    flow: [
      {
        step: "01",
        layer: "HTTP / FormRequest",
        detail: "Validates HS codes, Incoterms, weights, and LC clauses against JSONB rule sets.",
      },
      {
        step: "02",
        layer: "Database Transaction",
        detail: "Persists master shipment + line items atomically with strict foreign-key constraints.",
      },
      {
        step: "03",
        layer: "Redis + Laravel Horizon",
        detail: "Dispatches GenerateTradeDocsJob across dedicated PDF worker queues with retries.",
      },
      {
        step: "04",
        layer: "Cloudflare R2 + Audit Log",
        detail: "Stores immutable PDFs, issues 15-min signed download URLs, and logs actor timestamps.",
      },
    ],
    schemaSql: `CREATE TABLE shipments (
  id BIGSERIAL PRIMARY KEY,
  reference_no VARCHAR(32) UNIQUE NOT NULL,
  incoterm VARCHAR(8) NOT NULL,
  pol_code CHAR(5) NOT NULL,
  pod_code CHAR(5) NOT NULL,
  compliance_rules JSONB NOT NULL DEFAULT '{}'::jsonb,
  status VARCHAR(24) NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_shipments_status_pol
  ON shipments (status, pol_code);
CREATE INDEX idx_shipments_rules_gin
  ON shipments USING GIN (compliance_rules);`,
    apiJson: `// POST /api/v1/shipments/SHP-2026-084/documents/compile
{
  "job_id": "hrz_9f41c82a",
  "status": "queued",
  "documents": [
    { "type": "commercial_invoice", "state": "dispatched" },
    { "type": "packing_list", "state": "dispatched" },
    { "type": "certificate_of_origin", "state": "dispatched" },
    { "type": "bill_of_lading_draft", "state": "dispatched" },
    { "type": "lc_checklist", "state": "dispatched" }
  ],
  "signed_bundle_ttl_seconds": 900
}`,
  },
  {
    id: "mysql-search",
    num: "02",
    title: "Multi-Filter Search & Lead Routing",
    project: "PropEstate",
    slug: "property-portal",
    stack: "PHP · Laravel · MySQL 8 · Blade / AJAX · RBAC",
    summary:
      "Normalized relational property catalog with composite B-Tree indexes for sub-30ms multi-criteria filtering and role-gated inquiry queues.",
    highlights: [
      { label: "Query Time", value: "< 28ms p95" },
      { label: "Indexes", value: "Composite B-Tree" },
      { label: "Auth", value: "Role + Policy RBAC" },
    ],
    flow: [
      {
        step: "01",
        layer: "Query Builder Scope",
        detail: "Sanitizes city, BHK, price range, and listing type into parameterized prepared statements.",
      },
      {
        step: "02",
        layer: "MySQL Composite Index",
        detail: "Eliminates full-table scans on (city_id, listing_type, status, price) lookups.",
      },
      {
        step: "03",
        layer: "AJAX Inquiry Endpoint",
        detail: "Validates lead payload, deduplicates repeat inquiries, and assigns agent ownership.",
      },
      {
        step: "04",
        layer: "Admin Moderation Queue",
        detail: "Policy-guarded approval workflow tracks lead status transitions and SLA response time.",
      },
    ],
    schemaSql: `CREATE TABLE properties (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  agent_id BIGINT UNSIGNED NOT NULL,
  city VARCHAR(64) NOT NULL,
  listing_type ENUM('sale', 'rent', 'commercial') NOT NULL,
  price DECIMAL(14, 2) NOT NULL,
  status ENUM('pending', 'active', 'archived') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_prop_agent FOREIGN KEY (agent_id) REFERENCES users(id),
  INDEX idx_prop_filter (city, listing_type, status, price)
) ENGINE=InnoDB;`,
    apiJson: `// GET /api/v1/properties?city=Mundra&type=commercial&max_price=8500000
{
  "meta": { "total": 18, "query_ms": 14.2, "index_used": "idx_prop_filter" },
  "data": [
    {
      "id": 402,
      "title": "Port-Adjacent Logistics Yard & Office",
      "city": "Mundra, Gujarat",
      "price": 7800000,
      "status": "active"
    }
  ]
}`,
  },
  {
    id: "vector-edge",
    num: "03",
    title: "Semantic Vector Matching & Edge APIs",
    project: "Hirly AI & LocalIQ",
    slug: "hirly-ai",
    stack: "FastAPI · Python · PostgreSQL + pgvector · Cloudflare Workers",
    summary:
      "Hybrid SQL + pgvector cosine similarity scoring for candidate matching, paired with low-latency edge API routes and transactional webhooks.",
    highlights: [
      { label: "Vector Index", value: "HNSW / pgvector" },
      { label: "API Runtime", value: "FastAPI + Workers" },
      { label: "Cold Start", value: "< 40ms Edge" },
    ],
    flow: [
      {
        step: "01",
        layer: "Structured Extraction",
        detail: "FastAPI worker parses PDF/DOCX resumes into normalized skill, tenure, and role JSON.",
      },
      {
        step: "02",
        layer: "Embedding & pgvector",
        detail: "Generates dense embeddings and ranks candidates via SQL + cosine distance (<=>).",
      },
      {
        step: "03",
        layer: "Edge API Gateway",
        detail: "Cloudflare Workers handles validation, rate guards, and transactional Resend dispatch.",
      },
      {
        step: "04",
        layer: "Deterministic Audit",
        detail: "Returns explainable match scores alongside raw skill overlap for recruiter review.",
      },
    ],
    schemaSql: `CREATE TABLE candidate_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  years_exp NUMERIC(4,1) NOT NULL,
  skills TEXT[] NOT NULL,
  embedding VECTOR(1536) NOT NULL
);

CREATE INDEX idx_candidate_hnsw
  ON candidate_profiles
  USING hnsw (embedding vector_cosine_ops);`,
    apiJson: `// POST /api/v1/match/rank
{
  "job_id": "role_laravel_24",
  "filters": { "min_exp": 2.0, "required": ["PHP", "Laravel", "MySQL"] },
  "top_matches": [
    {
      "candidate_id": "cand_881",
      "cosine_score": 0.914,
      "matched_skills": ["PHP", "Laravel", "PostgreSQL", "FastAPI"]
    }
  ]
}`,
  },
];

// PLACEHOLDER CONTENT — replace each TODO with real data before going live.

export type CaseStudy = {
  role: string;
  team: string;
  duration: string;
  context: string; // 1-2 paragraph context
  decisions: { title: string; body: string }[];
  architecture: string[]; // bullet points describing the system
  learnings: string[];
  metrics: { label: string; value: string }[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string[];
  stack: string[];
  links: { live?: string; code?: string; case?: string };
  featured?: boolean;
  year: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    // TODO: replace with your strongest shipped product
    slug: "fintrack",
    title: "FinTrack — multi-tenant SaaS for SMB finance ops",
    summary:
      "B2B platform replacing spreadsheets for ~600 SMBs. Owned architecture, auth, billing, and a real-time reporting layer.",
    problem:
      "SMBs juggled 4–6 tools to reconcile cashflow. Existing platforms were too enterprise; spreadsheets broke at scale.",
    solution:
      "Designed a modular Next.js + tRPC + Postgres app with per-tenant row-level security, Stripe billing, and a streaming reports engine over ClickHouse.",
    impact: [
      "Cut close-of-month reporting from ~3 days to <2 hours",
      "Scaled to 600 paying tenants with p95 < 180ms on hot endpoints",
      "Lifted activation from 34% → 61% via onboarding redesign"
    ],
    stack: ["Next.js", "TypeScript", "tRPC", "Postgres", "ClickHouse", "Stripe", "AWS"],
    links: { live: "https://example.com", code: "https://github.com/qochinyan", case: "/work/fintrack" },
    featured: true,
    year: "2025",
    caseStudy: {
      role: "Tech lead, fullstack",
      team: "4 engineers, 1 designer, 1 PM",
      duration: "11 months · launched Q2 2025",
      context:
        "FinTrack started as a spreadsheet replacement for a single agency, then grew into a multi-tenant SaaS used by ~600 SMBs across 8 countries. I joined as the second engineer and led the rebuild from a Rails monolith into a modular Next.js + tRPC + Postgres app, owning architecture, billing, and the real-time reporting pipeline.",
      decisions: [
        {
          title: "Postgres row-level security over service-side filtering",
          body: "RLS pushed tenant isolation into the database, removing entire classes of access bugs. We pay a small query-plan tax for the safety; haven't had a single tenant-leak incident in 14 months."
        },
        {
          title: "ClickHouse for reports, Postgres for everything else",
          body: "Reports were killing OLTP perf. Streaming ledger events into ClickHouse via Debezium gave us sub-second p95 on dashboards while keeping the transactional store boring."
        },
        {
          title: "tRPC, not GraphQL",
          body: "Single team, single client. tRPC's type-safety + the velocity of skipping a separate schema was worth more than GraphQL's tooling. We can swap later if multiple clients show up."
        }
      ],
      architecture: [
        "Next.js App Router on Vercel · React Server Components for the bulk of pages",
        "tRPC server in Edge runtime where latency matters, Node runtime for heavy work",
        "Postgres on Neon · Drizzle ORM · row-level security keyed on tenant_id",
        "ClickHouse on self-hosted EC2 · Debezium → Kafka → CH ingestion pipeline",
        "Stripe Billing for subscriptions, usage-based metering for premium tier",
        "Inngest for async jobs (close-of-month, exports, webhooks)",
        "Sentry + PostHog + custom on-call dashboard in Grafana"
      ],
      learnings: [
        "RLS is amazing for safety but punishes you on poorly-indexed queries — invest in pg_stat_statements early.",
        "We over-rotated on micro-services for ~3 months. Pulled them back into a modular monolith. Net latency win, halved on-call load.",
        "Observability before scale, not after. The day we needed it most we already had it."
      ],
      metrics: [
        { label: "Tenants at GA", value: "612" },
        { label: "p95 hot endpoints", value: "180ms" },
        { label: "Close-of-month time", value: "3 days → 2 hrs" },
        { label: "Activation rate", value: "34% → 61%" }
      ]
    }
  },
  {
    // TODO: replace
    slug: "edge-ai-search",
    title: "Edge AI search for a docs platform",
    summary:
      "Embedded semantic search into a docs product used by 40k devs/month, served from the edge with sub-100ms latency.",
    problem:
      "Keyword search produced poor recall on technical docs. Hosted vector search was too slow and expensive at the edge.",
    solution:
      "Built a hybrid BM25 + vector pipeline with chunked embeddings stored in Turso, served via Cloudflare Workers and streamed to the client.",
    impact: [
      "p95 search latency: 720ms → 90ms globally",
      "Search-led conversion to signup +28%",
      "Cut search infra cost by ~60%"
    ],
    stack: ["Cloudflare Workers", "Turso", "OpenAI", "TypeScript", "React"],
    links: { live: "https://example.com", code: "https://github.com/qochinyan" },
    year: "2024"
  },
  {
    // TODO: replace
    slug: "realtime-collab",
    title: "Realtime collaboration for a design tool",
    summary:
      "CRDT-based collaboration layer added to a design product, supporting 50+ concurrent editors per doc.",
    problem:
      "Last-write-wins conflicts were destroying user work. WebSocket fan-out couldn't survive bursty edits.",
    solution:
      "Adopted Yjs with a custom presence layer over WebTransport; stitched persistence to Postgres + S3 snapshots.",
    impact: [
      "Zero data-loss incidents in 6 months post-launch",
      "Supported 50+ concurrent editors per doc with no perceptible lag",
      "Released as an internal SDK reused by 3 other product teams"
    ],
    stack: ["Yjs", "Node", "WebTransport", "Postgres", "S3", "React"],
    links: { code: "https://github.com/qochinyan" },
    year: "2024"
  },
  {
    // TODO: replace
    slug: "devtool-cli",
    title: "OSS CLI for monorepo task orchestration",
    summary:
      "Open-source TypeScript CLI that parallelizes tasks across pnpm workspaces with smart caching.",
    problem:
      "CI runs in our monorepo took 28 minutes; existing tools were either too heavy or too opinionated.",
    solution:
      "Built a lean Rust-backed task runner with content-addressed cache and remote cache adapter for S3/R2.",
    impact: [
      "CI time: 28min → 6min on warm cache",
      "Adopted by 3 other teams internally",
      "Public: 1.2k GitHub stars"
    ],
    stack: ["TypeScript", "Rust", "pnpm", "S3", "GitHub Actions"],
    links: { code: "https://github.com/qochinyan" },
    year: "2023"
  }
];

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  location: string;
  bullets: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    // TODO
    company: "Acme SaaS",
    role: "Senior Fullstack Engineer",
    start: "2023",
    end: "Present",
    location: "Remote",
    bullets: [
      "Tech-lead for billing and reporting domain (4 engineers); owned architecture and roadmap.",
      "Migrated from a Rails monolith to Next.js + tRPC + Postgres without downtime over 9 months.",
      "Drove p95 latency on hot endpoints from 1.2s → 180ms via query plans, caching, and indexing."
    ],
    stack: ["Next.js", "TypeScript", "Node", "Postgres", "AWS"]
  },
  {
    // TODO
    company: "Studio XYZ",
    role: "Fullstack Engineer",
    start: "2021",
    end: "2023",
    location: "Yerevan / Hybrid",
    bullets: [
      "Shipped 12+ client products spanning marketing sites, dashboards, and a design tool.",
      "Built shared UI/auth packages used across 8 projects, cutting kickoff time by ~40%.",
      "Mentored 3 juniors; ran weekly code reviews and intro-to-systems sessions."
    ],
    stack: ["React", "Next.js", "Node", "Postgres", "Vercel"]
  },
  {
    // TODO
    company: "Freelance",
    role: "Frontend Engineer",
    start: "2020",
    end: "2021",
    location: "Remote",
    bullets: [
      "Delivered React/TypeScript frontends for 6 international clients (US, EU, MENA).",
      "Specialized in performance work: Lighthouse 60s → 95+, INP under 200ms on key flows."
    ],
    stack: ["React", "TypeScript", "Tailwind", "Vite"]
  }
];

export const stack: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind", "shadcn/ui", "Framer Motion", "TanStack Query", "Zustand"]
  },
  {
    group: "Backend",
    items: ["Node.js", "tRPC", "GraphQL", "REST", "NestJS", "Express", "Hono", "Bun"]
  },
  {
    group: "Data",
    items: ["PostgreSQL", "Redis", "Prisma", "Drizzle", "ClickHouse", "MongoDB", "Elasticsearch"]
  },
  {
    group: "Infra & DevOps",
    items: ["AWS", "Vercel", "Cloudflare", "Docker", "Terraform", "GitHub Actions", "Nginx"]
  },
  {
    group: "Quality & Tooling",
    items: ["Vitest", "Playwright", "Jest", "ESLint", "Sentry", "PostHog", "Storybook"]
  }
];

export type Testimonial = { quote: string; name: string; title: string };

export const testimonials: Testimonial[] = [
  {
    // TODO: replace with real quote (LinkedIn rec, manager email, etc.)
    quote:
      "Aren is the engineer you put on the hard problem and stop worrying about it. He owns it end-to-end and lifts the team while doing it.",
    name: "Jane Doe",
    title: "VP Engineering, Acme SaaS"
  },
  {
    // TODO
    quote:
      "Rare combination of senior systems thinking and a great product instinct. He shipped two of our biggest wins last year.",
    name: "John Smith",
    title: "CTO, Studio XYZ"
  },
  {
    // TODO
    quote:
      "Best collaborator I've worked with. Clear communication, pragmatic decisions, and consistently high-quality code.",
    name: "Anna Petrosyan",
    title: "Staff Engineer, ContractCo"
  }
];

export const stats = [
  // TODO: tune these to your real numbers
  { label: "Years building", value: "6+" },
  { label: "Products shipped", value: "20+" },
  { label: "Production users served", value: "1M+" },
  { label: "OSS stars", value: "1.2k" }
];

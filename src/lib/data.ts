// Real projects from Aren's portfolio. URLs are real and live.
// Year + 1-line summary are best-guess placeholders — TODO confirm with Aren.

export type CaseStudy = {
  role: string;
  team: string;
  duration: string;
  context: string;
  decisions: { title: string; body: string }[];
  architecture: string[];
  learnings: string[];
  metrics: { label: string; value: string }[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  problem?: string;
  solution?: string;
  impact?: string[];
  stack: string[];
  links: { live?: string; code?: string; case?: string };
  featured?: boolean;
  year: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "seerendipity",
    title: "Seerendipity",
    summary:
      "Modern marketing site with strong typography, animated transitions, and pixel-tight responsive layouts.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "Figma"],
    links: { live: "https://seerendipity.com" },
    featured: true,
    year: "2025"
  },
  {
    slug: "fanza-tech",
    title: "Fanza Tech",
    summary:
      "Studio site for a multi-product ecosystem. Owned UI, motion, performance, and SEO from Figma to production.",
    stack: ["Next.js", "TypeScript", "Tailwind", "GA4", "SEO"],
    links: { live: "https://fanza.tech" },
    featured: true,
    year: "2025"
  },
  {
    slug: "lumex-agency",
    title: "Lumex Agency",
    summary:
      "Agency site with interaction-led storytelling, fine type hierarchy, and a custom CMS surface.",
    stack: ["Next.js", "TypeScript", "Sanity / CMS", "Framer Motion", "Vercel"],
    links: { live: "https://lumexagency.com", code: "https://github.com/arenlumex" },
    featured: true,
    year: "2024"
  },
  {
    slug: "earendel-artists",
    title: "Earendel Artists",
    summary:
      "Editorial site for an artist roster. Tightly crafted grid system, accessible navigation, AI-search-ready metadata.",
    stack: ["Next.js", "TypeScript", "Tailwind", "OG", "WCAG"],
    links: { live: "https://earendelartists.com" },
    featured: true,
    year: "2024"
  },
  {
    slug: "omakase-music",
    title: "Omakase Music",
    summary:
      "Music brand site with animated audio cues and a soft, immersive interaction layer.",
    stack: ["Next.js", "Web Audio API", "Tailwind", "Motion"],
    links: { live: "https://omakasemusic.com" },
    year: "2024"
  },
  {
    slug: "gray-area",
    title: "Gray Area",
    summary:
      "Microsite under the Fanza ecosystem — experimental layout, custom interaction primitives.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    links: { live: "https://grayarea.fanza.tech" },
    year: "2024"
  },
  {
    slug: "see-rs",
    title: "See RS",
    summary: "Compact product/marketing site. Snappy, minimal, performance-led.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    links: { live: "https://see.rs" },
    year: "2024"
  },
  {
    slug: "nova-pixels",
    title: "Nova Pixels Design",
    summary: "Design studio site with detailed showcase patterns and project case-study layouts.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Sanity / CMS"],
    links: { live: "https://novapixelsdesign.com" },
    year: "2024"
  },
  {
    slug: "nxt-armor",
    title: "Nxt Armor",
    summary: "Product brand site with conversion-aware structure and accessible interaction patterns.",
    stack: ["Next.js", "TypeScript", "Tailwind", "GA4"],
    links: { live: "https://nxtarmor.com" },
    year: "2023"
  },
  {
    slug: "exclusive-mens-spa",
    title: "Exclusive Men's Spa",
    summary: "Service business site — booking flow, SEO, multilingual considerations.",
    stack: ["WordPress", "Custom theme", "PHP", "SEO"],
    links: { live: "https://exclusivemensspa.com" },
    year: "2023"
  },
  {
    slug: "blue-sky-puppies",
    title: "Blue Sky Puppies",
    summary: "Consumer brand site with conversion funnels and an editorial gallery layout.",
    stack: ["WordPress", "Custom theme", "PHP"],
    links: { live: "https://blueskypuppies.com" },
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

// TODO replace with Aren't real roles, dates, bullets - UPDATE: Synced with 2026 Resume
export const experience: Experience[] = [
  {
    company: "Apex Media Masters",
    role: "Fullstack Developer",
    start: "Sep 2024",
    end: "Present",
    location: "Miami, US · Remote",
    bullets: [
      "Build and maintain 30+ AI-driven apps for Western markets, each serving 10K to 1M users.",
      "Led the infrastructure migration of 10+ of these apps from self-managed Kubernetes to Cloudflare's serverless stack (Workers, D1, R2), saving an estimated ~$5,000/month on infrastructure with significantly less ops overhead.",
      "Executed database migrations from PostgreSQL to Cloudflare D1 (SQLite) myself, handling schema conversion, data dumps, and final cutovers.",
      "Migrated storage from AWS S3 to Cloudflare R2 and built a custom CMS adapter for the new bucket logic.",
      "Designed and built a multi-agent AI pipeline (Node.js & TypeScript) running on two e-commerce products with 12+ agents handling keyword research, competitor crawling (via Playwright MCP), content and image generation, schema markup, SEO audit, launch verification, and CMS publishing.",
      "Developed a custom CLI wrapper routing agent calls through the Claude Code binary to hit flat-rate subscription pricing rather than per-call API billing, implementing a fallback mechanism for Vision tasks.",
      "Owned architecture decisions under tight deadlines, proposed what to ship versus cut, and built reusable internal libraries that the team shared across projects."
    ],
    stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Redux", "Better Auth", "Payload CMS", "Docker", "Kubernetes", "Cloudflare Workers", "D1", "R2"]
  },
  {
    company: "It's Real",
    role: "React Developer",
    start: "Apr 2022",
    end: "Aug 2024",
    location: "Moscow · Remote",
    bullets: [
      "Built React applications with heavy state management and extensive API integration, focusing on UI performance.",
      "Worked across the stack, from API integration to highly responsive interfaces with custom animations."
    ],
    stack: ["React", "TypeScript", "Redux", "REST APIs", "Framer Motion", "CSS Animations"]
  },
  {
    company: "Upwork, Kwork, Gurus",
    role: "Freelance & Statistical Programmer",
    start: "2019",
    end: "2022",
    location: "Remote / Office",
    bullets: [
      "Freelance React and JavaScript development for international clients via Upwork and Kwork.",
      "Worked as a statistical programmer at Gurus, processing regulated clinical-trial data following SDTM / CDISC standards in a compliance-heavy setup."
    ],
    stack: ["React", "JavaScript", "SDTM", "CDISC", "Compliance"]
  }
];

export const stack: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Sass / SCSS",
      "shadcn/ui",
      "Motion / Framer Motion",
      "GSAP"
    ]
  },
  {
    group: "Backend & CMS",
    items: ["Node.js", "Express", "REST APIs", "WordPress (custom themes & plugins)", "Sanity", "Strapi"]
  },
  {
    group: "Design → Code",
    items: ["Figma", "Pixel-tight responsive systems", "Interaction & motion design", "Design tokens", "Component libraries"]
  },
  {
    group: "SEO & Discoverability",
    items: [
      "Technical SEO (metadata, OG, sitemap, robots)",
      "Lighthouse audits",
      "OG Validator (orcascan.com)",
      "AI-search readiness (Google AI Overviews, ChatGPT search)",
      "Schema / JSON-LD"
    ]
  },
  {
    group: "Accessibility & Quality",
    items: ["WCAG 2.1", "IBM Equal Access", "Keyboard & SR testing", "Core Web Vitals", "Performance budgets"]
  },
  {
    group: "Infra & Ops",
    items: ["Vercel", "Netlify", "Docker", "GitHub Actions", "Nginx", "GA4"]
  }
];

export type Testimonial = { quote: string; name: string; title: string };

// Real testimonials TBD — keep empty until Aren provides real LinkedIn-recommendation
// quotes. The section in the home page is currently disabled.
export const testimonials: Testimonial[] = [];

export const stats = [
  // Calibrated to real numbers from Aren's CV
  { label: "Years building", value: "7+" },
  { label: "Projects shipped", value: "30+" },
  { label: "Live production sites", value: "20+" },
  { label: "Lighthouse target", value: "95+" }
];

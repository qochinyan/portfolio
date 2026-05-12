export const site = {
  name: "Aren Qochinyan",
  role: "Senior Fullstack Engineer",
  shortRole: "Senior Fullstack",
  tagline: "I design and ship production-grade web products end-to-end.",
  description:
    "Senior fullstack engineer specializing in TypeScript, React/Next.js, and Node — building fast, accessible, well-tested products that scale.",
  url: "https://qochinyan.dev",
  email: "arenqochinyan5@gmail.com",
  location: "Yerevan, Armenia · Remote",
  cv: "/CV-Aren-Qochinyan.pdf",
  social: {
    github: "https://github.com/qochinyan",
    linkedin: "https://www.linkedin.com/in/aren-qochinyan-45b93924b/",
    x: "https://x.com/qochinyan",
    email: "mailto:arenqochinyan5@gmail.com"
  },
  nav: [
    { href: "/#about", label: "About" },
    { href: "/#projects", label: "Work" },
    { href: "/#experience", label: "Experience" },
    { href: "/#stack", label: "Stack" },
    { href: "/#contact", label: "Contact" }
  ],
  meta: [
    { href: "/now", label: "Now" },
    { href: "/writing", label: "Writing" },
    { href: "/uses", label: "Uses" }
  ]
} as const;

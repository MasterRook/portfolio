export const data = {
  name: "Alex Rivera",
  role: "Full Stack Developer",
  tagline: "I build scalable web systems — from pixel to production.",
  about: `I'm a full stack developer with 5+ years crafting performant, elegant digital products. 
  I thrive at the intersection of design and engineering — turning complex problems into simple, 
  beautiful interfaces backed by solid architecture. Currently open to new opportunities.`,
  email: "alex@example.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  location: "San Francisco, CA",

  skills: [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
    { category: "Backend", items: ["Node.js", "Python", "PostgreSQL", "Redis", "GraphQL"] },
    { category: "Infrastructure", items: ["Docker", "AWS", "Vercel", "GitHub Actions", "Linux"] },
    { category: "Tools", items: ["Git", "Figma", "Vim", "Postman", "VS Code"] },
  ],

  projects: [
    {
      title: "Forge",
      year: "2024",
      description: "A real-time collaborative code editor with AI pair-programming. Supports 20+ languages, live cursors, and version branching.",
      tech: ["Next.js", "WebSockets", "Redis", "OpenAI API"],
      link: "#",
      accent: "#e8ff47",
    },
    {
      title: "Vaultline",
      year: "2024",
      description: "End-to-end encrypted file sharing platform. Zero-knowledge architecture — files are encrypted client-side before upload.",
      tech: ["React", "Node.js", "PostgreSQL", "Web Crypto API"],
      link: "#",
      accent: "#47c4ff",
    },
    {
      title: "Meridian",
      year: "2023",
      description: "Analytics dashboard for SaaS companies. Aggregates metrics across Stripe, Mixpanel, and Linear with real-time alerts.",
      tech: ["TypeScript", "Python", "ClickHouse", "Recharts"],
      link: "#",
      accent: "#ff8c47",
    },
    {
      title: "Stemcraft",
      year: "2023",
      description: "Generative music tool that turns code commits into soundscapes. Built as a fun side project, 2k+ users.",
      tech: ["React", "Tone.js", "GitHub API", "Vercel"],
      link: "#",
      accent: "#c47dff",
    },
  ],

  experience: [
    {
      role: "Senior Full Stack Engineer",
      company: "Arclight Labs",
      period: "2023 — Present",
      description: "Lead developer for the core product. Built a distributed job queue system processing 10M+ events/day. Reduced p99 latency by 60%.",
    },
    {
      role: "Full Stack Developer",
      company: "Meridian Systems",
      period: "2021 — 2023",
      description: "Owned the data pipeline and analytics platform. Migrated legacy PHP monolith to a microservices architecture.",
    },
    {
      role: "Frontend Engineer",
      company: "Studiocraft",
      period: "2019 — 2021",
      description: "Built design tools and component libraries. Shipped a drag-and-drop page builder used by 500+ agencies.",
    },
  ],
};

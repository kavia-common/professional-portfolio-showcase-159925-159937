export type SocialLink = {
  name: string;
  href: string;
  label: string;
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  repo?: string;
  demo?: string;
  imageAlt?: string;
};

export type SkillCategory = {
  name: string;
  items: string[];
};

export const SITE = {
  name: "Your Name",
  role: "Software Engineer",
  description:
    "I design and build performant, accessible web applications with a focus on clean code, delightful UX, and measurable impact.",
  url: "https://example.com",
  keywords: [
    "Portfolio",
    "Software Engineer",
    "Frontend",
    "Full Stack",
    "Remix",
    "React",
  ],
  // You can replace this path with a real resume file in /public/resume.pdf
  resumePath: "/resume.pdf",
};

export const SOCIALS: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/yourusername",
    label: "Visit my GitHub profile",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/yourusername/",
    label: "Connect with me on LinkedIn",
  },
  {
    name: "Email",
    href: "mailto:you@example.com",
    label: "Send me an email",
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Smart Task Manager",
    description:
      "A productivity app to plan, track, and visualize tasks with calendar and Kanban boards. Built for speed and accessibility.",
    tech: ["Remix", "TypeScript", "Tailwind", "Prisma"],
    repo: "https://github.com/yourusername/smart-task-manager",
    demo: "https://smart-task-manager.example.com",
    imageAlt: "Screenshot of the Smart Task Manager application",
  },
  {
    title: "Realtime Chat",
    description:
      "Lightweight chat app with rooms, emoji reactions, and presence indicators. Designed for low-latency interactions.",
    tech: ["WebSockets", "Redis", "React", "Remix"],
    repo: "https://github.com/yourusername/realtime-chat",
    demo: "https://realtime-chat.example.com",
    imageAlt: "Screenshot of the Realtime Chat application",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Responsive, accessible dashboard to track KPIs with filters, charts, and exports. Emphasis on clarity and performance.",
    tech: ["D3.js", "Remix", "TypeScript"],
    repo: "https://github.com/yourusername/analytics-dashboard",
    demo: "https://analytics-dashboard.example.com",
    imageAlt: "Screenshot of the Analytics Dashboard",
  },
  {
    title: "Design System",
    description:
      "A modular design system with tokens, components, and docs. Scales design and development across teams.",
    tech: ["Storybook", "Tailwind", "React"],
    repo: "https://github.com/yourusername/design-system",
    demo: "https://design-system.example.com",
    imageAlt: "Screenshot of the Design System documentation site",
  },
  {
    title: "E-commerce Starter",
    description:
      "Starter kit for high-performing shops: product catalog, cart, checkout, and CMS integration.",
    tech: ["Remix", "Stripe", "TypeScript"],
    repo: "https://github.com/yourusername/ecommerce-starter",
    demo: "https://ecommerce-starter.example.com",
    imageAlt: "Screenshot of the E-commerce Starter storefront",
  },
  {
    title: "Image Optimizer",
    description:
      "On-the-fly image optimization and CDN caching for faster page loads and better Lighthouse scores.",
    tech: ["Node.js", "Sharp", "CDN"],
    repo: "https://github.com/yourusername/image-optimizer",
    demo: "https://image-optimizer.example.com",
    imageAlt: "Screenshot of the Image Optimizer service",
  },
];

export const SKILLS: SkillCategory[] = [
  {
    name: "Core",
    items: ["TypeScript", "JavaScript", "HTML", "CSS", "Node.js"],
  },
  {
    name: "Frameworks",
    items: ["Remix", "React", "Next.js", "Express", "Vite"],
  },
  {
    name: "Styling",
    items: ["Tailwind CSS", "CSS Modules", "PostCSS", "Sass"],
  },
  {
    name: "Data & Infra",
    items: ["PostgreSQL", "Prisma", "Redis", "REST", "GraphQL"],
  },
  {
    name: "Testing & Quality",
    items: ["Vitest", "Jest", "Playwright", "ESLint", "Prettier"],
  },
  {
    name: "Tools",
    items: ["Git", "Docker", "CI/CD", "Cloudflare", "Vercel"],
  },
];

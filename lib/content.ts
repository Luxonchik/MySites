import {
  Atom,
  Award,
  Cloud,
  CodeXml,
  Database,
  Globe,
  GraduationCap,
  Languages,
  Monitor,
  Rocket,
  Server,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

// Тексты живут в messages/<locale>.json; здесь — структура, иконки и непереводимые данные.

export const navLinks = [
  { key: "about", href: "#about" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
  { key: "experience", href: "#experience" },
  { key: "contact", href: "#contact" },
] as const;

export const aboutTraitKeys = [
  "problemSolver",
  "performance",
  "cleanCode",
  "learning",
] as const;

export interface Stat {
  icon: LucideIcon;
  value: string;
  labelKey: string;
}

export const stats: Stat[] = [
  { icon: CodeXml, value: "5+", labelKey: "coding" },
  { icon: Languages, value: "3", labelKey: "languages" },
  { icon: Globe, value: "2022", labelKey: "korea" },
  { icon: Users, value: "22", labelKey: "age" },
];

export interface StackCategory {
  icon: LucideIcon;
  titleKey: string;
  items: string[];
}

export const techStack: StackCategory[] = [
  {
    icon: Atom,
    titleKey: "frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
    ],
  },
  {
    icon: Server,
    titleKey: "backend",
    items: ["Go", "Node.js", "Express", "Java Spring"],
  },
  {
    icon: Database,
    titleKey: "databases",
    items: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    icon: Wrench,
    titleKey: "tools",
    items: ["Git & GitHub", "AWS", "Docker", "ESLint & Prettier"],
  },
];

export interface CoreSkill {
  icon: LucideIcon;
  key: string;
}

export const coreSkills: CoreSkill[] = [
  { icon: Monitor, key: "frontend" },
  { icon: Server, key: "backend" },
  { icon: Cloud, key: "cloud" },
  { icon: Languages, key: "languages" },
];

export interface Project {
  title: string;
  descriptionKey: string;
  tags: string[];
  status: "live" | "wip";
  href?: string;
}

export const projects: Project[] = [
  {
    title: "Portfolio & Blog",
    descriptionKey: "portfolio",
    tags: ["Next.js 16", "TypeScript", "Tailwind", "next-intl"],
    status: "live",
    href: "https://github.com/Luxonchik/MySites",
  },
  {
    title: "Nexora Analytics",
    descriptionKey: "nexora",
    tags: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
    status: "wip",
  },
  {
    title: "CodeFlow",
    descriptionKey: "codeflow",
    tags: ["Next.js", "TypeScript", "Tailwind", "Zustand"],
    status: "wip",
  },
  {
    title: "DevHub API",
    descriptionKey: "devhub",
    tags: ["Go", "PostgreSQL", "JWT", "Docker"],
    status: "wip",
  },
];

export interface Highlight {
  icon: LucideIcon;
  key: string;
}

export const experienceHighlights: Highlight[] = [
  { icon: GraduationCap, key: "school" },
  { icon: Globe, key: "dongguk" },
  { icon: Award, key: "academy" },
  { icon: Rocket, key: "current" },
];

export const contacts = {
  github: {
    label: "github.com/Luxonchik",
    href: "https://github.com/Luxonchik",
  },
  linkedin: {
    label: "linkedin.com/in/nikita-khvan",
    href: "https://www.linkedin.com/in/nikita-khvan/",
  },
  email: { label: "khvan.nik@gmail.com", href: "mailto:khvan.nik@gmail.com" },
};

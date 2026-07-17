import {
  Atom,
  BookOpen,
  Brain,
  Briefcase,
  Calendar,
  CodeXml,
  Database,
  Gauge,
  Monitor,
  Rocket,
  Server,
  Users,
  Wrench,
  Zap,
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
  { icon: Calendar, value: "2+", labelKey: "experience" },
  { icon: CodeXml, value: "15+", labelKey: "projects" },
  { icon: Rocket, value: "100%", labelKey: "quality" },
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
    items: ["Node.js", "Express", "Java Spring", "Python", "Go"],
  },
  {
    icon: Database,
    titleKey: "databases",
    items: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    icon: Wrench,
    titleKey: "tools",
    items: ["Git & GitHub", "Docker", "ESLint & Prettier"],
  },
];

export interface CoreSkill {
  icon: LucideIcon;
  key: string;
}

export const coreSkills: CoreSkill[] = [
  { icon: Monitor, key: "frontend" },
  { icon: Server, key: "backend" },
  { icon: Brain, key: "ai" },
  { icon: Gauge, key: "architecture" },
];

export interface Project {
  title: string;
  descriptionKey: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    title: "Nexora Analytics",
    descriptionKey: "nexora",
    tags: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
  },
  {
    title: "CodeFlow",
    descriptionKey: "codeflow",
    tags: ["Next.js", "TypeScript", "Tailwind", "Zustand"],
  },
  {
    title: "DevHub API",
    descriptionKey: "devhub",
    tags: ["Node.js", "Express", "MongoDB", "JWT"],
  },
];

export interface Highlight {
  icon: LucideIcon;
  key: string;
}

export const experienceHighlights: Highlight[] = [
  { icon: Briefcase, key: "years" },
  { icon: Users, key: "fullstack" },
  { icon: Zap, key: "performance" },
  { icon: BookOpen, key: "learning" },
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

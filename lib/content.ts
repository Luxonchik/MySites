import {
  Atom,
  Award,
  Bot,
  Cloud,
  CodeXml,
  Database,
  Globe,
  GraduationCap,
  Languages,
  Monitor,
  Rocket,
  Server,
  Settings2,
  ShieldCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

// Тексты живут в messages/<locale>.json; здесь - структура, иконки и непереводимые данные.

// порядок ссылок = порядок секций на странице
export const navLinks = [
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "skills", href: "#skills" },
  { key: "projects", href: "#projects" },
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
  { icon: Globe, value: "4", labelKey: "korea" },
  { icon: Users, value: "22", labelKey: "age" },
];

export interface LanguageSkill {
  key: string;
  levelKey: string;
  // заполненные сегменты из 5 - визуальный уровень владения
  segments: number;
}

export const languageSkills: LanguageSkill[] = [
  { key: "ru", levelKey: "native", segments: 5 },
  { key: "en", levelKey: "advanced", segments: 4 },
  { key: "ko", levelKey: "intermediate", segments: 3 },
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
  {
    icon: Bot,
    titleKey: "ai",
    items: ["Claude Code", "Prompt Engineering", "Agent Workflows", "AI Code Review"],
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

export interface AiCard {
  icon: LucideIcon;
  key: string;
}

// отдельная секция про ИИ: использую → настраиваю и слежу → отвечаю за код
export const aiCards: AiCard[] = [
  { icon: Bot, key: "daily" },
  { icon: Settings2, key: "config" },
  { icon: ShieldCheck, key: "review" },
];

export interface Project {
  title: string;
  descriptionKey: string;
  tags: string[];
  status: "live" | "code" | "wip";
  href?: string;
  // угловая плашка на превью — личный проект в активной работе
  pet?: boolean;
  // скриншоты в public/; несколько — листаются галереей, ноль — обложка-монограмма
  images?: string[];
}

export const projects: Project[] = [
  {
    title: "PokeChart",
    descriptionKey: "pokechart",
    tags: ["Go", "Microservices", "Gemini Vision", "PostgreSQL", "Next.js"],
    status: "wip",
    href: "https://github.com/Luxonchik/Poke-Chart",
    pet: true,
    images: ["/pokeChart.png"],
  },
  {
    title: "Portfolio & Blog",
    descriptionKey: "portfolio",
    tags: ["Next.js 16", "TypeScript", "Tailwind", "next-intl"],
    status: "live",
    href: "https://github.com/Luxonchik/MySites",
  },
  {
    title: "Shopik",
    descriptionKey: "shopik",
    tags: ["Java Spring", "Spring Security", "PostgreSQL", "React"],
    status: "code",
    href: "https://github.com/Luxonchik/shopik",
    images: ["/Shopiks.png"],
  },
  {
    title: "Lupify",
    descriptionKey: "lupify",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    status: "code",
    href: "https://github.com/Luxonchik/Lupify",
    images: ["/lupify1.png", "/lupify2.png"],
  },
  {
    title: "DentWise",
    descriptionKey: "dentwise",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    status: "code",
    href: "https://github.com/Luxonchik/dentwise",
    images: ["/dentwise.png", "/dentwise2.png", "/dentwise3.png"],
  },
];

export interface TimelineItem {
  icon: LucideIcon;
  key: string;
  // период не переводится - годы одинаковы во всех локалях
  period: string;
}

// хронологический порядок: от первых шагов к текущему фокусу
export const timelineItems: TimelineItem[] = [
  { icon: CodeXml, key: "start", period: "2019" },
  { icon: Monitor, key: "frontend", period: "2020" },
  { icon: GraduationCap, key: "move", period: "2022" },
  { icon: Languages, key: "dongguk", period: "2022-2023" },
  { icon: Award, key: "academy", period: "2024-2025" },
  { icon: Rocket, key: "now", period: "2025+" },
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

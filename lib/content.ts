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

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  greeting: "Hi, I'm Nikita",
  title: ["Frontend / Backend", "Developer"],
  description:
    "22-year-old developer focused on building fast, scalable, and intelligent web applications. Strongest in ReactJS and TypeScript with a passion for clean code and solving real-world problems using modern tech and AI.",
};

export const about = {
  text: "I build clean, scalable products that solve real problems. I care about performance, accessibility, and great user experience. I also explore AI technologies to build smarter, more helpful applications.",
  traits: [
    "Strong problem solver",
    "Performance focused",
    "Clean & maintainable code",
    "Always learning",
  ],
};

export interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { icon: Calendar, value: "2+", label: "Years experience" },
  { icon: CodeXml, value: "15+", label: "Projects completed" },
  { icon: Rocket, value: "100%", label: "Focus on quality" },
  { icon: Users, value: "22", label: "Years old" },
];

export interface StackCategory {
  icon: LucideIcon;
  title: string;
  items: string[];
}

export const techStack: StackCategory[] = [
  {
    icon: Atom,
    title: "Frontend",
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
    title: "Backend",
    items: ["Node.js", "Express", "Java Spring", "Python", "Go"],
  },
  {
    icon: Database,
    title: "Databases",
    items: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    icon: Wrench,
    title: "Tools & Workflow",
    items: ["Git & GitHub", "Docker", "ESLint & Prettier"],
  },
];

export interface CoreSkill {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const coreSkills: CoreSkill[] = [
  {
    icon: Monitor,
    title: "Frontend Engineering",
    description:
      "Building responsive, accessible UI with React, Next.js, Tailwind, and modern tooling.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Designing RESTful APIs and backend services with Node.js, Express, and Java Spring.",
  },
  {
    icon: Brain,
    title: "AI Integration",
    description:
      "Leveraging AI/ML APIs and models to deliver intelligent features and automation.",
  },
  {
    icon: Gauge,
    title: "Performance & Architecture",
    description:
      "Writing clean, scalable code with a focus on performance, best practices, and architecture.",
  },
];

export interface Project {
  title: string;
  description: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    title: "Nexora Analytics",
    description:
      "Analytics dashboard for tracking business metrics in real-time with beautiful charts and reports.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Recharts"],
  },
  {
    title: "CodeFlow",
    description:
      "Collaborative code snippets platform with folders, search, and team sharing.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Zustand"],
  },
  {
    title: "DevHub API",
    description:
      "Scalable backend API with auth, role management, and rate limiting.",
    tags: ["Node.js", "Express", "MongoDB", "JWT"],
  },
];

export interface Highlight {
  icon: LucideIcon;
  text: string;
}

export const experienceHighlights: Highlight[] = [
  { icon: Briefcase, text: "2+ years of hands-on development experience" },
  {
    icon: Users,
    text: "Built full-stack applications for clients & personal use",
  },
  { icon: Zap, text: "Strong focus on performance, scalability & clean code" },
  { icon: BookOpen, text: "Continuously learning and shipping better code" },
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

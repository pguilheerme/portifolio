import {
  Cloud,
  Database,
  GitBranch,
  Layout,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";

export const techCategories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Layout,
    items: [
      { name: "React", color: "#61DAFB" },
      { name: "Next.js", color: "#ffffff" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Tailwind CSS", color: "#06B6D4" },
      { name: "Redux Toolkit", color: "#764ABC" },
      { name: "React Query", color: "#FF4154" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    items: [
      { name: "NestJS", color: "#E0234E" },
      { name: "Node.js", color: "#339933" },
      { name: "Express", color: "#aaaaaa" },
      { name: "GraphQL", color: "#E10098" },
      { name: "tRPC", color: "#2596be" },
      { name: "REST APIs", color: "#6366f1" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: Smartphone,
    items: [
      { name: "React Native", color: "#61DAFB" },
      { name: "Expo", color: "#aaaaaa" },
      { name: "React Navigation", color: "#6366f1" },
      { name: "Reanimated", color: "#a855f7" },
    ],
  },
  {
    id: "database",
    label: "Database",
    icon: Database,
    items: [
      { name: "PostgreSQL", color: "#4169E1" },
      { name: "MongoDB", color: "#47A248" },
      { name: "Redis", color: "#DC382D" },
      { name: "Prisma", color: "#5A67D8" },
      { name: "TypeORM", color: "#FE0803" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    icon: Cloud,
    items: [
      { name: "AWS", color: "#FF9900" },
      { name: "Vercel", color: "#ffffff" },
      { name: "Railway", color: "#9333ea" },
      { name: "Cloudflare", color: "#F6821F" },
      { name: "Supabase", color: "#3ECF8E" },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    icon: GitBranch,
    items: [
      { name: "Docker", color: "#2496ED" },
      { name: "GitHub Actions", color: "#2088FF" },
      { name: "Nginx", color: "#009639" },
      { name: "Linux", color: "#FCC624" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    icon: Wrench,
    items: [
      { name: "Git", color: "#F05032" },
      { name: "VS Code", color: "#007ACC" },
      { name: "Figma", color: "#F24E1E" },
      { name: "Postman", color: "#FF6C37" },
      { name: "Notion", color: "#aaaaaa" },
    ],
  },
];

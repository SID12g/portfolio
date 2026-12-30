export interface StackCategory {
  label: string;
  items: string[];
}

export const stacks: StackCategory[] = [
  {
    label: "Language",
    items: ["TypeScript", "JavaScript", "Python"],
  },
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "TanStack Query",
    ],
  },
  {
    label: "Database",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    label: "Infra",
    items: ["Vercel", "Cloudflare", "GitHub Actions"],
  },
  {
    label: "Tools",
    items: ["Git", "pnpm", "Vite", "Figma", "Notion", "Claude Code", "Codex"],
  },
];

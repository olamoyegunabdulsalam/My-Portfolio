import { Code2, Palette, Webhook } from "lucide-react";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiSupabase,
  SiPostgresql,
  SiGit,
  SiPhp,
  SiPostman,
  SiNeon,
  SiWordpress,
} from "react-icons/si";

// Real brand icons where they exist, each paired with its brand color.
// HTML, CSS and REST APIs keep the generic lucide icons you already had.
export const TOOLS = [
  { name: "React", color: "#0891B2", Icon: SiReact },
  { name: "JavaScript", color: "#CA8A04", Icon: SiJavascript },
  { name: "HTML", color: "#E34F26", Icon: Code2 },
  { name: "CSS", color: "#1572B6", Icon: Palette },
  { name: "Tailwind CSS", color: "#0EA5E9", Icon: SiTailwindcss },
  { name: "Node.js", color: "#15803D", Icon: SiNodedotjs },
  { name: "Express", color: "#374151", Icon: SiExpress },
  { name: "Supabase", color: "#059669", Icon: SiSupabase },
  { name: "PostgreSQL", color: "#2563EB", Icon: SiPostgresql },
  { name: "REST APIs", color: "#EA580C", Icon: Webhook },
  { name: "Git", color: "#F1502F", Icon: SiGit },
  { name: "PHP", color: "#777BB4", Icon: SiPhp },
  { name: "Postman", color: "#FF6C37", Icon: SiPostman },
  { name: "Neon", color: "#00B37E", Icon: SiNeon },
  { name: "WordPress", color: "#21759B", Icon: SiWordpress },
];

import type { Metadata } from "next";
import { projects } from "@/lib/data";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Proyectos de desarrollo de software, AI y cloud de Valentino Villegas.",
};

// Server Component: Next.js pre-genera esta página en build time
export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-24 px-6 max-w-5xl mx-auto">
      <ProjectsSection showAll />
    </main>
  );
}

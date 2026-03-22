"use client"; // Necesita useState para los filtros interactivos

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const filters = [
  { value: "all", label: "todos" },
  { value: "ai", label: "AI / backend" },
  { value: "web", label: "web" },
  { value: "cloud", label: "cloud" },
];

const categoryColors: Record<string, string> = {
  ai: "bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border-purple-100 dark:border-purple-900",
  web: "bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border-teal-100 dark:border-teal-900",
  cloud: "bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-100 dark:border-amber-900",
  backend: "bg-coral-50 text-coral-700 border-coral-100",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/proyectos/${project.slug}`}>
      <article
        className={cn(
          "group h-full p-6 rounded-2xl border transition-all duration-200 cursor-pointer",
          "hover:border-zinc-300 dark:hover:border-zinc-600 hover:shadow-sm",
          project.featured
            ? "border-purple-200 dark:border-purple-800 bg-purple-50/30 dark:bg-purple-950/20"
            : "border-zinc-100 dark:border-zinc-800"
        )}
      >
        {/* Badge de categoría */}
        <span
          className={cn(
            "inline-block text-xs font-medium px-2.5 py-1 rounded-full border mb-4",
            categoryColors[project.category] ?? categoryColors.web
          )}
        >
          {project.category === "ai" ? "AI · Cloud · Backend" : "Web · Fullstack"}
        </span>

        <h3 className="text-base font-medium mb-2 group-hover:text-purple-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-zinc-500 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4">
          {project.links.demo && (
            <span className="text-xs text-purple-600 dark:text-purple-400">
              → Demo
            </span>
          )}
          {project.links.github && (
            <span className="text-xs text-zinc-500">→ GitHub</span>
          )}
        </div>
      </article>
    </Link>
  );
}

interface ProjectsSectionProps {
  showAll?: boolean;
}

export function ProjectsSection({ showAll = false }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="proyectos" className="py-24 border-t border-zinc-100 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto px-6">
        <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-6 block">
          proyectos
        </span>

        <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
          <h2 className="text-3xl font-medium">Lo que he construido</h2>

          {/* Filtros */}
          <div className="flex gap-2 flex-wrap">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={cn(
                  "text-xs px-3 py-1.5 rounded-full border transition-all",
                  activeFilter === f.value
                    ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-transparent"
                    : "border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:border-zinc-400"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

// generateStaticParams le dice a Next.js qué rutas dinámicas pre-generar
// Resultado: /proyectos/oracle-telegram-chatbot y /proyectos/motor-leads
// se generan como HTML estático en build time
export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  // Si el slug no existe, Next.js muestra la página 404 automáticamente
  if (!project) notFound();

  return (
    <main className="min-h-screen pt-24 px-6 max-w-3xl mx-auto">
      <div className="mb-4">
        <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
          {project.category}
        </span>
      </div>
      <h1 className="text-3xl font-medium mb-4">{project.title}</h1>
      <p className="text-zinc-500 text-lg leading-relaxed mb-8">
        {project.longDescription}
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-4">
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-purple-600 hover:underline"
          >
            → GitHub
          </a>
        )}
        {project.links.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-teal-600 hover:underline"
          >
            → Demo en vivo
          </a>
        )}
      </div>
    </main>
  );
}

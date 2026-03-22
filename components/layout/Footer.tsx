import { siteConfig } from "@/lib/data";

// Server Component — no necesita interactividad
export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-zinc-400">
          © 2026 {siteConfig.name}
        </p>
        <p className="text-sm text-zinc-400">
          Construido con Next.js · Desplegado en Vercel
        </p>
      </div>
    </footer>
  );
}

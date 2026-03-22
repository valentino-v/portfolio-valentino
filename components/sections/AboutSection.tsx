import { siteConfig, certifications } from "@/lib/data";

const stats = [
  { value: "4", label: "certificaciones" },
  { value: "2", label: "proyectos reales" },
  { value: "B2", label: "inglés" },
  { value: "Jun '26", label: "graduación" },
];

export function AboutSection() {
  return (
    <section id="sobre-mi" className="py-24 border-t border-zinc-100 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto px-6">
        <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-6 block">
          sobre mí
        </span>

        <div className="grid md:grid-cols-[1fr_auto] gap-12 items-start">
          <div>
            <h2 className="text-3xl font-medium mb-4">
              Ingeniero en Tecnologías Computacionales
            </h2>
            <p className="text-zinc-500 leading-relaxed max-w-xl">
              {siteConfig.bio}
            </p>
            <p className="text-zinc-500 leading-relaxed max-w-xl mt-3">
              Me especializo en conectar inteligencia artificial con sistemas cloud y
              desarrollo web para construir soluciones que tienen impacto directo en
              equipos de trabajo reales.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <span className="text-xs px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                Tec de Monterrey
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                Monterrey, México
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                Español nativo · Inglés B2
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-center min-w-[100px]"
              >
                <div className="text-2xl font-medium text-zinc-900 dark:text-zinc-100">
                  {stat.value}
                </div>
                <div className="text-xs text-zinc-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

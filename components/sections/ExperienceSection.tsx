import { experience, certifications } from "@/lib/data";
import { cn } from "@/lib/utils";

// Server Component — datos estáticos, sin interactividad
export function ExperienceSection() {
  return (
    <section id="experiencia" className="py-24 border-t border-zinc-100 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto px-6">
        <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-6 block">
          experiencia
        </span>
        <h2 className="text-3xl font-medium mb-12">Trayectoria</h2>

        <div className="grid md:grid-cols-[3fr_2fr] gap-16">
          {/* Timeline */}
          <div>
            <h3 className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-6">
              Posiciones
            </h3>
            <div className="relative">
              {/* Línea vertical */}
              <div className="absolute left-[7px] top-3 bottom-0 w-px bg-zinc-100 dark:bg-zinc-800" />

              <div className="space-y-8">
                {experience.map((item) => (
                  <div key={item.id} className="relative pl-8">
                    {/* Dot */}
                    <div
                      className={cn(
                        "absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2",
                        item.current
                          ? "bg-purple-500 border-purple-200 dark:border-purple-800"
                          : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-700"
                      )}
                    />
                    <span className="text-xs text-zinc-400">{item.period}</span>
                    <h4 className="text-sm font-medium mt-0.5">{item.role}</h4>
                    <p className="text-xs text-zinc-500 mt-0.5">{item.company}</p>
                    <p className="text-sm text-zinc-500 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-6">
              Certificaciones
            </h3>
            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-start gap-3 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 hover:border-zinc-200 dark:hover:border-zinc-700 transition-colors"
                >
                  {/* Checkmark icon */}
                  <div className="w-7 h-7 rounded-lg bg-green-50 dark:bg-green-950 border border-green-100 dark:border-green-900 flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-3.5 h-3.5 text-green-600 dark:text-green-400"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M2.5 7l3 3 6-6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium leading-tight">{cert.name}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

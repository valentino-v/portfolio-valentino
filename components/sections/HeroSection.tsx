// Server Component — contenido estático, sin interactividad
import { siteConfig } from "@/lib/data";
import TextType from "@/components/ui/TextType";

const techBadges = [
  "Python", "Java · Spring Boot", "React · Next.js",
  "Oracle OCI", "Docker · Kubernetes", "AI / ML",
];

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-6 py-24">
        {/* Tag de disponibilidad */}
        <div className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-100 dark:border-purple-900 mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
          AI + Data Analysis · Full Stack · Disponible {siteConfig.available}
        </div>

        {/* Nombre y rol */}
        <h1 className="text-5xl md:text-6xl font-medium leading-tight mb-2 animate-fade-up">
          {siteConfig.name}
        </h1>
        <h2 className="text-5xl md:text-6xl font-light text-zinc-400 leading-tight mb-6 animate-fade-up animation-delay-100">
          <TextType
            text={[siteConfig.role]}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor
            cursorCharacter="_"
            texts={[siteConfig.role]}
            deletingSpeed={50}
            variableSpeedEnabled={false}
            variableSpeedMin={60}
            variableSpeedMax={120}
            cursorBlinkDuration={0.5}
          />
        </h2>

        <p className="text-lg text-zinc-500 max-w-xl leading-relaxed mb-8 animate-fade-up animation-delay-200">
          {siteConfig.bio}
        </p>

        {/* CTAs */}
        <div className="flex items-center gap-4 mb-12 animate-fade-up animation-delay-300">
          <a
            href="#proyectos"
            className="px-6 py-3 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            className="px-6 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 transition-colors"
          >
            Contactar
          </a>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 animate-fade-up animation-delay-400">
          {techBadges.map((badge) => (
            <span
              key={badge}
              className="text-xs px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client"; // Necesita estado para el formulario

import { useState } from "react";
import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ContactSectionProps {
  standalone?: boolean;
}

export function ContactSection({ standalone = false }: ContactSectionProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // TODO: conectar con un servicio de email (Resend, Formspree, etc.)
    // Por ahora simulamos el envío
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("sent");
  };

  return (
    <section
      id="contacto"
      className={cn(
        "border-t border-zinc-100 dark:border-zinc-800",
        standalone ? "py-12" : "py-24"
      )}
    >
      <div className="max-w-5xl mx-auto px-6">
        {!standalone && (
          <>
            <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-6 block">
              contacto
            </span>
            <h2 className="text-3xl font-medium mb-12">Hablemos</h2>
          </>
        )}

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Info lado izquierdo */}
          <div>
            <p className="text-zinc-500 leading-relaxed mb-8">
              ¿Tienes un proyecto, una oportunidad o simplemente quieres
              conectar? Escríbeme directamente o usa el formulario.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors group"
              >
                <span className="w-8 h-8 rounded-lg border border-zinc-200 dark:border-zinc-700 flex items-center justify-center group-hover:border-zinc-400 transition-colors">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
                    <rect x="1" y="3" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1"/>
                    <path d="M1 5l6 4 6-4" stroke="currentColor" strokeWidth="1" fill="none"/>
                  </svg>
                </span>
                {siteConfig.email}
              </a>

              <a
                href={`https://linkedin.com/in/${siteConfig.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors group"
              >
                <span className="w-8 h-8 rounded-lg border border-zinc-200 dark:border-zinc-700 flex items-center justify-center group-hover:border-zinc-400 transition-colors">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
                    <rect x="1" y="1" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1"/>
                    <path d="M4 10V6M7 10V4M10 10V7" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                </span>
                LinkedIn: {siteConfig.linkedin}
              </a>

              {siteConfig.github && (
                <a
                  href={`https://github.com/${siteConfig.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg border border-zinc-200 dark:border-zinc-700 flex items-center justify-center group-hover:border-zinc-400 transition-colors">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1"/>
                    </svg>
                  </span>
                  GitHub
                </a>
              )}
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-zinc-500 mb-1.5">nombre</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1.5">email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1.5">mensaje</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status !== "idle"}
              className={cn(
                "w-full py-3 rounded-xl text-sm font-medium transition-all",
                status === "sent"
                  ? "bg-green-600 text-white cursor-default"
                  : "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-300 disabled:opacity-60"
              )}
            >
              {status === "idle" && "Enviar mensaje"}
              {status === "sending" && "Enviando..."}
              {status === "sent" && "Mensaje enviado ✓"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

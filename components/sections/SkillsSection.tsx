"use client"; // Framer Motion necesita client

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { SkillGroup } from "@/types";

const barColors: Record<string, string> = {
  purple: "bg-purple-500",
  teal: "bg-teal-500",
  amber: "bg-amber-500",
  coral: "bg-orange-500",
};

const headerColors: Record<string, string> = {
  purple: "text-purple-600 dark:text-purple-400",
  teal: "text-teal-600 dark:text-teal-400",
  amber: "text-amber-600 dark:text-amber-400",
  coral: "text-orange-600 dark:text-orange-400",
};

function SkillGroupCard({ group }: { group: SkillGroup }) {
  const ref = useRef(null);
  // useInView de Framer Motion — detecta cuando el elemento entra en pantalla
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div
      ref={ref}
      className="p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800"
    >
      <h3 className={cn("text-sm font-medium mb-5", headerColors[group.color])}>
        {group.category}
      </h3>

      <div className="space-y-4">
        {group.skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex justify-between text-xs text-zinc-500 mb-1.5">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="h-1 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              {/* Framer Motion anima el width cuando el elemento es visible */}
              <motion.div
                className={cn("h-full rounded-full", barColors[group.color])}
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 border-t border-zinc-100 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto px-6">
        <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-6 block">
          competencias técnicas
        </span>
        <h2 className="text-3xl font-medium mb-12">Stack y herramientas</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {skillGroups.map((group) => (
            <SkillGroupCard key={group.category} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}

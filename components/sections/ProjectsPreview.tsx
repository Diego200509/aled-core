"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, ArrowRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import SectionHeader from "@/components/ui/SectionHeader";

const categoryColors: Record<string, "teal" | "purple" | "orange" | "blue"> = {
  Web: "teal",
  Backend: "purple",
  SaaS: "blue",
  Mobile: "orange",
};

const gradients = [
  "from-cyan-600 to-blue-700",
  "from-violet-600 to-purple-800",
  "from-teal-600 to-cyan-700",
  "from-blue-600 to-indigo-800",
  "from-purple-600 to-violet-800",
];


// ── Section ─────────────────────────────────────────────────────────────────
export default function ProjectsPreview() {
  // Solo los primeros 3 proyectos destacados
  const preview = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-violet-500/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Lo que hemos construido"
          title={
            <>
              Proyectos{" "}
              <span className="gradient-text-purple-orange">Destacados</span>
            </>
          }
          subtitle="Una muestra de los proyectos que hemos construido con impacto tangible y tecnologías de vanguardia."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {preview.map((project, index) => {
            const color = categoryColors[project.category] || "teal";
            const gradient = gradients[index % gradients.length];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group flex flex-col bg-slate-900/80 border border-slate-800/60 rounded-2xl overflow-hidden hover:border-slate-700/80 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 backdrop-blur-sm"
              >
                {/* Image */}
                <div className={`relative h-44 bg-gradient-to-br ${gradient} overflow-hidden flex-shrink-0`}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <Badge label={project.category} variant={color} size="md" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} label={tech} variant="default" size="sm" />
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-slate-800/60">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                      >
                        <Github size={13} />
                        Código
                      </a>
                    )}
                    {/* Ver más → redirige a /projects */}
                    <Link
                      href="/projects"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-cyan-400 transition-colors group/link"
                    >
                      Ver más
                      <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

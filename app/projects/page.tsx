"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import SectionHeader from "@/components/ui/SectionHeader";

const categories = ["Todos", "E-Commerce", "SaaS", "Mobile", "ERP", "Web", "Backend"];

const categoryColors: Record<string, "teal" | "purple" | "orange" | "blue"> = {
  "E-Commerce": "teal",
  SaaS: "purple",
  Mobile: "orange",
  ERP: "blue",
  Web: "teal",
  Backend: "purple",
};

const gradients = [
  "from-cyan-500 to-blue-600",
  "from-violet-500 to-purple-700",
  "from-orange-500 to-red-600",
  "from-blue-500 to-indigo-700",
  "from-teal-500 to-cyan-600",
  "from-violet-600 to-indigo-700",
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered =
    activeCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-950 pt-20">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950/20 to-slate-950" />
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-violet-500/8 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Portafolio"
            title={
              <>
                Nuestros{" "}
                <span className="gradient-text-purple-orange">Proyectos</span>
              </>
            }
            subtitle="Proyectos reales desarrollados con tecnologías modernas para clientes que confían en nuestra calidad y metodología."
          />
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-500/20"
                    : "bg-slate-800/60 border border-slate-700/60 text-slate-400 hover:text-white hover:border-slate-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((project, index) => {
                const catColor = categoryColors[project.category] || "teal";
                const gradient = gradients[index % gradients.length];

                return (
                  <motion.div
                    key={project.id}
                    id={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="group flex flex-col bg-slate-900/80 border border-slate-800/60 rounded-2xl overflow-hidden hover:border-slate-700/80 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 backdrop-blur-sm"
                  >
                    {/* Image Area */}
                    <div
                      className={`relative h-48 bg-gradient-to-br ${gradient} overflow-hidden flex-shrink-0`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-7xl font-black text-white/10 tracking-tighter select-none">
                          {project.title.split(" ")[0]}
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-black/20" />
                      {project.featured && (
                        <div className="absolute top-4 right-4">
                          <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold">
                            ★ Destacado
                          </span>
                        </div>
                      )}
                      <div className="absolute bottom-4 left-4">
                        <Badge label={project.category} variant={catColor} size="md" />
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

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-5">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} label={tech} variant="default" />
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-4 pt-4 border-t border-slate-800/60">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-violet-600/20 border border-cyan-500/30 text-cyan-400 text-xs font-semibold hover:border-cyan-400/60 transition-all"
                          >
                            <ExternalLink size={13} />
                            Demo
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 border border-slate-700/60 text-slate-400 text-xs font-semibold hover:text-white hover:border-slate-600 transition-all"
                          >
                            <Github size={13} />
                            Código
                          </a>
                        )}
                        <button className="ml-auto inline-flex items-center gap-1 text-xs text-slate-500 hover:text-white transition-colors group/link">
                          Ver más
                          <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="py-24 flex flex-col items-center text-center">
              <p className="text-slate-500 text-lg">No hay proyectos en esta categoría aún.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

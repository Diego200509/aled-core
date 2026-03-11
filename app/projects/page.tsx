"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Github,
  ExternalLink,
  ArrowRight,
  X,
  CheckCircle2,
  Users,
  Briefcase,
  CalendarDays,
} from "lucide-react";
import { projects, type Project } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import SectionHeader from "@/components/ui/SectionHeader";

const categories = ["Todos", "Web", "Backend", "SaaS"];

const categoryColors: Record<string, "teal" | "purple" | "orange" | "blue"> = {
  Web: "teal",
  Backend: "purple",
  SaaS: "blue",
};

const gradients = [
  "from-cyan-600 to-blue-700",
  "from-violet-600 to-purple-800",
  "from-teal-600 to-cyan-700",
  "from-blue-600 to-indigo-800",
  "from-purple-600 to-violet-800",
];

// ── Modal ───────────────────────────────────────────────────────────────────
function ProjectModal({
  project,
  gradient,
  onClose,
}: {
  project: Project;
  gradient: string;
  onClose: () => void;
}) {
  const catColor = categoryColors[project.category] || "teal";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700/60 rounded-2xl shadow-2xl"
      >
        {/* Image header */}
        <div className={`relative h-56 bg-gradient-to-br ${gradient} flex-shrink-0`}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-black/20 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
          >
            <X size={15} />
          </button>

          {/* Category + featured */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <Badge label={project.category} variant={catColor} size="md" />
            {project.featured && (
              <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold">
                ★ Destacado
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Title */}
          <h2 className="text-2xl font-bold text-white">{project.title}</h2>

          {/* Full description */}
          <p className="text-slate-300 text-sm leading-relaxed">
            {project.fullDescription}
          </p>

          {/* Tech Stack */}
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Tecnologías
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} label={tech} variant="default" />
              ))}
            </div>
          </div>

          {/* Functionalities */}
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Funcionalidades
            </p>
            <ul className="space-y-2">
              {project.functionalities.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle2 size={14} className="text-cyan-500 flex-shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Role / Team / Date */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-slate-800/60 rounded-xl">
              <div className="flex items-center gap-1.5 mb-1">
                <Briefcase size={12} className="text-violet-400" />
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Rol</p>
              </div>
              <p className="text-xs text-white leading-snug">{project.role}</p>
            </div>
            <div className="p-3 bg-slate-800/60 rounded-xl">
              <div className="flex items-center gap-1.5 mb-1">
                <Users size={12} className="text-cyan-400" />
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Equipo</p>
              </div>
              <p className="text-xs text-white leading-snug">{project.team.join(", ")}</p>
            </div>
            <div className="p-3 bg-slate-800/60 rounded-xl">
              <div className="flex items-center gap-1.5 mb-1">
                <CalendarDays size={12} className="text-orange-400" />
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Fecha</p>
              </div>
              <p className="text-xs text-white leading-snug">{project.date}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-violet-600/20 border border-cyan-500/30 text-cyan-400 text-sm font-semibold hover:border-cyan-400/60 transition-all"
              >
                <ExternalLink size={14} />
                Ver Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700/60 text-slate-300 text-sm font-semibold hover:text-white hover:border-slate-600 transition-all"
              >
                <Github size={14} />
                Ver Código
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState<{
    project: Project;
    gradient: string;
  } | null>(null);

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
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="group flex flex-col bg-slate-900/80 border border-slate-800/60 rounded-2xl overflow-hidden hover:border-slate-700/80 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 backdrop-blur-sm"
                  >
                    {/* Image */}
                    <div className={`relative h-52 bg-gradient-to-br ${gradient} overflow-hidden flex-shrink-0`}>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-black/10 to-transparent" />
                      {project.featured && (
                        <div className="absolute top-3 right-3">
                          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold">
                            ★ Destacado
                          </span>
                        </div>
                      )}
                      <div className="absolute bottom-3 left-3">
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
                      <div className="flex items-center gap-3 pt-4 border-t border-slate-800/60">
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
                        <button
                          onClick={() => setSelectedProject({ project, gradient })}
                          className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-cyan-400 transition-colors group/link"
                        >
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

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject.project}
            gradient={selectedProject.gradient}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import SectionHeader from "@/components/ui/SectionHeader";

const categoryColors: Record<string, "teal" | "purple" | "orange" | "blue"> = {
  "E-Commerce": "teal",
  SaaS: "purple",
  Mobile: "orange",
  ERP: "blue",
  Web: "teal",
  Backend: "purple",
};

export default function ProjectsPreview() {
  const featured = projects.filter((p) => p.featured);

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
          subtitle="Una muestra de los proyectos que hemos construido para clientes reales con impacto tangible en sus negocios."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featured.map((project, index) => {
            const color = categoryColors[project.category] || "teal";
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group flex flex-col bg-slate-900/80 border border-slate-800/60 rounded-2xl overflow-hidden hover:border-slate-700/80 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 backdrop-blur-sm"
              >
                {/* Image Placeholder */}
                <div className="relative h-44 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden flex-shrink-0">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div
                        className={`text-6xl font-black tracking-tight opacity-10 ${
                          color === "teal"
                            ? "text-cyan-400"
                            : color === "purple"
                            ? "text-violet-400"
                            : "text-orange-400"
                        }`}
                      >
                        {project.title.charAt(0)}
                      </div>
                    </div>
                  </div>
                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br opacity-20 ${
                      color === "teal"
                        ? "from-cyan-500 to-blue-600"
                        : color === "purple"
                        ? "from-violet-500 to-purple-700"
                        : "from-orange-500 to-red-600"
                    }`}
                  />
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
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

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} label={tech} variant="default" size="sm" />
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-800/60">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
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
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                      >
                        <Github size={13} />
                        Código
                      </a>
                    )}
                    <Link
                      href={`/projects#${project.id}`}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-white transition-colors group/link"
                    >
                      Ver más
                      <ArrowRight
                        size={12}
                        className="group-hover/link:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600/20 to-orange-500/20 border border-violet-500/30 text-white font-medium hover:border-violet-400/50 transition-all duration-300 group hover:scale-105"
          >
            Ver todos los proyectos
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

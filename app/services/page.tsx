"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor, Smartphone, Server, Cloud, Palette, Lightbulb,
  ArrowRight, X, Check, MessageCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { services, workSteps, Service } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const iconMap: Record<string, React.ElementType> = {
  Monitor, Smartphone, Server, Cloud, Palette, Lightbulb,
};

const colorMap: Record<string, { text: string; grad: string; glow: string }> = {
  teal:   { text: "text-cyan-400",   grad: "from-cyan-500 to-teal-600",     glow: "shadow-cyan-500/20" },
  purple: { text: "text-violet-400", grad: "from-violet-500 to-purple-600", glow: "shadow-violet-500/20" },
  blue:   { text: "text-blue-400",   grad: "from-blue-500 to-indigo-600",   glow: "shadow-blue-500/20" },
  orange: { text: "text-orange-400", grad: "from-orange-500 to-red-500",    glow: "shadow-orange-500/20" },
};

const categoryLabel: Record<string, string> = {
  teal: "Desarrollo", purple: "Diseño", blue: "Backend", orange: "Infraestructura",
};

export default function ServicesPage() {
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 pt-20">
      {/* Page Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950/20 to-slate-950" />
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-3xl" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Lo que ofrecemos"
            title={<>Nuestros <span className="gradient-text">Servicios</span></>}
            subtitle="Soluciones integrales de desarrollo de software para empresas que quieren crecer con tecnología sólida, escalable y bien construida."
          />
        </div>
      </section>

      {/* Image-only services grid */}
      <section className="pb-24 relative">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-500/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Monitor;
              const colors = colorMap[service.color] || colorMap.teal;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3] bg-slate-900"
                  onClick={() => setSelected(service)}
                >
                  {/* Image */}
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Permanent gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                  {/* Always-visible: pill + title */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 group-hover:opacity-0 transition-opacity duration-200 pointer-events-none">
                    <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest mb-2 bg-gradient-to-r ${colors.grad} text-white shadow-md`}>
                      {categoryLabel[service.color] ?? "Servicio"}
                    </span>
                    <h3 className="text-base font-bold text-white leading-tight">{service.title}</h3>
                  </div>

                  {/* Hover bottom-slide panel */}
                  <div className="absolute inset-0 flex flex-col justify-end">
                    <div className="translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/95 via-black/80 to-transparent p-5 pt-12">
                      <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest mb-2 bg-gradient-to-r ${colors.grad} text-white shadow-md`}>
                        {categoryLabel[service.color] ?? "Servicio"}
                      </span>
                      <h3 className="text-base font-bold text-white mb-1.5 leading-tight">{service.title}</h3>
                      <p className="text-slate-300 text-xs leading-relaxed line-clamp-2 mb-3">{service.description}</p>
                      <button className={`${colors.text} text-xs font-semibold flex items-center gap-1.5 hover:opacity-80 transition-opacity`}>
                        Ver detalle <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-24 bg-slate-900/40 relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Proceso de Trabajo"
            title={<>Cómo <span className="gradient-text-teal-purple">trabajamos</span></>}
            subtitle="Un proceso estructurado, transparente y enfocado en resultados que garantiza entregas de calidad en tiempo y forma."
          />
          <div className="mt-16 relative">
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
              {workSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-lg font-black text-white">{step.step}</span>
                    </div>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">{step.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />

            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                className="relative w-full max-w-lg bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden shadow-2xl pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close */}
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
                >
                  <X size={16} />
                </button>

                {/* Image */}
                <div className="relative h-52 flex-shrink-0">
                  <Image src={selected.image} alt={selected.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-slate-900/90" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-3">
                    {(() => {
                      const Icon = iconMap[selected.icon] || Monitor;
                      const colors = colorMap[selected.color] || colorMap.teal;
                      return (
                        <>
                          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colors.grad} flex items-center justify-center shadow-lg`}>
                            <Icon size={20} className="text-white" />
                          </div>
                          <h3 className="text-xl font-bold text-white drop-shadow-lg">{selected.title}</h3>
                        </>
                      );
                    })()}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{selected.description}</p>

                  {/* Benefits */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Incluye</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selected.benefits.map((benefit) => {
                        const colors = colorMap[selected.color] || colorMap.teal;
                        return (
                          <li key={benefit} className="flex items-start gap-2">
                            <div className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded bg-gradient-to-br ${colors.grad} flex items-center justify-center`}>
                              <Check size={10} className="text-white" />
                            </div>
                            <span className="text-slate-300 text-xs leading-relaxed">{benefit}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* CTA → Contact form */}
                  <Link
                    href="/contact"
                    onClick={() => setSelected(null)}
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r ${(colorMap[selected.color] || colorMap.teal).grad} text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg`}
                  >
                    <MessageCircle size={16} />
                    Solicitar este servicio
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

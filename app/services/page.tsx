"use client";

import { motion } from "framer-motion";
import { Monitor, Smartphone, Server, Cloud, Palette, Lightbulb, Check, ArrowRight } from "lucide-react";
import { services, workSteps } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

const iconMap: Record<string, React.ElementType> = {
  Monitor, Smartphone, Server, Cloud, Palette, Lightbulb,
};
const workIconMap: Record<string, React.ElementType> = {
  Search: Monitor, ClipboardList: Lightbulb, Layers: Palette, Code2: Server, ShieldCheck: Cloud, Rocket: ArrowRight,
};

const colorMap: Record<string, { bg: string; text: string; border: string; grad: string }> = {
  teal: { bg: "from-cyan-500/20 to-cyan-600/10", text: "text-cyan-400", border: "border-cyan-500/20", grad: "from-cyan-500 to-teal-600" },
  purple: { bg: "from-violet-500/20 to-violet-600/10", text: "text-violet-400", border: "border-violet-500/20", grad: "from-violet-500 to-purple-600" },
  blue: { bg: "from-blue-500/20 to-blue-600/10", text: "text-blue-400", border: "border-blue-500/20", grad: "from-blue-500 to-indigo-600" },
  orange: { bg: "from-orange-500/20 to-orange-600/10", text: "text-orange-400", border: "border-orange-500/20", grad: "from-orange-500 to-red-500" },
};

export default function ServicesPage() {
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
            title={
              <>
                Nuestros{" "}
                <span className="gradient-text">Servicios</span>
              </>
            }
            subtitle="Soluciones integrales de desarrollo de software para empresas que quieren crecer con tecnología sólida, escalable y bien construida."
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Monitor;
              const colors = colorMap[service.color] || colorMap.teal;

              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group bg-slate-900/80 border border-slate-800/60 rounded-2xl p-8 hover:border-slate-700/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl backdrop-blur-sm"
                >
                  <div className="flex items-start gap-5">
                    <div
                      className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${colors.bg} border ${colors.border} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon size={26} className={colors.text} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-5">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="mt-4 pt-5 border-t border-slate-800/60">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                      Incluye
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2">
                          <div
                            className={`flex-shrink-0 mt-0.5 w-4 h-4 rounded bg-gradient-to-br ${colors.grad} flex items-center justify-center`}
                          >
                            <Check size={10} className="text-white" />
                          </div>
                          <span className="text-slate-300 text-xs leading-relaxed">{benefit}</span>
                        </li>
                      ))}
                    </ul>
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
            title={
              <>
                Cómo{" "}
                <span className="gradient-text-teal-purple">trabajamos</span>
              </>
            }
            subtitle="Un proceso estructurado, transparente y enfocado en resultados que garantiza entregas de calidad en tiempo y forma."
          />

          <div className="mt-16 relative">
            {/* Connecting line */}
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
                  {/* Step number */}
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

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/60 rounded-3xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Listo para comenzar?
            </h2>
            <p className="text-slate-400 mb-8">
              Cuéntanos tu proyecto y construyamos juntos la solución que necesitas.
            </p>
            <Button href="/contact" size="lg">
              Solicitar Cotización
              <ArrowRight size={18} />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

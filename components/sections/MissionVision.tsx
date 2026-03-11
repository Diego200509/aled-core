"use client";

import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function MissionVision() {
  return (
    <section className="py-24 bg-slate-900/50 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Quiénes Somos"
          title={
            <>
              Nuestro{" "}
              <span className="gradient-text">Propósito</span>
            </>
          }
          subtitle="Cada proyecto que construimos está guiado por valores sólidos y una visión clara del futuro del software."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="gradient-border group"
          >
            <div className="relative bg-slate-900/80 rounded-2xl p-8 h-full border border-slate-800/60 hover:border-transparent transition-all duration-300 backdrop-blur-sm">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border border-cyan-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target size={24} className="text-cyan-400" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">Nuestra Misión</h3>
              <p className="text-slate-400 leading-relaxed text-base">
                Diseñar y desarrollar soluciones de software que transformen la manera en que
                las empresas operan, comunican y crecen. Nos comprometemos a entregar
                productos tecnológicos de alta calidad que generen impacto real y medible
                para nuestros clientes.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex-1 h-0.5 bg-gradient-to-r from-cyan-500/60 to-transparent rounded-full" />
                <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">
                  Nuestro Motor
                </span>
              </div>

              {/* Key Points */}
              <ul className="mt-5 space-y-2">
                {[
                  "Calidad sobre cantidad, siempre",
                  "Enfoque en resultados medibles",
                  "Relaciones duraderas con nuestros clientes",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="gradient-border group"
          >
            <div className="relative bg-slate-900/80 rounded-2xl p-8 h-full border border-slate-800/60 hover:border-transparent transition-all duration-300 backdrop-blur-sm">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/20 to-violet-600/10 border border-violet-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Eye size={24} className="text-violet-400" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">Nuestra Visión</h3>
              <p className="text-slate-400 leading-relaxed text-base">
                Convertirnos en el socio tecnológico de referencia para empresas en
                Latinoamérica que buscan escalar con software confiable, moderno y bien
                construido. Aspiramos a ser reconocidos por la excelencia técnica, la
                innovación constante y el acompañamiento genuino a nuestros clientes.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex-1 h-0.5 bg-gradient-to-r from-violet-500/60 to-transparent rounded-full" />
                <span className="text-violet-400 text-xs font-semibold tracking-widest uppercase">
                  Hacia el Futuro
                </span>
              </div>

              {/* Key Points */}
              <ul className="mt-5 space-y-2">
                {[
                  "Referentes en desarrollo de software en LATAM",
                  "Innovación continua en cada proyecto",
                  "Impacto positivo en el ecosistema tech regional",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

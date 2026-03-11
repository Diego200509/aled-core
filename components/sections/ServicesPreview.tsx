"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Smartphone,
  Server,
  Cloud,
  Palette,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const iconMap: Record<string, React.ElementType> = {
  Monitor,
  Smartphone,
  Server,
  Cloud,
  Palette,
  Lightbulb,
};

const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  teal: {
    bg: "from-cyan-500/20 to-cyan-600/10",
    text: "text-cyan-400",
    border: "border-cyan-500/20",
    glow: "group-hover:shadow-cyan-500/20",
  },
  purple: {
    bg: "from-violet-500/20 to-violet-600/10",
    text: "text-violet-400",
    border: "border-violet-500/20",
    glow: "group-hover:shadow-violet-500/20",
  },
  blue: {
    bg: "from-blue-500/20 to-blue-600/10",
    text: "text-blue-400",
    border: "border-blue-500/20",
    glow: "group-hover:shadow-blue-500/20",
  },
  orange: {
    bg: "from-orange-500/20 to-orange-600/10",
    text: "text-orange-400",
    border: "border-orange-500/20",
    glow: "group-hover:shadow-orange-500/20",
  },
};

export default function ServicesPreview() {
  const preview = services.slice(0, 6);

  return (
    <section className="py-24 bg-slate-900/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Lo que hacemos"
          title={
            <>
              Nuestros{" "}
              <span className="gradient-text">Servicios</span>
            </>
          }
          subtitle="Cubrimos el ciclo completo del desarrollo de software, desde la concepción hasta el mantenimiento en producción."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {preview.map((service, index) => {
            const Icon = iconMap[service.icon] || Monitor;
            const colors = colorMap[service.color] || colorMap.teal;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative bg-slate-900/80 border border-slate-800/60 rounded-2xl p-6 hover:border-slate-700/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${colors.glow} cursor-pointer backdrop-blur-sm`}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${colors.bg} border ${colors.border} mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={22} className={colors.text} />
                </div>

                <h3 className="text-lg font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Benefits */}
                <ul className="space-y-1.5 mb-6">
                  {service.benefits.slice(0, 2).map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-xs text-slate-500"
                    >
                      <span className={`mt-1 w-1 h-1 rounded-full ${colors.text} flex-shrink-0 opacity-80`} style={{ background: "currentColor" }} />
                      {benefit}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <div
                  className={`flex items-center gap-1.5 text-xs font-medium ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                >
                  <span>Ver más</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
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
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-slate-700/60 text-slate-300 font-medium hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300 group hover:scale-105"
          >
            Ver todos los servicios
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

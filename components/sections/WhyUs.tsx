"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Users, TrendingUp, Headphones, Globe } from "lucide-react";
import { whyUsItems } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const iconMap: Record<string, React.ElementType> = {
  Zap,
  Shield,
  Users,
  TrendingUp,
  Headphones,
  Globe,
};

const gradients = [
  "from-cyan-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-orange-500 to-red-500",
  "from-cyan-400 to-teal-500",
  "from-violet-400 to-indigo-500",
  "from-orange-400 to-yellow-500",
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-slate-900/40 relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="¿Por qué elegirnos?"
          title={
            <>
              Nuestro{" "}
              <span className="gradient-text-teal-purple">Diferencial</span>
            </>
          }
          subtitle="Entendemos que elegir un socio tecnológico es una decisión importante. Esto es lo que nos distingue."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUsItems.map((item, index) => {
            const Icon = iconMap[item.icon] || Zap;
            const gradient = gradients[index % gradients.length];

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative p-6 bg-slate-900/60 rounded-2xl border border-slate-800/60 hover:border-slate-700/80 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm"
              >
                {/* Gradient number */}
                <span
                  className={`absolute top-5 right-5 text-5xl font-black bg-gradient-to-br ${gradient} bg-clip-text text-transparent opacity-10 group-hover:opacity-20 transition-opacity`}
                >
                  {(index + 1).toString().padStart(2, "0")}
                </span>

                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <Icon size={22} className="text-white" />
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

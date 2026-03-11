"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, CheckCircle, Zap, Globe, TrendingUp } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const feedItems = [
  { icon: CheckCircle, text: "App móvil desplegada en producción", time: "hace 2 min", color: "text-cyan-400" },
  { icon: Zap, text: "API REST optimizada — latencia ↓ 40%", time: "hace 8 min", color: "text-violet-400" },
  { icon: Globe, text: "Nuevo cliente onboarding completado", time: "hace 15 min", color: "text-orange-400" },
  { icon: TrendingUp, text: "Deploy exitoso en AWS — 0 errores", time: "hace 22 min", color: "text-cyan-400" },
  { icon: CheckCircle, text: "Tests unitarios pasados: 148/148", time: "hace 30 min", color: "text-green-400" },
];

const metrics = [
  { label: "Proyectos activos", value: "12", suffix: "", color: "from-cyan-500 to-teal-600" },
  { label: "Uptime del sistema", value: "99.9", suffix: "%", color: "from-violet-500 to-purple-600" },
  { label: "Satisfacción cliente", value: "100", suffix: "%", color: "from-orange-500 to-amber-500" },
];

const techStack = ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "Docker", "AWS"];

const projects = [
  { name: "NexShop E-Commerce", pct: 92, color: "from-cyan-500 to-teal-600" },
  { name: "CoreMetrics SaaS", pct: 67, color: "from-violet-500 to-purple-600" },
  { name: "VitalSync App", pct: 41, color: "from-orange-500 to-amber-500" },
];

export default function Hero() {
  const [feedIndex, setFeedIndex] = useState(0);

  // Cycle through feed items
  useEffect(() => {
    const id = setInterval(() => setFeedIndex((i) => (i + 1) % feedItems.length), 2500);
    return () => clearInterval(id);
  }, []);

  // Which 3 items to show (window of 3)
  const visible = [0, 1, 2].map((offset) => feedItems[(feedIndex + offset) % feedItems.length]);

  return (
    <section className="relative flex flex-col min-h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950/30 to-slate-950" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl animate-blob" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-violet-500/10 blur-3xl animate-blob" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
      </div>
      <div className="absolute inset-0 dot-pattern opacity-30" />

      {/* Main content — grows to fill, leaves room for Explorar */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full items-center">

          {/* ── LEFT ── */}
          <div className="flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-300 text-xs font-medium mb-6 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Soluciones de Software Empresarial
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4"
            >
              <span className="text-white">Aled</span>
              <span className="gradient-text-purple-orange">Core</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-xl sm:text-2xl font-light text-slate-400 mb-3 leading-relaxed"
            >
              Construimos el software que{" "}
              <span className="text-white font-medium">impulsa tu negocio</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-sm text-slate-500 mb-8 leading-relaxed"
            >
              Desarrollo web full stack, aplicaciones móviles, APIs robustas y soluciones
              cloud. Tecnología de nivel empresarial para startups en crecimiento.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-start gap-3 mb-10"
            >
              <Link href="/services" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 shadow-xl shadow-cyan-500/25 hover:scale-105 group">
                Ver Servicios <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/projects" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-white font-semibold hover:bg-slate-700/80 transition-all duration-300 backdrop-blur-sm hover:scale-105">
                Ver Proyectos
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-orange-500/40 text-orange-400 font-semibold hover:bg-orange-500/10 hover:border-orange-400 transition-all duration-300 hover:scale-105">
                Contáctanos
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="flex gap-8 pt-5 border-t border-slate-800/60"
            >
              {[
                { number: "20+", label: "Proyectos" },
                { number: "10+", label: "Tecnologías" },
                { number: "100%", label: "Satisfacción" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-0.5">
                  <span className="text-2xl font-bold gradient-text-teal-purple">{s.number}</span>
                  <span className="text-slate-500 text-xs">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: animated dashboard ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:flex flex-col gap-3"
          >
            {/* Metric cards — pulse animation */}
            <div className="grid grid-cols-3 gap-3">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                  className="relative p-4 bg-slate-900/80 border border-slate-800/60 rounded-2xl backdrop-blur-sm overflow-hidden"
                >
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${m.color}`} />
                  <p className="text-slate-500 text-[10px] uppercase tracking-wider mb-1">{m.label}</p>
                  <motion.p
                    className="text-white text-xl font-bold"
                    animate={{ opacity: [1, 0.6, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.8 }}
                  >
                    {m.value}{m.suffix}
                  </motion.p>
                  <motion.div
                    className={`mt-1.5 h-0.5 rounded-full bg-gradient-to-r ${m.color}`}
                    animate={{ scaleX: [0.4, 1, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.8, ease: "easeInOut" }}
                    style={{ originX: 0 }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Live activity feed — items scroll in */}
            <div className="bg-slate-900/80 border border-slate-800/60 rounded-2xl backdrop-blur-sm overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-800/60 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-[11px] text-slate-500 font-mono">activity_feed.log</span>
                <motion.span
                  className="w-2 h-2 rounded-full bg-green-400"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
              <div className="p-3 space-y-1 h-[108px] overflow-hidden">
                <AnimatePresence mode="popLayout">
                  {visible.map((item) => (
                    <motion.div
                      key={item.text}
                      initial={{ opacity: 0, y: -18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 18 }}
                      transition={{ duration: 0.4 }}
                      className="flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-slate-800/40 transition-colors"
                    >
                      <item.icon size={13} className={item.color} />
                      <span className="text-slate-300 text-xs flex-1 truncate">{item.text}</span>
                      <span className="text-slate-600 text-[10px] shrink-0">{item.time}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Tech stack pills — shimmer loop */}
            <div className="bg-slate-900/80 border border-slate-800/60 rounded-2xl p-3.5 backdrop-blur-sm">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2.5">Stack tecnológico</p>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700/60 text-slate-300 text-xs font-medium cursor-default"
                    animate={{ borderColor: ["rgba(100,116,139,0.4)", "rgba(6,182,212,0.5)", "rgba(100,116,139,0.4)"] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Progress bars — loop fill animation */}
            <div className="bg-slate-900/80 border border-slate-800/60 rounded-2xl p-3.5 backdrop-blur-sm">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-3">Proyectos en curso</p>
              <div className="space-y-3">
                {projects.map((p, i) => (
                  <div key={p.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400 text-[11px]">{p.name}</span>
                      <motion.span
                        className="text-slate-500 text-[11px] font-mono"
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.6 }}
                      >
                        {p.pct}%
                      </motion.span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${p.color}`}
                        animate={{ scaleX: [p.pct / 100, p.pct / 100 - 0.06, p.pct / 100] }}
                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" }}
                        style={{ originX: 0 }}
                        initial={{ scaleX: p.pct / 100 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — always at bottom, never overlaps content */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="relative z-10 pb-6 flex flex-col items-center gap-1.5 text-slate-500"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Explorar</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}

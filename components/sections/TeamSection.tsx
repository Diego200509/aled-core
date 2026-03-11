"use client";

import { motion } from "framer-motion";
import { Github, Globe, User } from "lucide-react";
import { team } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const roleGradients: Record<string, string> = {
  "Lead Full Stack Developer": "from-cyan-500 to-blue-600",
  "Frontend Engineer & UI Designer": "from-violet-500 to-purple-600",
  "Backend Developer & DevOps": "from-orange-500 to-red-500",
  "Mobile Developer & QA": "from-cyan-400 to-teal-500",
};

export default function TeamSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-violet-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="El equipo"
          title={
            <>
              Las personas{" "}
              <span className="gradient-text">detrás del código</span>
            </>
          }
          subtitle="Un equipo apasionado, multidisciplinario y comprometido con la excelencia técnica y el impacto real."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => {
            const gradient = roleGradients[member.role] || "from-cyan-500 to-blue-600";

            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group flex flex-col items-center text-center bg-slate-900/80 border border-slate-800/60 rounded-2xl p-6 hover:border-slate-700/80 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 backdrop-blur-sm"
              >
                {/* Avatar */}
                <div className="relative mb-5">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <User size={32} className="text-white" />
                  </div>
                  <div
                    className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-300 -z-10`}
                  />
                </div>

                {/* Info */}
                <h3 className="text-base font-bold text-white mb-1">{member.name}</h3>
                <p
                  className={`text-xs font-semibold bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-3 uppercase tracking-wide`}
                >
                  {member.role}
                </p>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                  {member.description}
                </p>

                {/* Links */}
                <div className="flex items-center gap-3">
                  <a
                    href={member.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700/60 hover:border-slate-600 text-slate-400 hover:text-white transition-all duration-200 text-xs font-medium"
                  >
                    <Github size={13} />
                    GitHub
                  </a>
                  <a
                    href={member.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r ${gradient} text-white text-xs font-medium hover:opacity-90 transition-opacity shadow-md`}
                  >
                    <Globe size={13} />
                    Portfolio
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

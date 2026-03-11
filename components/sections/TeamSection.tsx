"use client";

import { motion } from "framer-motion";
import { Github, Globe } from "lucide-react";
import Image from "next/image";
import { team } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const roleGradients: Record<string, string> = {
  "Backend Developer":    "from-orange-500 to-red-500",
  "Frontend Developer":   "from-violet-500 to-purple-600",
  "DevOps Engineer":      "from-cyan-400 to-teal-500",
  "Full Stack Developer": "from-cyan-500 to-blue-600",
};

export default function TeamSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-violet-500/5 blur-3xl pointer-events-none" />
      <div className="absolute right-0 top-1/3 w-80 h-80 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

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

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, index) => {
            const gradient = roleGradients[member.role] || "from-cyan-500 to-blue-600";

            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group relative flex flex-col bg-slate-900/80 border border-slate-800/60 rounded-2xl overflow-hidden hover:border-slate-700/60 hover:-translate-y-1.5 transition-all duration-300 hover:shadow-2xl hover:shadow-black/50 backdrop-blur-sm"
              >
                {/* Top gradient bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Photo section */}
                <div className="relative pt-6 pb-2 flex flex-col items-center">
                  {/* Avatar with ring */}
                  <div className="relative w-28 h-28 rounded-xl overflow-hidden ring-2 ring-slate-700/60 group-hover:ring-slate-600/80 transition-all duration-300 shadow-lg">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Glow behind avatar on hover */}
                  <div className={`absolute top-4 w-28 h-28 rounded-xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 px-5 pt-3 pb-5">
                  {/* Name & Role */}
                  <div className="text-center mb-3">
                    <h3 className="text-base font-bold text-white mb-0.5">{member.name}</h3>
                    <p className={`text-[11px] font-semibold bg-gradient-to-r ${gradient} bg-clip-text text-transparent uppercase tracking-widest`}>
                      {member.role}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-xs leading-relaxed text-center mb-4">
                    {member.description}
                  </p>

                  {/* Tech Skills pills */}
                  <div className="flex flex-wrap justify-center gap-1.5 mb-5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/50 text-slate-300 text-[10px] font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Spacer */}
                  <div className="flex-1" />

                  {/* Links — full-width at bottom */}
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700/60 hover:border-slate-600 text-slate-400 hover:text-white transition-all duration-200 text-[11px] font-medium"
                    >
                      <Github size={12} />
                      GitHub
                    </a>
                    <a
                      href={member.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gradient-to-r ${gradient} text-white text-[11px] font-medium hover:opacity-90 transition-opacity shadow-md`}
                    >
                      <Globe size={12} />
                      Portfolio
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { technologies } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const techColors: Record<string, string> = {
  "Next.js": "text-white",
  React: "text-cyan-400",
  TypeScript: "text-blue-400",
  "Tailwind CSS": "text-cyan-300",
  "Node.js": "text-green-400",
  PostgreSQL: "text-blue-500",
  MongoDB: "text-green-500",
  Docker: "text-blue-400",
  Git: "text-orange-400",
  AWS: "text-yellow-400",
  Figma: "text-pink-400",
  Prisma: "text-slate-300",
  Redis: "text-red-400",
  GraphQL: "text-pink-500",
  "Vue.js": "text-emerald-400",
  Python: "text-yellow-300",
  Vercel: "text-white",
  Firebase: "text-yellow-400",
};

function TechPill({ name, icon }: { name: string; icon: string }) {
  const color = techColors[name] || "text-slate-300";
  return (
    <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-800/60 border border-slate-700/40 hover:border-slate-600/60 transition-colors flex-shrink-0 group hover:bg-slate-800/90">
      <span className={`text-lg ${color} transition-transform group-hover:scale-110 duration-300`}>
        {icon}
      </span>
      <span className="text-slate-300 text-sm font-medium whitespace-nowrap">{name}</span>
    </div>
  );
}

export default function TechCarousel() {
  const firstRow = technologies.slice(0, 9);
  const secondRow = technologies.slice(9);

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <SectionHeader
          eyebrow="Stack Tecnológico"
          title={
            <>
              Tecnologías que{" "}
              <span className="gradient-text-teal-purple">dominamos</span>
            </>
          }
          subtitle="Trabajamos con las herramientas más modernas y demandadas del mercado para construir soluciones robustas."
        />
      </div>

      {/* Row 1 — left to right */}
      <div className="relative mb-4">
        <div className="flex gap-4 animate-marquee w-max">
          {[...firstRow, ...firstRow].map((tech, i) => (
            <TechPill key={`row1-${i}`} name={tech.name} icon={tech.icon} />
          ))}
        </div>
        {/* Edge fades */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none z-10" />
      </div>

      {/* Row 2 — right to left */}
      <div className="relative">
        <div className="flex gap-4 animate-marquee-reverse w-max">
          {[...secondRow, ...secondRow].map((tech, i) => (
            <TechPill key={`row2-${i}`} name={tech.name} icon={tech.icon} />
          ))}
        </div>
        {/* Edge fades */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}

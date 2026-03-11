"use client";

import { motion } from "framer-motion";
import { Github, Globe, User, Heart, Zap, Shield, Target } from "lucide-react";
import { team } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const values = [
  {
    icon: Heart,
    title: "Pasión por el código",
    description:
      "No solo escribimos software — nos apasiona construir soluciones que resuelvan problemas reales y generen impacto en las personas.",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    icon: Shield,
    title: "Calidad ante todo",
    description:
      "Cada línea de código que entregamos ha pasado por revisión, pruebas y estándares de calidad que garantizan un producto sólido.",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: Zap,
    title: "Innovación continua",
    description:
      "Nos mantenemos al día con las últimas tecnologías y mejores prácticas para ofrecer siempre soluciones modernas y eficientes.",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    icon: Target,
    title: "Foco en resultados",
    description:
      "Medimos nuestro éxito por el impacto que generamos en tu negocio, no solo por las líneas de código entregadas.",
    gradient: "from-violet-500 to-purple-700",
  },
];

const roleGradients: Record<string, string> = {
  "Lead Full Stack Developer": "from-cyan-500 to-blue-600",
  "Frontend Engineer & UI Designer": "from-violet-500 to-purple-600",
  "Backend Developer & DevOps": "from-orange-500 to-red-500",
  "Mobile Developer & QA": "from-cyan-400 to-teal-500",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-20">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950/20 to-slate-950" />
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-violet-500/8 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Sobre Nosotros"
            title={
              <>
                El equipo detrás de{" "}
                <span className="gradient-text">Aled Core</span>
              </>
            }
            subtitle="Somos un equipo apasionado de desarrolladores y diseñadores comprometidos con la excelencia técnica y el impacto real en los negocios de nuestros clientes."
          />
        </div>
      </section>

      {/* Story */}
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">
                Nuestra{" "}
                <span className="gradient-text-teal-purple">historia</span>
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  Aled Core nació de la unión de cuatro desarrolladores con una visión
                  compartida: construir software de calidad empresarial accesible para
                  empresas en crecimiento en Latinoamérica.
                </p>
                <p>
                  Fundada en Colombia, nuestra experiencia abarca desde startups en
                  etapas tempranas hasta empresas consolidadas que necesitan modernizar
                  su infraestructura tecnológica.
                </p>
                <p>
                  Trabajamos con metodologías ágiles, con un enfoque en la
                  comunicación transparente, entregas iterativas y un compromiso
                  genuino con los objetivos de cada cliente.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { number: "2022", label: "Año de fundación" },
                { number: "20+", label: "Proyectos entregados" },
                { number: "4", label: "Expertos en el equipo" },
                { number: "3", label: "Países atendidos" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 bg-slate-900/80 border border-slate-800/60 rounded-2xl text-center hover:border-slate-700 transition-colors"
                >
                  <div className="text-3xl font-black gradient-text mb-2">{stat.number}</div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-900/40 relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Lo que nos mueve"
            title={
              <>
                Nuestros{" "}
                <span className="gradient-text">Valores</span>
              </>
            }
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 bg-slate-900/80 border border-slate-800/60 rounded-2xl hover:border-slate-700 transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <value.icon size={24} className="text-white" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{value.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="El equipo"
            title={
              <>
                Las personas{" "}
                <span className="gradient-text-teal-purple">detrás del código</span>
              </>
            }
            subtitle="Cada uno aporta una perspectiva única y una especialización profunda que nos permite entregar proyectos completos y de alta calidad."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => {
              const gradient = roleGradients[member.role] || "from-cyan-500 to-blue-600";

              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group flex flex-col items-center text-center bg-slate-900/80 border border-slate-800/60 rounded-2xl p-7 hover:border-slate-700/80 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 backdrop-blur-sm"
                >
                  {/* Avatar */}
                  <div className="relative mb-5">
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <User size={32} className="text-white" />
                    </div>
                  </div>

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
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700/60 hover:border-slate-600 text-slate-400 hover:text-white transition-all text-xs font-medium"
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
    </div>
  );
}

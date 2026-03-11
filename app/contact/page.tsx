"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, MessageCircle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TeamSection from "@/components/sections/TeamSection";

export default function ContactPage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-20">
      {/* Team — primero */}
      <TeamSection />

      {/* Header — debajo del equipo */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-teal-950/20 to-slate-950" />
        <div className="absolute inset-0 dot-pattern opacity-30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Hablemos"
            title={
              <>
                ¿Cómo podemos{" "}
                <span className="gradient-text">ayudarte?</span>
              </>
            }
            subtitle="Cuéntanos tu proyecto o idea. Nuestro equipo evaluará tu caso y responderá con una propuesta en menos de 24 horas."
          />
        </div>
      </section>

      <section className="pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: Mail,
                title: "Email",
                value: "contacto@aledcore.dev",
                href: "mailto:contacto@aledcore.dev",
                gradient: "from-cyan-500 to-blue-600",
                desc: "Respuesta en 24h",
              },
              {
                icon: Phone,
                title: "Teléfono / WhatsApp",
                value: "+593 97 914 0465",
                href: "https://wa.me/593979140465?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20los%20servicios%20de%20Aled%20Core.%20%C2%BFPodr%C3%ADan%20ayudarme%3F",
                gradient: "from-violet-500 to-purple-600",
                desc: "Lun–Vie, 8am–6pm ECT",
              },
              {
                icon: MapPin,
                title: "Ubicación",
                value: "Ambato — Ecuador",
                href: "#",
                gradient: "from-orange-500 to-red-500",
                desc: "Trabajo remoto global",
              },
            ].map((item, i) => (
              <motion.a
                key={item.title}
                href={item.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-6 bg-slate-900/80 border border-slate-800/60 rounded-2xl hover:border-slate-700 transition-all duration-300 hover:-translate-y-1 group backdrop-blur-sm"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <item.icon size={20} className="text-white" />
                </div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">
                  {item.title}
                </p>
                <p className="text-white font-semibold text-sm mb-1">{item.value}</p>
                <p className="text-slate-500 text-xs">{item.desc}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Extras */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Sidebar Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 flex flex-col gap-5"
            >
              {/* Availability */}
              <div className="p-5 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-2xl border border-cyan-500/20">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <Clock size={14} className="text-green-400" />
                  <span className="text-sm font-semibold text-green-400">Disponibles</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Lunes a Viernes, 8am – 6pm ECT. Respondemos todas las consultas en
                  menos de 24 horas hábiles.
                </p>
              </div>

              {/* What to expect */}
              <div className="p-6 bg-slate-900/80 border border-slate-800/60 rounded-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <MessageCircle size={18} className="text-violet-400" />
                  <h3 className="text-base font-bold text-white">¿Qué ocurre después?</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    { step: "1", text: "Revisamos tu mensaje y analizamos el proyecto." },
                    { step: "2", text: "Te agendamos una videollamada de 30 min sin costo." },
                    { step: "3", text: "Preparamos una propuesta detallada y un presupuesto." },
                  ].map((item) => (
                    <li key={item.step} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shadow">
                        {item.step}
                      </span>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <form
                onSubmit={handleSubmit}
                className="bg-slate-900/80 border border-slate-800/60 rounded-2xl p-8 backdrop-blur-sm space-y-5"
              >
                <h3 className="text-xl font-bold text-white mb-6">Envíanos un mensaje</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { id: "name", label: "Nombre completo", placeholder: "Tu nombre", type: "text" },
                    { id: "email", label: "Correo electrónico", placeholder: "tu@empresa.com", type: "email" },
                  ].map((field) => (
                    <div key={field.id}>
                      <label htmlFor={field.id} className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        required
                        className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                      Teléfono (opcional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+593 97 914 0465"
                      className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                      Presupuesto estimado
                    </label>
                    <select
                      id="budget"
                      className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-slate-300 text-sm focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all appearance-none"
                    >
                      <option value="">Selecciona un rango</option>
                      <option value="small">Menos de $5,000 USD</option>
                      <option value="medium">$5,000 – $15,000 USD</option>
                      <option value="large">$15,000 – $50,000 USD</option>
                      <option value="enterprise">Más de $50,000 USD</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                    Servicio de interés
                  </label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-slate-300 text-sm focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all appearance-none"
                  >
                    <option value="">¿En qué podemos ayudarte?</option>
                    <option value="web">Desarrollo Web Full Stack</option>
                    <option value="mobile">Aplicaciones Móviles</option>
                    <option value="backend">Backend & APIs</option>
                    <option value="cloud">Cloud & DevOps</option>
                    <option value="design">Diseño UI/UX</option>
                    <option value="consulting">Consultoría Técnica</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                    Descripción del proyecto
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Descríbenos tu proyecto: objetivos, funcionalidades clave, plazos y cualquier detalle relevante..."
                    required
                    className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending || sent}
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-sm hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 disabled:opacity-70 hover:scale-[1.02] shadow-xl shadow-cyan-500/20"
                >
                  {sent ? (
                    <>
                      <CheckCircle size={18} />
                      ¡Mensaje enviado con éxito!
                    </>
                  ) : sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Enviar mensaje
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

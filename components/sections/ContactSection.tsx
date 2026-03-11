"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ContactSection() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "contacto@aledcore.dev",
      href: "mailto:contacto@aledcore.dev",
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      icon: Phone,
      label: "Teléfono / WhatsApp",
      value: "+593 97 914 0465",
      href: "https://wa.me/593979140465?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20los%20servicios%20de%20Aled%20Core.%20%C2%BFPodr%C3%ADan%20ayudarme%3F",
      gradient: "from-violet-500 to-purple-600",
    },
    {
      icon: MapPin,
      label: "Ubicación",
      value: "Ambato — Ecuador",
      href: "#",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section className="py-24 bg-slate-900/40 relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Hablemos"
          title={
            <>
              ¿Tienes un{" "}
              <span className="gradient-text">proyecto en mente?</span>
            </>
          }
          subtitle="Cuéntanos de tu idea o necesidad. Nuestro equipo responderá en menos de 24 horas."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="p-6 bg-slate-900/80 rounded-2xl border border-slate-800/60 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white mb-2">Información de Contacto</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Estamos disponibles para escucharte y evaluar cómo podemos ayudarte a hacer
                realidad tu próximo proyecto tecnológico.
              </p>

              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex items-center gap-4 group"
                  >
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}
                    >
                      <info.icon size={17} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">{info.label}</p>
                      <p className="text-sm text-slate-300 group-hover:text-white transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="p-5 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 rounded-2xl border border-cyan-500/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-semibold text-green-400">Disponibles ahora</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Respondemos en menos de 24 horas hábiles. Trabajamos Lunes a Viernes, 8am – 6pm COT.
              </p>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-slate-900/80 border border-slate-800/60 rounded-2xl p-8 backdrop-blur-sm space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { id: "name", label: "Nombre", placeholder: "Tu nombre completo", type: "text" },
                  { id: "email", label: "Email", placeholder: "tu@empresa.com", type: "email" },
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
                      className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-200"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label htmlFor="company" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                  Empresa (opcional)
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Nombre de tu empresa"
                  className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                  Tipo de servicio
                </label>
                <select
                  id="service"
                  className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-slate-300 text-sm focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-200 appearance-none"
                >
                  <option value="">Selecciona un servicio</option>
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
                  Cuéntanos sobre tu proyecto
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Describe tu proyecto, objetivos y cualquier detalle relevante..."
                  required
                  className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/60 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending || sent}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-sm hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.02] shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/30"
              >
                {sent ? (
                  <>
                    <CheckCircle size={18} />
                    ¡Mensaje enviado!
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
  );
}

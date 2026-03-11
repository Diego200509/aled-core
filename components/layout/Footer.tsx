import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Twitter, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

const footerLinks = {
  company: [
    { label: "Inicio", href: "/" },
    { label: "Nosotros", href: "/about" },
    { label: "Servicios", href: "/services" },
    { label: "Proyectos", href: "/projects" },
  ],
  services: [
    { label: "Desarrollo Web", href: "/services#web" },
    { label: "Apps Móviles", href: "/services#mobile" },
    { label: "Backend & APIs", href: "/services#backend" },
    { label: "Cloud & DevOps", href: "/services#cloud" },
  ],
  resources: [
    { label: "Contacto", href: "/contact" },
    { label: "Blog", href: "#" },
    { label: "GitHub", href: "https://github.com/aled-core" },
    { label: "Portafolio", href: "/projects" },
  ],
};

const socialLinks = [
  { icon: Github, href: "https://github.com/aled-core", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Mail, href: "mailto:contacto@aledcore.dev", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/60">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-5 group">
              <div className="relative flex-shrink-0 w-12 h-12 overflow-hidden">
                <Image
                  src="/logoAledCore.png"
                  alt="Aled Core"
                  width={64}
                  height={64}
                  className="absolute inset-0 w-full h-full object-contain scale-[1.35] group-hover:scale-[1.45] transition-transform duration-300"
                />
              </div>
              <span className="text-lg font-bold tracking-tight leading-none -ml-0.5 -translate-y-1">
                <span className="text-blue-400 group-hover:text-cyan-300 transition-colors duration-300">Aled</span>
                <span className="text-orange-400 group-hover:text-amber-300 transition-colors duration-300">Core</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Transformamos ideas en soluciones digitales de alto impacto. Desarrollamos
              software que impulsa el crecimiento de tu negocio con tecnología de punta.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a
                href="mailto:contacto@aledcore.dev"
                className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors text-sm group"
              >
                <Mail size={15} className="text-cyan-500 flex-shrink-0" />
                contacto@aledcore.dev
              </a>
              <a
                href="https://wa.me/593979140465?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20los%20servicios%20de%20Aled%20Core.%20%C2%BFPodr%C3%ADan%20ayudarme%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-400 hover:text-violet-400 transition-colors text-sm group"
              >
                <Phone size={15} className="text-violet-500 flex-shrink-0" />
                +593 97 914 0465
              </a>
              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <MapPin size={15} className="text-orange-500 flex-shrink-0" />
                Ambato — Ecuador
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200 hover:scale-110 hover:shadow-lg"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {[
            { title: "Empresa", links: footerLinks.company },
            { title: "Servicios", links: footerLinks.services },
            { title: "Recursos", links: footerLinks.resources },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm mb-5 tracking-wider uppercase">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      {link.href.startsWith("http") && (
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-slate-500 text-xs">
              © {new Date().getFullYear()} Aled Core. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
                Política de Privacidad
              </Link>
              <Link href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">
                Términos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

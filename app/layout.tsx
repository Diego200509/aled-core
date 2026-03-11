import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Aled Core — Soluciones de Software Empresarial",
    template: "%s | Aled Core",
  },
  description:
    "Desarrollamos software de alta calidad: aplicaciones web, móviles, APIs y soluciones cloud para empresas que buscan escalar con tecnología confiable.",
  keywords: [
    "desarrollo web",
    "software empresarial",
    "Next.js",
    "React",
    "TypeScript",
    "Colombia",
    "Latinoamérica",
    "aplicaciones móviles",
    "backend",
    "API",
  ],
  authors: [{ name: "Aled Core", url: "https://aledcore.dev" }],
  creator: "Aled Core",
  icons: {
    icon: "/logoAledCore.png",
    apple: "/logoAledCore.png",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "Aled Core",
    title: "Aled Core — Soluciones de Software Empresarial",
    description:
      "Transformamos ideas en soluciones tecnológicas de alto impacto para empresas en crecimiento.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className={`${inter.className} bg-slate-950 text-white antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

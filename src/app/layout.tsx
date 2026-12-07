import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { empreendimento } from "@/content";
import { Rastreamento } from "@/components/Rastreamento";
import { RolagemSuave } from "@/components/RolagemSuave";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: empreendimento.seo.titulo,
  description: empreendimento.seo.descricao,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: empreendimento.nome,
    title: empreendimento.seo.titulo,
    description: empreendimento.seo.descricao,
    images: [{ url: "/og-diamond.jpg", width: 1200, height: 630, alt: "Perspectiva artística da fachada do Diamond Residencial" }],
  },
  twitter: { card: "summary_large_image", title: empreendimento.seo.titulo, description: empreendimento.seo.descricao, images: ["/og-diamond.jpg"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#273a93",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={dmSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} />
      </head>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-azul"
        >
          Ir para o conteúdo
        </a>
        {children}
        <RolagemSuave />
        <Rastreamento />
      </body>
    </html>
  );
}

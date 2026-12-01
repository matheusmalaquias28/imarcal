import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NoWidows } from "@/components/NoWidows";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TitleReveal } from "@/components/TitleReveal";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { address, contacts, site, socials } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "IMARCAL | Calcário e carbonato de cálcio para agro e indústria",
    template: "%s | IMARCAL",
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "IMARCAL",
    images: ["/images/real-unit-aerial.webp"],
  },
  icons: { icon: "/brand/imarcal-symbol-green.png", apple: "/brand/imarcal-symbol-green.png" },
};

export const viewport: Viewport = {
  themeColor: "#005949",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  legalName: site.registeredName,
  taxID: site.cnpj,
  alternateName: "IMARCAL",
  url: site.url,
  logo: `${site.url}/brand/imarcal-logo-green.png`,
  foundingDate: "2007",
  sameAs: socials.map((s) => s.href),
  numberOfEmployees: 180,
  address: {
    "@type": "PostalAddress",
    streetAddress: address.street,
    addressLocality: "Vargem Alta",
    addressRegion: "ES",
    postalCode: "29297-000",
    addressCountry: "BR",
  },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", areaServed: "BR", telephone: "+55-28-99922-5862", email: contacts.industria.emails[0] },
    { "@type": "ContactPoint", contactType: "sales", areaServed: "BR", telephone: "+55-28-99985-8779", email: contacts.agro.emails[0] },
    { "@type": "ContactPoint", contactType: "customer service", areaServed: "BR", telephone: "+55-28-3036-8132" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-svh bg-calcite text-ink">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-orange focus:px-4 focus:py-2 focus:text-forest-deep"
        >
          Pular para o conteúdo
        </a>
        <SmoothScroll />
        <TitleReveal />
        <NoWidows />
        <Header />
        <div id="conteudo">{children}</div>
        <Footer />
        <WhatsAppFloat />
        <div id="google_translate_element" hidden />
      </body>
    </html>
  );
}

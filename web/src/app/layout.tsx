import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";
import { Consent } from "@/components/Consent";
import { ContactDock } from "@/components/content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Povraćaj akcize na gorivo | Uslovi, iznos i REF-T za prevoznike",
    template: `%s | ${SITE.name}`,
  },
  description:
    "Proverite da li vaše preduzeće može da traži refakciju akcize za gorivo utrošeno u drumskom prevozu tereta ili prevozu za sopstvene potrebe.",
  manifest: "/site.webmanifest?v=2",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "32x32" },
      { url: "/favicon-16x16.png?v=2", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png?v=2", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "sr_RS",
    url: SITE.url,
    siteName: SITE.name,
    title: "Povraćaj akcize na gorivo | Uslovi, iznos i REF-T za prevoznike",
    description:
      "Proverite da li vaše preduzeće može da traži refakciju akcize za gorivo utrošeno u drumskom prevozu tereta ili prevozu za sopstvene potrebe.",
    images: [
      {
        url: "/og-image.png?v=2",
        width: 1200,
        height: 630,
        alt: "Povraćaj akcize na dizel za prevoznike u Srbiji",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png?v=2"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  areaServed: "RS",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Beograd",
    addressCountry: "RS",
  },
  description:
    "Provera prava i priprema zahteva za refakciju (povraćaj) akcize na gorivo utrošeno u drumskom prevozu tereta i prevozu za sopstvene potrebe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr" className="h-full antialiased">
      <body className="flex min-h-full flex-col pb-[calc(76px+env(safe-area-inset-bottom,0px))] font-sans">
        <a href="#sadrzaj" className="c-skip">
          Preskoči na sadržaj
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main id="sadrzaj" className="flex-1">{children}</main>
        <Footer />
        <ContactDock />
        <Consent />
      </body>
    </html>
  );
}

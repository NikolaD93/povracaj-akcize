import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageHero, JsonLd } from "@/components/content";
import { SITE, OG_IMAGE } from "@/lib/site";

const TITLE = "Kontakt | Provera prava na povraćaj akcize";
const DESCRIPTION =
  "Kontakt za proveru mogućnosti refakcije akcize za drumski prevoz tereta. Pošaljite osnovne podatke o delatnosti, vozilima i gorivu.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/kontakt/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/kontakt/", images: [OG_IMAGE] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://povracajakcize.rs/#org",
      name: "Povraćaj Akcize",
      url: "https://povracajakcize.rs/",
      contactPoint: { "@type": "ContactPoint", telephone: "+381658253253", contactType: "customer support" },
    },
    {
      "@type": "ContactPage",
      "@id": "https://povracajakcize.rs/kontakt/#webpage",
      url: "https://povracajakcize.rs/kontakt/",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "sr-RS",
    },
  ],
};

export default function KontaktPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Vodič za Srbiju · Transport i akcize"
        title="Pošaljite upit za proveru prava"
        crumb="Pošaljite upit za proveru prava"
      >
        U prvom upitu navedite koju vrstu prevoza obavljate, koliko vozila koristite i za koji period
        imate račune. Dokumenta sa ličnim podacima šaljite tek kada dogovorite bezbedan način dostave.
      </PageHero>
      <div className="c-main mx-auto w-full max-w-[1150px] px-[22px]">
        <div className="grid grid-cols-1 items-start gap-8 stack:grid-cols-[1.3fr_1fr]">
          <ContactForm />
          <section>
            <h2 className="mb-4 text-[clamp(1.5rem,3vw,2.1rem)]">Kontakt</h2>
            <p className="leading-[1.9]">
              Telefon:{" "}
              <a href={SITE.phoneHref} data-contact-channel="phone">
                {SITE.phone}
              </a>
              <br />
              E-pošta: <a href={SITE.emailHref}>{SITE.email}</a> /{" "}
              <a href="mailto:agencijaasteri@gmail.com">agencijaasteri@gmail.com</a>
              <br />
              Nebojša Stojmenović PR Agencija za poresko savetovanje „Asteri consulting“, Niš, Cara
              Dušana 54, lokal 111.
            </p>
            <p className="mt-4">
              Više o tome šta pripremiti pre razgovora: <Link href="/dokumentacija/">dokumentacija</Link>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

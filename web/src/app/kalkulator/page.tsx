import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Calculator } from "@/components/Calculator";
import { PageHero, PhoneCta, JsonLd } from "@/components/content";

export const metadata: Metadata = {
  title: { absolute: "Kalkulator refakcije akcize | Ručni obračun po periodu" },
  description: "Informativni kalkulator povraćaja akcize: unesite broj kvalifikovanih litara i proverenu stopu refakcije za konkretan period kupovine.",
  alternates: { canonical: "/kalkulator/" },
  openGraph: { title: "Kalkulator refakcije akcize | Ručni obračun po periodu", description: "Informativni kalkulator povraćaja akcize: unesite broj kvalifikovanih litara i proverenu stopu refakcije za konkretan period kupovine.", url: "/kalkulator/", images: [OG_IMAGE] },
};

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "Organization", "@id": "https://povracajakcize.rs/#org", "name": "Povraćaj Akcize", "url": "https://povracajakcize.rs/", "contactPoint": {"@type": "ContactPoint", "telephone": "+381658253253", "contactType": "customer support"}}, {"@type": "WebPage", "@id": "https://povracajakcize.rs/kalkulator/#webpage", "url": "https://povracajakcize.rs/kalkulator/", "name": "Kalkulator refakcije akcize | Ručni obračun po periodu", "description": "Informativni kalkulator povraćaja akcize: unesite broj kvalifikovanih litara i proverenu stopu refakcije za konkretan period kupovine.", "inLanguage": "sr-RS", "isPartOf": {"@id": "https://povracajakcize.rs/#website"}}, {"@type": "WebSite", "@id": "https://povracajakcize.rs/#website", "url": "https://povracajakcize.rs/", "name": "Povraćaj Akcize", "publisher": {"@id": "https://povracajakcize.rs/#org"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Početna", "item": "https://povracajakcize.rs/"}, {"@type": "ListItem", "position": 2, "name": "Kalkulator povraćaja akcize", "item": "https://povracajakcize.rs/kalkulator/"}]}]};

export default function KalkulatorPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow="Vodič za Srbiju · Transport i akcize" title="Kalkulator povraćaja akcize" crumb="Kalkulator povraćaja akcize">
        Unesite samo litre za koje imate dokumentaciju i stopu refakcije koju ste proverili za datum kupovine. Kalkulator ne proverava pravo i ne pretpostavlja aktuelnu stopu.
      </PageHero>
      <div className="c-main mx-auto w-full max-w-[1150px] px-[22px]">
        <Calculator /><section className="c-section"><h2>Zašto ne nudimo unapred unetu stopu?</h2><p>Iznos akcize može se promeniti usred kvartala, pa bi jedan unapred upisan broj dao netačan rezultat za deo računa. <Link href="/iznosi/">Pročitajte metod obračuna</Link> i proverite podatke u <a href="https://www.purs.gov.rs/lat/katalog-usluga.html?position=2">katalogu Poreske uprave</a>.</p></section><aside className="c-source"><strong>Provereni izvori:</strong> <a href="https://www.purs.gov.rs/lat/katalog-usluga.html?position=2">Katalog Poreske uprave — REF-T</a> · <a href="https://www.purs.gov.rs/odnosi-s-javnoscu/novosti/4608366/obavestenje-o-zameni-obrazaca-ref-g-i-ref-t.html">Novi obrasci REF-T i REF-G</a>. Datum provere: 2. decembar 2026. Pre predaje proverite važeći obrazac i iznos za datum nabavke.</aside><PhoneCta title={"Proverite da li ispunjavate uslove"} text={"Za početak su dovoljni vrsta prevoza, broj vozila i period za koji imate račune. Razgovor služi da utvrdimo koje dokaze treba proveriti."} />
      </div>
    </>
  );
}

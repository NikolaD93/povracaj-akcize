import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { PageHero, PhoneCta, JsonLd } from "@/components/content";

export const metadata: Metadata = {
  title: { absolute: "Iznos povraćaja akcize po litru: kako se računa" },
  description: "Kako izračunati refakciju akcize za dizel: datum kupovine, važeća akciza, iznos umanjenja, litri i promena stope usred kvartala.",
  alternates: { canonical: "/iznosi/" },
  openGraph: { title: "Iznos povraćaja akcize po litru: kako se računa", description: "Kako izračunati refakciju akcize za dizel: datum kupovine, važeća akciza, iznos umanjenja, litri i promena stope usred kvartala.", url: "/iznosi/", images: [OG_IMAGE] },
};

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "Organization", "@id": "https://povracajakcize.rs/#org", "name": "Povraćaj Akcize", "url": "https://povracajakcize.rs/", "contactPoint": {"@type": "ContactPoint", "telephone": "+381658253253", "contactType": "customer support"}}, {"@type": "WebPage", "@id": "https://povracajakcize.rs/iznosi/#webpage", "url": "https://povracajakcize.rs/iznosi/", "name": "Iznos povraćaja akcize po litru: kako se računa", "description": "Kako izračunati refakciju akcize za dizel: datum kupovine, važeća akciza, iznos umanjenja, litri i promena stope usred kvartala.", "inLanguage": "sr-RS", "isPartOf": {"@id": "https://povracajakcize.rs/#website"}}, {"@type": "WebSite", "@id": "https://povracajakcize.rs/#website", "url": "https://povracajakcize.rs/", "name": "Povraćaj Akcize", "publisher": {"@id": "https://povracajakcize.rs/#org"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Početna", "item": "https://povracajakcize.rs/"}, {"@type": "ListItem", "position": 2, "name": "Koliki je povraćaj akcize po litru?", "item": "https://povracajakcize.rs/iznosi/"}]}]};

export default function IznosiPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow="Vodič za Srbiju · Transport i akcize" title="Koliki je povraćaj akcize po litru?" crumb="Koliki je povraćaj akcize po litru?">
        Za transportni dizel ne postoji jedna trajna stopa povraćaja. Svaki račun treba vezati za period u kome je gorivo kupljeno i tada važeći propisani iznos.
      </PageHero>
      <div className="c-main mx-auto w-full max-w-[1150px] px-[22px]">
        <section className="c-section"><h2>Formula za radni obračun</h2><div className="c-formula">Kvalifikovani litri × (propisana akciza po litru − iznos do kojeg se akciza umanjuje za transport) = radna refakcija</div><p>Pre obračuna se proverava da li su litri zaista kvalifikovani. Broj 37,02 din/l može predstavljati iznos do kojeg se akciza umanjuje, pa ga ne treba automatski tretirati kao stopu povraćaja.</p></section><section className="c-section"><h2>Primer sa dva datuma</h2><p>Pretpostavimo da za jedan period imate 3.000 kvalifikovanih litara uz proverenu razliku od 18,51 din/l, a za drugi 2.000 litara uz proverenu razliku od 22,21 din/l. Radni zbir je 3.000 × 18,51 + 2.000 × 22,21 = 99.950 dinara. Brojevi služe da pokažu metod, ne predstavljaju današnje univerzalne stope.</p></section><section className="c-section"><h2>Šta proveriti pre nego što objavite iznos?</h2><p>Zabeležite datum početka i kraja važenja iznosa iz zvaničnog propisa, vrstu goriva, kategoriju namene i datum fiskalnog računa. Za ranije nabavke napravite zasebne redove. Ako izvor za pojedini period nije potvrđen, ne prikazujte rezultat kao konačan. <Link href="/kalkulator/">Otvorite kalkulator</Link> i unesite proverenu stopu.</p></section><section className="c-section"><h2>Kako postaviti tabelu za računanje?</h2><p>Napravite jedan red po računu ili po grupi računa sa istom stopom. Kolone neka budu datum kupovine, broj računa, dobavljač, registracija vozila, kvalifikovani litri, dokaz o plaćanju, propisana akciza, iznos do kojeg se umanjuje i izračunata razlika. Posebno sačuvajte izvor i datum provere propisa. Zbir po kvartalu računajte tek kada su sporni redovi označeni i izdvojeni.</p></section><section className="c-section"><h2>Zašto se iznos iz reklame razlikuje od rešenja?</h2><p>Reklama često koristi primer jedne stope i pretpostavlja da je svaka kupljena litra kvalifikovana. Stvarni zahtev može obuhvatiti više perioda, različite iznose akcize i samo deo dokumentovanih litara. Razlika može nastati i zato što su korišćene količine koje su već obuhvaćene ranijim zahtevom. Koristite radni proračun za odluku da li vredi prikupiti dokumente, a ne kao obećanje isplate.</p></section><aside className="c-source"><strong>Provereni izvori:</strong> <a href="https://www.purs.gov.rs/lat/katalog-usluga.html?position=2">Katalog Poreske uprave — REF-T</a> · <a href="https://www.purs.gov.rs/odnosi-s-javnoscu/novosti/4608366/obavestenje-o-zameni-obrazaca-ref-g-i-ref-t.html">Novi obrasci REF-T i REF-G</a>. Datum provere: 2. decembar 2026. Pre predaje proverite važeći obrazac i iznos za datum nabavke.</aside><PhoneCta title={"Proverite da li ispunjavate uslove"} text={"Za početak su dovoljni vrsta prevoza, broj vozila i period za koji imate račune. Razgovor služi da utvrdimo koje dokaze treba proveriti."} />
      </div>
    </>
  );
}

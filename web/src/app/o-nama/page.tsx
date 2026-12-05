import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { PageHero, PhoneCta, JsonLd } from "@/components/content";

export const metadata: Metadata = {
  title: { absolute: "O usluzi | Povraćaj Akcize" },
  description: "Saznajte šta obuhvata provera prava i priprema zahteva za refakciju akcize i kako izgleda saradnja sa prevoznikom.",
  alternates: { canonical: "/o-nama/" },
  openGraph: { title: "O usluzi | Povraćaj Akcize", description: "Saznajte šta obuhvata provera prava i priprema zahteva za refakciju akcize i kako izgleda saradnja sa prevoznikom.", url: "/o-nama/", images: [OG_IMAGE] },
};

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "Organization", "@id": "https://povracajakcize.rs/#org", "name": "Povraćaj Akcize", "url": "https://povracajakcize.rs/", "contactPoint": {"@type": "ContactPoint", "telephone": "+381658253253", "contactType": "customer support"}}, {"@type": "WebPage", "@id": "https://povracajakcize.rs/o-nama/#webpage", "url": "https://povracajakcize.rs/o-nama/", "name": "O usluzi | Povraćaj Akcize", "description": "Saznajte šta obuhvata provera prava i priprema zahteva za refakciju akcize i kako izgleda saradnja sa prevoznikom.", "inLanguage": "sr-RS", "isPartOf": {"@id": "https://povracajakcize.rs/#website"}}, {"@type": "WebSite", "@id": "https://povracajakcize.rs/#website", "url": "https://povracajakcize.rs/", "name": "Povraćaj Akcize", "publisher": {"@id": "https://povracajakcize.rs/#org"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Početna", "item": "https://povracajakcize.rs/"}, {"@type": "ListItem", "position": 2, "name": "Kako pomažemo pri refakciji akcize", "item": "https://povracajakcize.rs/o-nama/"}]}]};

export default function ONamaPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow="Vodič za Srbiju · Transport i akcize" title="Kako pomažemo pri refakciji akcize" crumb="Kako pomažemo pri refakciji akcize">
        Priprema zahteva počinje proverom pravnog osnova i evidencije, a završava se uredno popunjenim zahtevom i praćenjem odgovora nadležnog organa.
      </PageHero>
      <div className="c-main mx-auto w-full max-w-[1150px] px-[22px]">
        <section className="c-section"><h2>Šta obuhvata usluga?</h2><p>Usluga obuhvata analizu osnovne dokumentacije, status vozila, vrstu prevoza, analizu knjigovodstvene dokumentacije i procenu da li su uslovi za refakciju akcize ispunjeni. Naknadu i obim angažovanja potrebno je ugovoriti pre rada.</p></section><section className="c-section"><h2>Važna granica procene</h2><p>Preliminarna procena ne garantuje da će Poreska uprava odobriti zahtev u celosti, delimično ili ga odbiti, ali naša procena ispunjenosti uslova za refakciju akcize garantuje da mi nećemo odustati od naše preliminarne procene. U prilog tome govori i činjenica da našu naknadu plaćate tek po dobijanju odgovarajućeg rešenja Poreske uprave o povraćaju. Nemate nikakav trošak pre nego što ostvarite povraćaj akcize.</p></section><aside className="c-source"><strong>Provereni izvori:</strong> <a href="https://www.purs.gov.rs/lat/katalog-usluga.html?position=2">Katalog Poreske uprave — REF-T</a> · <a href="https://www.purs.gov.rs/odnosi-s-javnoscu/novosti/4608366/obavestenje-o-zameni-obrazaca-ref-g-i-ref-t.html">Novi obrasci REF-T i REF-G</a>. Datum provere: 2. decembar 2026. Pre predaje proverite važeći obrazac i iznos za datum nabavke.</aside><PhoneCta title={"Proverite da li ispunjavate uslove"} text={"Za početak su dovoljni vrsta prevoza, broj vozila i period za koji imate račune. Razgovor služi da utvrdimo koje dokaze treba proveriti."} />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { PageHero, PhoneCta, JsonLd } from "@/components/content";

export const metadata: Metadata = {
  title: { absolute: "Postupak refakcije akcize: REF-T korak po korak" },
  description: "Kako pripremiti i podneti REF-T: provera prava, računa, evidencije utroška, kvartala i elektronsko podnošenje preko ePoreza.",
  alternates: { canonical: "/postupak/" },
  openGraph: { title: "Postupak refakcije akcize: REF-T korak po korak", description: "Kako pripremiti i podneti REF-T: provera prava, računa, evidencije utroška, kvartala i elektronsko podnošenje preko ePoreza.", url: "/postupak/", images: [OG_IMAGE] },
};

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "Organization", "@id": "https://povracajakcize.rs/#org", "name": "Povraćaj Akcize", "url": "https://povracajakcize.rs/", "contactPoint": {"@type": "ContactPoint", "telephone": "+381658253253", "contactType": "customer support"}}, {"@type": "WebPage", "@id": "https://povracajakcize.rs/postupak/#webpage", "url": "https://povracajakcize.rs/postupak/", "name": "Postupak refakcije akcize: REF-T korak po korak", "description": "Kako pripremiti i podneti REF-T: provera prava, računa, evidencije utroška, kvartala i elektronsko podnošenje preko ePoreza.", "inLanguage": "sr-RS", "isPartOf": {"@id": "https://povracajakcize.rs/#website"}}, {"@type": "WebSite", "@id": "https://povracajakcize.rs/#website", "url": "https://povracajakcize.rs/", "name": "Povraćaj Akcize", "publisher": {"@id": "https://povracajakcize.rs/#org"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Početna", "item": "https://povracajakcize.rs/"}, {"@type": "ListItem", "position": 2, "name": "Postupak refakcije akcize korak po korak", "item": "https://povracajakcize.rs/postupak/"}]}]};

export default function PostupakPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow="Vodič za Srbiju · Transport i akcize" title="Postupak refakcije akcize korak po korak" crumb="Postupak refakcije akcize korak po korak">
        Dobar zahtev počinje pregledom uslova i povezivanjem svakog računa sa vozilom i utroškom. Tek nakon toga se popunjava elektronski obrazac REF-T.
      </PageHero>
      <div className="c-main mx-auto w-full max-w-[1150px] px-[22px]">
        <section className="c-section"><h2>1. Provera pravnog osnova</h2><p>Utvrđuje se koja firma podnosi zahtev, koji prevoz obavlja, kakav je status svakog vozila i da li je potrebna licenca.</p></section><section className="c-section"><h2>2. Razvrstavanje i usaglašavanje dokumenata</h2><p>Računi i fiskalni računi slažu se po datumima i vozilima; proverava se dokaz o plaćanju, vrsta goriva i količina. Evidencija kilometraže, naloga i prevoza služi kao dokaz namene. Dvostruki računi i količine već obuhvaćene zahtevom treba da budu isključeni.</p></section><section className="c-section"><h2>3. Obračun za kvartal</h2><p>Proverava se iznos refakcije za svaki datum kupovine. Ako se akciza promenila tokom kvartala, podaci se dele po relevantnim periodima. <Link href="/iznosi/">Metod i radni primer</Link> objašnjavaju način obračuna bez proglašavanja jedne stope za sve račune.</p></section><section className="c-section"><h2>4. Elektronska predaja i praćenje</h2><p>REF-T se podnosi preko ePoreza najranije 20 dana nakon završetka kvartala kupovine. Primenite aktuelan obrazac; Poreska uprava je zamenila REF-T od 1. oktobra 2025. Posle podnošenja čuvajte potvrdu, odgovorite na eventualni poziv za dopunu i pratite rešenje. Rok za stvarnu isplatu ne treba predstavljati kao garanciju.</p></section><section className="c-section"><h2>Kontrola pre klika na podnošenje</h2><p>Uporedite ukupan broj litara i iznos u radnoj tabeli sa vrednostima unetim u REF-T. Pregledajte datume računa na granici kvartala, oznake vozila, identitet podnosioca i pripadajuće stope. Kod više pravnih lica u grupi, ne objedinjavate njihove račune bez jasnog pravnog osnova. Ako se stopa promenila usred kvartala, sačuvajte razdvojen radni obračun. Pre predaje proverite da li je portal prihvatio sve priloge i da li je nalog ovlašćen za podnošenje.</p></section><section className="c-section"><h2>Nakon predaje zahteva</h2><p>Sačuvajte kopiju popunjenog obrasca, potvrdu o prijemu i spisak priloga u fascikli za isti kvartal. Odredite osobu koja prati elektronsko sanduče i eventualni zahtev za dopunu. Kada stigne rešenje, uporedite odobrene litre i iznos sa podnetim zahtevom; razliku dokumentujte. Sledeći kvartal je lakši ako odmah evidentirate šta je izazvalo dopunu ili kašnjenje u prethodnom postupku.</p></section><aside className="c-source"><strong>Provereni izvori:</strong> <a href="https://www.purs.gov.rs/lat/katalog-usluga.html?position=2">Katalog Poreske uprave — REF-T</a> · <a href="https://www.purs.gov.rs/odnosi-s-javnoscu/novosti/4608366/obavestenje-o-zameni-obrazaca-ref-g-i-ref-t.html">Novi obrasci REF-T i REF-G</a>. Datum provere: 2. decembar 2026. Pre predaje proverite važeći obrazac i iznos za datum nabavke.</aside><PhoneCta title={"Proverite da li ispunjavate uslove"} text={"Za početak su dovoljni vrsta prevoza, broj vozila i period za koji imate račune. Razgovor služi da utvrdimo koje dokaze treba proveriti."} />
      </div>
    </>
  );
}

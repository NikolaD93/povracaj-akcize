import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { PageHero, PhoneCta, JsonLd } from "@/components/content";

export const metadata: Metadata = {
  title: { absolute: "Povraćaj akcize za prevoznike tereta | Uslovi i REF-T" },
  description: "Vodič za drumske prevoznike tereta: status vozila, računi za gorivo, evidencija kilometraže, transportna dokumentacija i REF-T.",
  alternates: { canonical: "/prevoznici/" },
  openGraph: { title: "Povraćaj akcize za prevoznike tereta | Uslovi i REF-T", description: "Vodič za drumske prevoznike tereta: status vozila, računi za gorivo, evidencija kilometraže, transportna dokumentacija i REF-T.", url: "/prevoznici/", images: [OG_IMAGE] },
};

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "Organization", "@id": "https://povracajakcize.rs/#org", "name": "Povraćaj Akcize", "url": "https://povracajakcize.rs/", "contactPoint": {"@type": "ContactPoint", "telephone": "+381658253253", "contactType": "customer support"}}, {"@type": "WebPage", "@id": "https://povracajakcize.rs/prevoznici/#webpage", "url": "https://povracajakcize.rs/prevoznici/", "name": "Povraćaj akcize za prevoznike tereta | Uslovi i REF-T", "description": "Vodič za drumske prevoznike tereta: status vozila, računi za gorivo, evidencija kilometraže, transportna dokumentacija i REF-T.", "inLanguage": "sr-RS", "isPartOf": {"@id": "https://povracajakcize.rs/#website"}}, {"@type": "WebSite", "@id": "https://povracajakcize.rs/#website", "url": "https://povracajakcize.rs/", "name": "Povraćaj Akcize", "publisher": {"@id": "https://povracajakcize.rs/#org"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Početna", "item": "https://povracajakcize.rs/"}, {"@type": "ListItem", "position": 2, "name": "Povraćaj akcize za prevoznike tereta", "item": "https://povracajakcize.rs/prevoznici/"}]}]};

export default function PrevozniciPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow="Vodič za Srbiju · Transport i akcize" title="Povraćaj akcize za prevoznike tereta" crumb="Povraćaj akcize za prevoznike tereta">
        Kod teretnog prevoza najviše vremena obično oduzima povezivanje nabavke goriva sa konkretnim vozilima i obavljenim prevozom. Provera tih dokaza prethodi finansijskoj proceni.
      </PageHero>
      <div className="c-main mx-auto w-full max-w-[1150px] px-[22px]">
        <section className="c-section"><h2>Šta se proverava kod teretnog prevoza?</h2><p>Utvrđuje se da li preduzeće obavlja javni prevoz ili prevoz za sopstvene potrebe u skladu sa propisima, da li poseduje licencu kada je potrebna i kakav je pravni status vozila. Sopstveni vozni park nije samostalni kriterijum.</p></section><section className="c-section"><h2>Primer evidencije</h2><p>Za svako teretno vozilo razdvojite račune dobavljača, datume i litre, izvod o plaćanju, stanje kilometraže i odgovarajući prevozni dokument. Razlika između nabavljenih litara i opravdanog utroška zahteva proveru pre predaje.</p></section><section className="c-section"><h2>Domaći i međunarodni prevoz</h2><p>Kod međunarodne ture ne mešajte gorivo kupljeno u Srbiji sa nabavkom u inostranstvu. Primenljivost domaće refakcije proverava se na osnovu mesta kupovine i dokumentacije. Pripremite evidenciju rute i vozila za svaki kvartal.</p></section><section className="c-section"><h2>Primer teretnog prevoza sa više vozila</h2><p>Firma koristi tri teretna vozila, od kojih je jedno u zakupu. Prvi korak je da se za svako vozilo proveri pravni osnov upotrebe i period u kome je bilo registrovano na odgovarajući način. Zatim se gorivo razvrstava po oznaci vozila i datumu kupovine. Za zakupno vozilo ugovor i podaci iz saobraćajne dozvole moraju biti usklađeni sa relevantnim uslovima. Tek kada su kilometraža i prevozni dokumenti povezani sa računima, sabiraju se kvalifikovani litri.</p></section><section className="c-section"><h2>Kada potrošnja odstupa od očekivane?</h2><p>Razlog odstupanja može biti zahtevna ruta, čekanje u mestu, druga vrsta tereta ili nepotpuna evidencija. Dokumentujte okolnosti i proverite da li propis za vaš slučaj traži dodatno obrazloženje. Samo povećanje količine goriva u knjigovodstvu nije dokaz da je gorivo potrošeno u kvalifikovanom prevozu. Koristan je mesečni pregled potrošnje po vozilu, koji olakšava pripremu kvartalnog REF-T.</p></section><aside className="c-source"><strong>Provereni izvori:</strong> <a href="https://www.purs.gov.rs/lat/katalog-usluga.html?position=2">Katalog Poreske uprave — REF-T</a> · <a href="https://www.purs.gov.rs/odnosi-s-javnoscu/novosti/4608366/obavestenje-o-zameni-obrazaca-ref-g-i-ref-t.html">Novi obrasci REF-T i REF-G</a>. Datum provere: 2. decembar 2026. Pre predaje proverite važeći obrazac i iznos za datum nabavke.</aside><PhoneCta title={"Proverite da li ispunjavate uslove"} text={"Za početak su dovoljni vrsta prevoza, broj vozila i period za koji imate račune. Razgovor služi da utvrdimo koje dokaze treba proveriti."} />
      </div>
    </>
  );
}

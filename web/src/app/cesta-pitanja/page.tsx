import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { PageHero, PhoneCta, JsonLd } from "@/components/content";

export const metadata: Metadata = {
  title: { absolute: "Refakcija akcize: česta pitanja za prevoznike" },
  description: "Odgovori na pitanja o REF-T obrascu, kvartalnom roku, gorivu iz inostranstva, promeni stope i vozilima u zakupu.",
  alternates: { canonical: "/cesta-pitanja/" },
  openGraph: { title: "Refakcija akcize: česta pitanja za prevoznike", description: "Odgovori na pitanja o REF-T obrascu, kvartalnom roku, gorivu iz inostranstva, promeni stope i vozilima u zakupu.", url: "/cesta-pitanja/", images: [OG_IMAGE] },
};

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "Organization", "@id": "https://povracajakcize.rs/#org", "name": "Povraćaj Akcize", "url": "https://povracajakcize.rs/", "contactPoint": {"@type": "ContactPoint", "telephone": "+381658253253", "contactType": "customer support"}}, {"@type": "WebPage", "@id": "https://povracajakcize.rs/cesta-pitanja/#webpage", "url": "https://povracajakcize.rs/cesta-pitanja/", "name": "Refakcija akcize: česta pitanja za prevoznike", "description": "Odgovori na pitanja o REF-T obrascu, kvartalnom roku, gorivu iz inostranstva, promeni stope i vozilima u zakupu.", "inLanguage": "sr-RS", "isPartOf": {"@id": "https://povracajakcize.rs/#website"}}, {"@type": "WebSite", "@id": "https://povracajakcize.rs/#website", "url": "https://povracajakcize.rs/", "name": "Povraćaj Akcize", "publisher": {"@id": "https://povracajakcize.rs/#org"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Početna", "item": "https://povracajakcize.rs/"}, {"@type": "ListItem", "position": 2, "name": "Česta pitanja o refakciji akcize", "item": "https://povracajakcize.rs/cesta-pitanja/"}]}]};

export default function CestaPitanjaPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow="Vodič za Srbiju · Transport i akcize" title="Česta pitanja o refakciji akcize" crumb="Česta pitanja o refakciji akcize">
        Kratki odgovori usmeravaju na odgovarajući postupak. O pravu i konačnom iznosu odlučuje nadležni organ po dokumentaciji konkretnog zahteva.
      </PageHero>
      <div className="c-main mx-auto w-full max-w-[1150px] px-[22px]">
        <details><summary>Da li je povraćaj isto što i refakcija akcize?</summary><p>Za ovu vrstu zahteva „povraćaj“ je čest naziv u govoru, dok se u poreskom postupku koristi izraz refakcija plaćene akcize.</p></details><details><summary>Da li svaka firma sa kamionom ima pravo?</summary><p>Ne. Proveravaju se vrsta prevoza, vozila, dokumentovan utrošak i zakonom propisani uslovi, uključujući licencu kada je potrebna.</p></details><details><summary>Kada je najranije moguće predati REF-T?</summary><p>Najranije 20 dana po isteku kvartala u kojem je gorivo nabavljeno, preko portala ePorezi.</p></details><details><summary>Da li je 37,02 dinara povraćaj za svaki litar?</summary><p>Ne. Taj broj može označavati iznos do kojeg se akciza umanjuje. Stvarna razlika za refakciju utvrđuje se prema važećoj akcizi za datum nabavke.</p></details><details><summary>Šta ako se akciza promenila usred kvartala?</summary><p>Razdvojite količine po datumima računa i primenite odgovarajuću razliku za svaki period.</p></details><details><summary>Da li se računa gorivo kupljeno u inostranstvu?</summary><p>Za domaće prevoznike pravila za transportnu refakciju odnose se na gorivo nabavljeno na teritoriji Republike Srbije; proverite konkretne okolnosti.</p></details><details><summary>Može li vozilo biti na lizing ili zakup?</summary><p>Može biti relevantno, ali proverite da li ugovor i saobraćajna dozvola ispunjavaju propisane uslove za taj slučaj.</p></details><details><summary>Da li kalkulator potvrđuje pravo?</summary><p>Ne. Obračun je informativan i zavisi od kvalifikovanih litara i proverene stope za datum nabavke.</p></details><aside className="c-source"><strong>Provereni izvori:</strong> <a href="https://www.purs.gov.rs/lat/katalog-usluga.html?position=2">Katalog Poreske uprave — REF-T</a> · <a href="https://www.purs.gov.rs/odnosi-s-javnoscu/novosti/4608366/obavestenje-o-zameni-obrazaca-ref-g-i-ref-t.html">Novi obrasci REF-T i REF-G</a>. Datum provere: 2. decembar 2026. Pre predaje proverite važeći obrazac i iznos za datum nabavke.</aside><PhoneCta title={"Proverite da li ispunjavate uslove"} text={"Za početak su dovoljni vrsta prevoza, broj vozila i period za koji imate račune. Razgovor služi da utvrdimo koje dokaze treba proveriti."} />
      </div>
    </>
  );
}

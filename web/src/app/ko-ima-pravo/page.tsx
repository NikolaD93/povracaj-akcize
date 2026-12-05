import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { PageHero, PhoneCta, JsonLd } from "@/components/content";

export const metadata: Metadata = {
  title: { absolute: "Ko ima pravo na refakciju akcize za gorivo? | Prevoznici" },
  description: "Provera prava na refakciju akcize za prevoz tereta: licenca, vozila, nabavka goriva, plaćanje i dokaz o potrošnji.",
  alternates: { canonical: "/ko-ima-pravo/" },
  openGraph: { title: "Ko ima pravo na refakciju akcize za gorivo? | Prevoznici", description: "Provera prava na refakciju akcize za prevoz tereta: licenca, vozila, nabavka goriva, plaćanje i dokaz o potrošnji.", url: "/ko-ima-pravo/", images: [OG_IMAGE] },
};

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "Organization", "@id": "https://povracajakcize.rs/#org", "name": "Povraćaj Akcize", "url": "https://povracajakcize.rs/", "contactPoint": {"@type": "ContactPoint", "telephone": "+381658253253", "contactType": "customer support"}}, {"@type": "WebPage", "@id": "https://povracajakcize.rs/ko-ima-pravo/#webpage", "url": "https://povracajakcize.rs/ko-ima-pravo/", "name": "Ko ima pravo na refakciju akcize za gorivo? | Prevoznici", "description": "Provera prava na refakciju akcize za prevoz tereta: licenca, vozila, nabavka goriva, plaćanje i dokaz o potrošnji.", "inLanguage": "sr-RS", "isPartOf": {"@id": "https://povracajakcize.rs/#website"}}, {"@type": "WebSite", "@id": "https://povracajakcize.rs/#website", "url": "https://povracajakcize.rs/", "name": "Povraćaj Akcize", "publisher": {"@id": "https://povracajakcize.rs/#org"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Početna", "item": "https://povracajakcize.rs/"}, {"@type": "ListItem", "position": 2, "name": "Ko ima pravo na povraćaj akcize?", "item": "https://povracajakcize.rs/ko-ima-pravo/"}]}]};

export default function KoImaPravoPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow="Vodič za Srbiju · Transport i akcize" title="Ko ima pravo na povraćaj akcize?" crumb="Ko ima pravo na povraćaj akcize?">
        Polazna tačka je namena goriva, a zatim pravni status prevoza i dokumentacija. Posedovanje kamiona ili plaćenog računa ne znači automatski da je zahtev prihvatljiv.
      </PageHero>
      <div className="c-main mx-auto w-full max-w-[1150px] px-[22px]">
        <section className="c-section"><h2>Prevoz robe</h2><p>Pravo u transportnom režimu ostvaruju lica koja obavljaju drumski prevoz tereta u skladu sa propisima. Za teretni prevoz presudni su stvarna delatnost i uslovi za konkretan oblik prevoza. Kod prevoza za sopstvene potrebe proveravaju se posebna pravila, a ne samo podatak da firma poseduje vozilo.</p></section><section className="c-section"><h2>Kontrolna tabela</h2><div className="c-table"><table><thead><tr><th>Provera</th><th>Šta je potrebno ustanoviti</th><th>Primer dokaza</th></tr></thead><tbody><tr><td>Delatnost</td><td>Vrsta javnog ili sopstvenog prevoza</td><td>Licenca, odobrenje ili drugi propisani osnov</td></tr><tr><td>Vozila</td><td>Registracija i osnov korišćenja</td><td>Saobraćajna dozvola, lizing ili zakup</td></tr><tr><td>Gorivo</td><td>Datum, količina, dobavljač i plaćanje</td><td>Račun, fiskalni račun, izvod</td></tr><tr><td>Namena</td><td>Veza goriva i prevoza</td><td>Evidencija kilometraže, prevoznica, nalog</td></tr></tbody></table></div></section><section className="c-section"><h2>Javni prevoz i prevoz za sopstvene potrebe</h2><p>Javni prevoz tereta podrazumeva odgovarajuću delatnost i dozvole koje su propisane za taj oblik prevoza. Prevoz za sopstvene potrebe odnosi se na kretanje sopstvene robe u okviru delatnosti, ali činjenice i dalje treba uskladiti sa pravilima o drumskom prevozu. Zato se ne može odlučiti samo na osnovu šifre delatnosti ili natpisa na vozilu. U zahtevu je važno dokazati ko koristi vozilo, kojim pravnim osnovom i za koju konkretnu turu je gorivo potrošeno.</p></section><section className="c-section"><h2>Provera pre prve fakture za uslugu</h2><p>Pre nego što naručite pripremu REF-T, tražite preliminarnu proveru jednog kvartala: nekoliko uzoraka računa, dokaz o plaćanju, jedan dokument o prevozu i saobraćajnu dozvolu. Uzorak ne potvrđuje pravo za čitav period, ali brzo otkriva problem koji može zahtevati dopunu evidencije. Ako osnovni dokazi nedostaju za većinu vozila, najpre rešite evidenciju; tek potom ima smisla računati potencijalni povraćaj.</p></section><aside className="c-source"><strong>Provereni izvori:</strong> <a href="https://www.purs.gov.rs/lat/katalog-usluga.html?position=2">Katalog Poreske uprave — REF-T</a> · <a href="https://www.purs.gov.rs/odnosi-s-javnoscu/novosti/4608366/obavestenje-o-zameni-obrazaca-ref-g-i-ref-t.html">Novi obrasci REF-T i REF-G</a>. Datum provere: 2. decembar 2026. Pre predaje proverite važeći obrazac i iznos za datum nabavke.</aside><PhoneCta title={"Proverite da li ispunjavate uslove"} text={"Za početak su dovoljni vrsta prevoza, broj vozila i period za koji imate račune. Razgovor služi da utvrdimo koje dokaze treba proveriti."} />
      </div>
    </>
  );
}

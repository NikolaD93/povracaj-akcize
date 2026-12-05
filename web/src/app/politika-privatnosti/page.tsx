import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { PageHero, JsonLd } from "@/components/content";
import { ConsentSettingsButton } from "@/components/Consent";

export const metadata: Metadata = {
  title: { absolute: "Politika privatnosti | Povraćaj Akcize" },
  description: "Kako se obrađuju podaci iz upita, poziva i Viber poruka, kako radi kalkulator i kako se podešavaju analitički kolačići.",
  alternates: { canonical: "/politika-privatnosti/" },
  openGraph: { title: "Politika privatnosti | Povraćaj Akcize", description: "Kako se obrađuju podaci iz upita, poziva i Viber poruka, kako radi kalkulator i kako se podešavaju analitički kolačići.", url: "/politika-privatnosti/", images: [OG_IMAGE] },
};

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "Organization", "@id": "https://povracajakcize.rs/#org", "name": "Povraćaj Akcize", "url": "https://povracajakcize.rs/", "contactPoint": {"@type": "ContactPoint", "telephone": "+381658253253", "contactType": "customer support"}}, {"@type": "WebPage", "@id": "https://povracajakcize.rs/politika-privatnosti/#webpage", "url": "https://povracajakcize.rs/politika-privatnosti/", "name": "Politika privatnosti | Povraćaj Akcize", "description": "Kako se obrađuju podaci iz upita, poziva i Viber poruka, kako radi kalkulator i kako se podešavaju analitički kolačići.", "inLanguage": "sr-RS", "isPartOf": {"@id": "https://povracajakcize.rs/#website"}}, {"@type": "WebSite", "@id": "https://povracajakcize.rs/#website", "url": "https://povracajakcize.rs/", "name": "Povraćaj Akcize", "publisher": {"@id": "https://povracajakcize.rs/#org"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Početna", "item": "https://povracajakcize.rs/"}, {"@type": "ListItem", "position": 2, "name": "Politika privatnosti", "item": "https://povracajakcize.rs/politika-privatnosti/"}]}]};

export default function PolitikaPrivatnostiPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow="Vodič za Srbiju · Transport i akcize" title="Politika privatnosti" crumb="Politika privatnosti" homeAction>
        Informacije o obradi podataka pri korišćenju sajta povracajakcize.rs. Poslednja izmena: 2. decembar 2026.
      </PageHero>
      <div className="c-main mx-auto w-full max-w-[1150px] px-[22px]">
        <section className="c-section"><h2>Ko obrađuje podatke?</h2><p><strong>Rukovalac podacima:</strong> Nebojša Stojmenović PR Asteri Consulting, sedište: Niš, PIB: 110083348, MB: 64639048. Kontakt za pitanja o privatnosti: <a href="mailto:agencijaasteri@gmail.com">agencijaasteri@gmail.com</a>.</p></section><section className="c-section"><h2>Koje podatke dobijamo?</h2><p>Kada nas pozovete ili pošaljete Viber poruku, dobijamo podatke koje saopštite i broj ili profil preko kog ste nas kontaktirali. Kada pošaljete kontakt obrazac, dobijamo podatke koje ste uneli: ime, firmu, telefon, adresu e-pošte, delatnost, broj vozila i opis slučaja. Poruka se sa sajta prosleđuje na našu adresu e-pošte preko usluge za slanje e-pošte (Resend); sajt ne vodi posebnu bazu upita. Ne šaljite dokumenta sa JMBG-om ili drugim osetljivim podacima pre nego što se dogovorimo o bezbednom kanalu.</p></section><section className="c-section"><h2>Svrha i osnov obrade</h2><p>Podatke iz upita koristimo za odgovor, preliminarnu proveru uslova i, ako se dogovorimo, pripremu saradnje. Obrada može biti potrebna radi postupanja po vašem zahtevu pre zaključenja ugovora ili radi izvršenja ugovora. Za druge svrhe, kao što je analitika, traži se zasebna odluka korisnika kroz podešavanja kolačića. Podatke ne koristimo za automatsko odlučivanje o vašem pravu na refakciju.</p></section><section className="c-section"><h2>Kalkulator i kolačići</h2><p>Kalkulator računa u vašem pregledaču iz podataka koje unesete; uneti litri i stopa se ne šalju nama. Kada se GTM ID uključi, opciona analitika se učitava samo po vašem izboru „Prihvatam analitiku“. Izbor se pamti u lokalnoj memoriji pregledača i može se promeniti preko veze „Podešavanja kolačića“ u podnožju. Osnovne funkcije sajta ne zavise od analitičkih kolačića.</p></section><section className="c-section"><h2>Primaoci, čuvanje i prava</h2><p>Kada sami otvorite Viber ili program za e-poštu, odgovarajući pružalac usluge obrađuje komunikaciju po svojim pravilima. Poruke iz kontakt obrasca prosleđuju se preko usluge Resend, a sajt je hostovan na Vercelu. Hosting može obrađivati tehničke zapise potrebne za prikaz sajta. Možete tražiti pristup, ispravku, brisanje, ograničenje obrade ili uložiti prigovor na navedenu adresu e-pošte; možete se obratiti i Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti.</p></section><section className="c-section"><h2>Promena izbora za analitiku</h2><p>Svoj izbor možete promeniti u bilo kom trenutku. Ako povučete pristanak, stranica će se ponovo učitati bez GTM kontejnera.</p><p><ConsentSettingsButton className="c-btn" /></p></section>
      </div>
    </>
  );
}

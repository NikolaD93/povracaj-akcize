import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Container } from "@/components/ui";
import { FooterConsentLink } from "@/components/Consent";

const linkClass = "block py-1 text-footer-text hover:text-white";

export function Footer() {
  return (
    <footer className="mt-2.5 bg-navy pb-7 pt-[50px] text-footer-text">
      <Container className="grid grid-cols-1 gap-[30px] stack:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="mb-3 flex items-center gap-2.5 font-extrabold text-white">
            <Image src="/ikonica.svg" alt="Povraćaj Akcize logo" width={30} height={30} className="rounded-lg" />
            Povraćaj Akcize.rs
          </div>
          <p className="text-[0.92rem] text-footer-muted">
            Informativni vodič za refakciju akcize na gorivo u transportu. Pravo i iznos zavise od
            važećih propisa i dokumentacije.
          </p>
        </div>
        <nav aria-label="Vodiči">
          <Link href="/" className={linkClass}>Povraćaj akcize</Link>
          <Link href="/refakcija-akcize/" className={linkClass}>Refakcija akcize</Link>
          <Link href="/ko-ima-pravo/" className={linkClass}>Ko ima pravo</Link>
          <Link href="/prevoznici/" className={linkClass}>Prevoznici tereta</Link>
        </nav>
        <nav aria-label="Informacije">
          <Link href="/dokumentacija/" className={linkClass}>Dokumentacija</Link>
          <Link href="/iznosi/" className={linkClass}>Iznosi</Link>
          <Link href="/kalkulator/" className={linkClass}>Kalkulator</Link>
          <Link href="/cesta-pitanja/" className={linkClass}>Česta pitanja</Link>
          <Link href="/blog/" className={linkClass}>Blog</Link>
          <Link href="/o-nama/" className={linkClass}>O usluzi</Link>
          <Link href="/kontakt/" className={linkClass}>Kontakt</Link>
          <Link href="/politika-privatnosti/" className={linkClass}>Politika privatnosti</Link>
          <FooterConsentLink />
        </nav>
      </Container>
      <Container className="mt-[34px] border-t border-white/12 pt-5 text-[0.85rem] text-footer-muted">
        © {new Date().getFullYear()} {SITE.name}.rs · Informativni sadržaj; važeća pravila proverite
        kod Poreske uprave.
      </Container>
    </footer>
  );
}

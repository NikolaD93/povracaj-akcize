import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function PhoneButton({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <a href={SITE.phoneHref} data-contact-channel="phone" className={className}>
      {children}
    </a>
  );
}

export function ViberButton({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <a href={SITE.viberHref} data-contact-channel="viber" className={className}>
      {children}
    </a>
  );
}

export function PageHero({
  eyebrow,
  title,
  crumb,
  homeAction = false,
  children,
}: {
  eyebrow: string;
  title: string;
  crumb?: string;
  homeAction?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="c-hero relative overflow-hidden bg-[linear-gradient(160deg,#0e2a47_0%,#143a5f_60%,#0b2138_100%)] py-[70px] pb-20 text-white">
      <div className="pointer-events-none absolute -right-[120px] -top-[120px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(22,163,74,0.35),transparent_65%)]" />
      <div className="relative mx-auto w-full max-w-[1150px] px-[22px]">
        {crumb ? (
          <div className="mb-3 text-[0.85rem] text-[#a9bccf]">
            <Link href="/" className="text-inherit hover:text-white">
              Početna
            </Link>{" "}
            / {crumb}
          </div>
        ) : null}
        <span className="mb-4 inline-block rounded-[30px] bg-accent/20 px-3.5 py-1.5 text-[0.8rem] font-bold uppercase tracking-[0.06em] text-accent-light">
          {eyebrow}
        </span>
        <h1 className="max-w-[880px] text-[clamp(2rem,4.5vw,3.3rem)] font-extrabold text-white">
          {title}
        </h1>
        <p className="c-hero-lead my-5 max-w-[760px] text-[1.15rem] text-[#c9d6e4]">{children}</p>
        <div className="flex flex-wrap items-center gap-3.5">
          {homeAction ? (
            <Link href="/" className="c-btn">
              Nazad na početnu
            </Link>
          ) : (
            <>
              <PhoneButton className="c-btn">Pozovite i proverite pravo</PhoneButton>
              <ViberButton className="c-btn c-btn-ghost">Pišite na Viber</ViberButton>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export function PhoneCta({ title, text }: { title: string; text: string }) {
  return (
    <section className="c-cta">
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="flex flex-wrap gap-3">
        <PhoneButton className="c-btn c-btn-light">Pozovite {SITE.phone}</PhoneButton>
        <ViberButton className="c-btn c-btn-ghost">Pišite na Viber</ViberButton>
      </div>
    </section>
  );
}

export function ContactDock() {
  return (
    <aside className="c-dock" aria-label="Kontaktirajte nas">
      <PhoneButton className="c-dock-phone">
        Pozovite nas <span>{SITE.phone}</span>
      </PhoneButton>
      <ViberButton className="c-dock-viber">
        Pišite na Viber <span>Odgovor u aplikaciji</span>
      </ViberButton>
    </aside>
  );
}

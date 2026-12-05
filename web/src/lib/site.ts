export const SITE = {
  name: "Povraćaj Akcize",
  domain: "povracajakcize.rs",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://povracajakcize.rs",
  phone: "+381 65 8 253 253",
  phoneHref: "tel:+381658253253",
  email: "agencijaasteri@gmail.com",
  emailHref: "mailto:agencijaasteri@gmail.com",
  // Adresa na koju kontakt forma šalje upite (ne prikazuje se na sajtu).
  formRecipient: "agencijaasteri@gmail.com",
  viberHref: "viber://chat?number=%2B381658253253",
  location: "Beograd, Srbija",
  asteriUrl: "https://www.poresko-savetovanje-asteri.com/",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Početna" },
  { href: "/refakcija-akcize/", label: "Refakcija akcize" },
  { href: "/ko-ima-pravo/", label: "Ko ima pravo" },
  { href: "/postupak/", label: "Postupak" },
  { href: "/dokumentacija/", label: "Dokumentacija" },
  { href: "/kalkulator/", label: "Kalkulator" },
  { href: "/kontakt/", label: "Kontakt" },
] as const;

// Slika za deljenje linka (Viber, Facebook, LinkedIn). Kad se slika promeni, podići ?v=.
export const OG_IMAGE = {
  url: "/og-image.png?v=3",
  width: 1200,
  height: 630,
  alt: "Povraćaj akcize na gorivo za prevoznike tereta",
};

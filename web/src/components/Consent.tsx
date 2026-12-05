"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";

// Promenite samo ID; opciona analitika se učitava tek posle prihvatanja.
const GTM_ID = "GTM-N6N4WXJF";
const STORAGE_KEY = "akcize-analytics-consent";
const OPEN_EVENT = "akcize:open-consent";
const CHANGE_EVENT = "akcize:consent-change";

type Choice = "accepted" | "rejected" | "none";

type DataLayerWindow = Window & { dataLayer?: unknown[]; gtmLoaded?: boolean };

function readChoice(): Choice {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "accepted" || v === "rejected" ? v : "none";
  } catch {
    return "none";
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

export function ConsentSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Otvori podešavanja kolačića
    </button>
  );
}

export function FooterConsentLink() {
  return (
    <button
      type="button"
      className="block cursor-pointer py-1 text-left text-footer-text underline hover:text-white"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Podešavanja kolačića
    </button>
  );
}

export function Consent() {
  // "ssr" dok se ne pročita izbor iz pregledača — tada ne prikazujemo ništa.
  const choice = useSyncExternalStore<Choice | "ssr">(subscribe, readChoice, () => "ssr");
  const [forcedOpen, setForcedOpen] = useState(false);
  const open = choice !== "ssr" && (forcedOpen || choice === "none");

  useEffect(() => {
    const onOpen = () => setForcedOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-contact-channel]");
      const w = window as DataLayerWindow;
      if (el && w.gtmLoaded && w.dataLayer) {
        w.dataLayer.push({ event: "contact_click", channel: el.dataset.contactChannel });
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      document.removeEventListener("click", onClick);
    };
  }, []);

  function choose(value: "accepted" | "rejected") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    setForcedOpen(false);
    const w = window as DataLayerWindow;
    if (value === "rejected" && w.gtmLoaded) {
      // Zaustavlja već učitan GTM nakon promene izbora.
      window.location.reload();
      return;
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return (
    <>
      <Script id="gtm-consent-default" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});`}
      </Script>
      {choice === "accepted" ? (
        <Script id="gtm-load" strategy="afterInteractive">
          {`(function(){if(window.gtmLoaded)return;window.gtmLoaded=true;window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(t);})();`}
        </Script>
      ) : null}
      {open ? (
        <aside className="c-consent" role="dialog" aria-label="Izbor analitičkih kolačića">
          <strong className="text-navy">Podešavanja analitike</strong>
          <p>
            Analitika se uključuje samo uz vaš izbor. Sajt radi i bez nje.{" "}
            <Link href="/politika-privatnosti/">Politika privatnosti</Link>.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("rejected")}>
              Odbijam
            </button>
            <button type="button" className="c-consent-accept" onClick={() => choose("accepted")}>
              Prihvatam analitiku
            </button>
          </div>
        </aside>
      ) : null}
    </>
  );
}

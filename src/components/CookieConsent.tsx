"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import {
  clearOptionalCookies,
  getCookieChoice,
  setCookieChoice,
  subscribeCookieChoice,
} from "@/lib/cookieConsent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const LOADED = "data-optional-cookies";

function addScript(src: string, attributes: Record<string, string> = {}) {
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  script.setAttribute(LOADED, "");
  for (const [name, value] of Object.entries(attributes)) script.setAttribute(name, value);
  document.head.appendChild(script);
}

function loadOptionalScripts() {
  if (document.querySelector(`script[${LOADED}]`)) return;
  if (GA_ID) {
    const inline = document.createElement("script");
    inline.setAttribute(LOADED, "");
    inline.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`;
    document.head.appendChild(inline);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  }
  addScript("https://widget.getyourguide.com/dist/pa.umd.production.min.js", {
    "data-gyg-partner-id": "NRWCY1R",
  });
}

export default function CookieConsent() {
  const choice = useSyncExternalStore(subscribeCookieChoice, getCookieChoice, () => "pending" as const);

  useEffect(() => {
    if (choice === "pending") return;
    if (choice === "accepted") {
      loadOptionalScripts();
      return;
    }
    clearOptionalCookies();
    if (choice === "rejected" && document.querySelector(`script[${LOADED}]`)) window.location.reload();
  }, [choice]);

  if (choice !== null) return null;

  const button =
    "flex-1 md:flex-none min-h-[44px] px-5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition";

  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed left-3 right-3 bottom-20 lg:bottom-4 z-[1100] max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-2xl p-4 md:p-5 md:flex md:items-center md:gap-6"
    >
      <p className="text-sm text-gray-700 leading-relaxed">
        Usamos cookies de Google Analytics, GetYourGuide y Tiqets para saber qué páginas se visitan, mostrarte
        entradas y saber qué reservas vienen de ViajApp. Solo se activan si las aceptas.{" "}
        <Link href="/cookies" className="text-blue-700 dark:text-blue-400 underline">
          Más información
        </Link>
      </p>
      <div className="flex gap-3 mt-3 md:mt-0 shrink-0">
        <button type="button" className={button} onClick={() => setCookieChoice("rejected")}>
          Rechazar
        </button>
        <button type="button" className={button} onClick={() => setCookieChoice("accepted")}>
          Aceptar
        </button>
      </div>
    </section>
  );
}

"use client";

import { setCookieChoice } from "@/lib/cookieConsent";

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => setCookieChoice(null)}
      className="mt-3 min-h-[44px] px-5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition"
    >
      Cambiar mi elección
    </button>
  );
}

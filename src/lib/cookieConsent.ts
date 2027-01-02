export type CookieChoice = "accepted" | "rejected" | null;

const KEY = "viajapp_cookie_choice_2";
const EVENT = "viajapp-cookie-choice";

let memory: CookieChoice = null;

export function getCookieChoice(): CookieChoice {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "accepted" || saved === "rejected" ? saved : memory;
  } catch {
    return memory;
  }
}

export function setCookieChoice(choice: CookieChoice) {
  memory = choice;
  try {
    if (choice) localStorage.setItem(KEY, choice);
    else localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeCookieChoice(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function clearOptionalCookies() {
  const host = window.location.hostname;
  const domains = ["", `; domain=${host}`, `; domain=.${host.split(".").slice(-2).join(".")}`];
  for (const name of document.cookie.split("; ").map((c) => c.split("=")[0])) {
    if (!/^(_ga|_gid|_gat|session_id$)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
  try {
    localStorage.removeItem("partner_id");
  } catch {}
}

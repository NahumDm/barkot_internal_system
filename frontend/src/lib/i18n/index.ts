export type Locale = "en" | "am";

export const LOCALES: Locale[] = ["en", "am"];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  am: "አማርኛ",
};

const LOCALE_CHANGE_EVENT = "barkot:locale-change";

export function getStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  const v = window.localStorage.getItem("locale");
  return v === "am" ? "am" : "en";
}

export function subscribeToLocaleChanges(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCALE_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCALE_CHANGE_EVENT, onChange);
  };
}

export function setStoredLocale(locale: Locale) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem("locale", locale);
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  }
}

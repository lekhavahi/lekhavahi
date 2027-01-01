"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Languages } from "lucide-react";
import { messages } from "./messages";
import styles from "./language.module.css";

const languages = { en: "English", gu: "ગુજરાતી", hi: "हिन्दी" };
type Language = keyof typeof languages;
type Message = keyof typeof messages;

const LanguageContext = createContext<Language>("en");
const pageTitles: Record<string, Message> = {
  "/": "tagline",
  "/contact": "contact",
  "/our-story": "story",
  "/pricing": "pricing",
  "/support": "support",
};
const storageKey = "lekhavahi.language";
let current: Language = "en";
let storageAvailable = true;
const listeners = new Set<() => void>();

function readLanguage() {
  if (!storageAvailable) return current;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved && Object.hasOwn(languages, saved)) current = saved as Language;
  } catch {
    // The selection still works when the browser blocks storage.
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function selectLanguage(language: Language) {
  current = language;
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    storageAvailable = false;
  }
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    readLanguage,
    () => "en" as Language,
  );
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = `${language}-IN`;
    const title = pageTitles[pathname] ?? "notFoundTitle";
    document.body.classList.toggle("page-not-found", title === "notFoundTitle");
    const text = messages[title][language].replace(/[.।]$/, "");
    document.title =
      title === "tagline" ? `LekhaVahi | ${text}` : `${text} | LekhaVahi`;
  }, [language, pathname]);

  return (
    <LanguageContext.Provider value={language}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useTranslation() {
  const language = useLanguage();
  return (key: Message) => messages[key][language];
}

export function Text({ id }: { id: Message }) {
  const t = useTranslation();
  return t(id);
}

export function LanguageSelector() {
  const language = useContext(LanguageContext);
  const t = useTranslation();
  return (
    <label className={styles.selector}>
      <Languages size={19} aria-hidden="true" />
      <span lang={language}>{languages[language]}</span>
      <ChevronDown size={15} aria-hidden="true" />
      <select
        aria-label={t("language")}
        value={language}
        onChange={(event) => selectLanguage(event.target.value as Language)}
      >
        {Object.entries(languages).map(([code, name]) => (
          <option key={code} value={code} lang={code}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Navigation({
  label,
  children,
}: {
  label: Message;
  children: React.ReactNode;
}) {
  const t = useTranslation();
  return <nav aria-label={t(label)}>{children}</nav>;
}

import { createContext, useContext, useEffect, useState } from "react";
import { STRINGS, interpolate } from "./strings.js";

const LanguageContext = createContext(null);
const STORAGE_KEY = "lang";

function getPath(obj, path) {
  return path.split(".").reduce((node, key) => node?.[key], obj);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "en";
    return localStorage.getItem(STORAGE_KEY) === "te" ? "te" : "en";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  function t(key, vars) {
    const value = getPath(STRINGS[lang], key) ?? getPath(STRINGS.en, key) ?? key;
    return typeof value === "string" && vars ? interpolate(value, vars) : value;
  }

  const value = {
    lang,
    setLang,
    toggleLang: () => setLang((l) => (l === "en" ? "te" : "en")),
    t,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}

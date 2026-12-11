import React, { createContext, useContext, useState, useEffect } from "react";
import en from "../i18n/en.json";
import ta from "../i18n/ta.json";

const translations = { en, ta };

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("thari-lang") || "en";
  });

  useEffect(() => {
    localStorage.setItem("thari-lang", lang);
    document.body.classList.toggle("lang-ta", lang === "ta");
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ta" : "en"));

  // t("nav.home") → returns translated string
  const t = (path) => {
    const keys = path.split(".");
    let result = translations[lang];
    for (const key of keys) {
      result = result?.[key];
      if (result === undefined) return path;
    }
    return result;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
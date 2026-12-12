"use client";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

const Language = createContext({ mn: false, toggle: () => {} });
export const useLanguage = () => useContext(Language);
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [mn, setMn] = useState(false);
  useEffect(() => {
    try {
      setMn(localStorage.getItem("portfolio-language") === "mn");
    } catch {
      /* Storage is optional. */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = mn ? "mn" : "en";
  }, [mn]);
  function toggle() {
    setMn(!mn);
    try {
      localStorage.setItem("portfolio-language", mn ? "en" : "mn");
    } catch {
      /* Keep selection for this visit. */
    }
  }
  return (
    <Language.Provider value={{ mn, toggle }}>{children}</Language.Provider>
  );
}
export function Copy({ en, mn }: { en: string; mn: string }) {
  return useLanguage().mn ? mn : en;
}

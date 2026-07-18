import { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { EN, ZH, Lang, Texts } from "./i18n";

const LangContext = createContext<{
  lang: Lang;
  t: Texts;
  toggleLang: () => void;
}>({
  lang: "en",
  t: EN,
  toggleLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  const t = lang === "en" ? EN : ZH;

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "zh" : "en"));
  }, []);

  return (
    <LangContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
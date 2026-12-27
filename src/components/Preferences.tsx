"use client";
import { createContext, useContext, useEffect, useState } from "react";
const Context = createContext({
  bn: false,
  theme: "obsidian",
  t: (en: string, bn: string) => en,
  toggleLanguage: () => {},
  setTheme: (value: string) => {},
});
export const usePrefs = () => useContext(Context);
export function Preferences({ children }: { children: React.ReactNode }) {
  const [bn, setBn] = useState(false),
    [theme, setTheme] = useState("obsidian");
  useEffect(() => {
    setBn(document.documentElement.lang === "bn");
    setTheme(document.documentElement.dataset.theme || "obsidian");
  }, []);
  function update(key: string, value: string) {
    if (key === "lang") {
      document.documentElement.lang = value;
      setBn(value === "bn");
    } else {
      document.documentElement.dataset.theme = value;
      setTheme(value);
    }
    try {
      localStorage.setItem(key, value);
    } catch {}
  }
  return (
    <Context.Provider
      value={{
        bn,
        theme,
        t: (en, b) => (bn ? b : en),
        toggleLanguage: () => update("lang", bn ? "en" : "bn"),
        setTheme: value => update("theme", value),
      }}
    >
      {children}
    </Context.Provider>
  );
}

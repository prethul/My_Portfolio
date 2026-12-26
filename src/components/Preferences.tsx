"use client";
import { createContext, useContext, useEffect, useState } from "react";
const Context = createContext({
  bn: false,
  light: false,
  t: (en: string, bn: string) => en,
  toggleLanguage: () => {},
  toggleTheme: () => {},
});
export const usePrefs = () => useContext(Context);
export function Preferences({ children }: { children: React.ReactNode }) {
  const [bn, setBn] = useState(false),
    [light, setLight] = useState(false);
  useEffect(() => {
    setBn(document.documentElement.lang === "bn");
    setLight(document.documentElement.dataset.theme === "light");
  }, []);
  function update(key: string, value: string) {
    if (key === "lang") {
      document.documentElement.lang = value;
      setBn(value === "bn");
    } else {
      document.documentElement.dataset.theme = value;
      setLight(value === "light");
    }
    try {
      localStorage.setItem(key, value);
    } catch {}
  }
  return (
    <Context.Provider
      value={{
        bn,
        light,
        t: (en, b) => (bn ? b : en),
        toggleLanguage: () => update("lang", bn ? "en" : "bn"),
        toggleTheme: () => update("theme", light ? "dark" : "light"),
      }}
    >
      {children}
    </Context.Provider>
  );
}

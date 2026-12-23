"use client";

import { useEffect, useState } from "react";
import {useLanguage} from "./language";

const themes = ["auto", "light", "dark", "oled"];


function ThemeIcon({theme}) {
  const paths = {
    auto: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>,
    light: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5m0-14.2-1.5 1.5M6.4 17.6l-1.5 1.5"/></>,
    dark: <path d="M20.5 14.2A8.8 8.8 0 0 1 9.8 3.5a8.8 8.8 0 1 0 10.7 10.7Z"/>,
    oled: <path d="M20.5 14.2A8.8 8.8 0 0 1 9.8 3.5a8.8 8.8 0 1 0 10.7 10.7Z" fill="currentColor" stroke="none"/>
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[theme]}</svg>;
}

export default function ThemeSwitcher() {
  const {t} = useLanguage();
  const labels = {auto:t.auto,light:t.light,dark:t.dark,oled:t.oled};
  const [theme,setTheme] = useState("auto");
  useEffect(() => {
    const sync = () => {
      let saved = "auto";
      try { saved = localStorage.getItem("direct-soon-theme") || "auto"; } catch {}
      const next = themes.includes(saved) ? saved : "auto";
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    sync();
    window.addEventListener("storage",sync);
    return () => window.removeEventListener("storage",sync);
  }, []);
  const next = themes[(themes.indexOf(theme)+1)%themes.length];
  function cycle() {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("direct-soon-theme",next); } catch {}
    setTheme(next);
  }
  return <button className="theme-toggle" type="button" onClick={cycle}
    aria-label={t.theme+': '+labels[theme]+' → '+labels[next]} title={t.theme+': '+labels[theme]}>
    <ThemeIcon theme={theme}/>
  </button>;
}

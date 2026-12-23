"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitcher from "./theme-switcher";
import {useLanguage} from "./language";

export default function DisplayShell({children}) {
  const {t} = useLanguage();
  const pathname = usePathname();
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const sync = () => setFullscreen(Boolean(document.fullscreenElement));
    const key = (event) => {
      if (event.key === "Escape") setFullscreen(false);
    };
    document.addEventListener("fullscreenchange", sync);
    window.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      window.removeEventListener("keydown", key);
    };
  }, []);

  async function enterFullscreen() {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {}
    setFullscreen(true);
  }

  function exitFullscreen() {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    setFullscreen(false);
  }

  return <div className={'page'+(fullscreen ? " is-fullscreen" : "")}
    onClick={fullscreen ? exitFullscreen : undefined}>
    <header className="top-bar">
      <div className="top-left">
        <Link href="/" className="brand" aria-label={"Direct Soon, "+t.home}>
          <img src="/logo.svg" alt="" width="28" height="28"/>
          <span>Direct Soon</span>
        </Link>
        {pathname !== "/" && <Link className="home-toggle" href="/" aria-label={t.home} title={t.home}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/>
          </svg>
          <span>{t.home}</span>
        </Link>}
      </div>
      <div className="display-controls">
        <ThemeSwitcher/>
        <button className="fullscreen-toggle" type="button" onClick={enterFullscreen} aria-label={t.fullscreen} title={t.fullscreen}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>
          </svg>
        </button>
      </div>
    </header>
    {children}
  </div>;
}

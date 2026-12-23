"use client";
import Link from "next/link";
import config from "../config/events.json";
import {useLanguage, localizedTarget} from "./language";

export default function Home() {
  const {locale,t} = useLanguage();
  return <main className="home-screen">
    <section className="home-content">
      <h1>Direct Soon</h1>
      <p className="home-subtitle">{t.subtitle}</p>
      <nav className="event-links" aria-label={t.events}>
        {[["christmas","noel"],["new-year","nouvel-an"]].map(([id,slug])=><Link className="event-link" key={id} href={'/'+slug}>
          <img className="event-thumbnail" src={'/'+id+'.svg'} alt="" width="240" height="110"/>
          <span className="event-link-name">{t[id]}</span>
          <span className="event-link-date">{localizedTarget(config[id].target,locale)}</span>
        </Link>)}
      </nav>
    </section>
  </main>;
}

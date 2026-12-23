import Link from "next/link";
import config from "../config/events.json";
import { formatTarget } from "../lib/events.mjs";

export default function Home() {
  return <main className="home-screen">
    <section className="home-content">
      <h1>Direct Soon</h1>
      <p className="home-subtitle">Les décomptes des fêtes</p>
      <nav className="event-links" aria-label="Événements">
        {["christmas","new-year"].map(id=><Link className="event-link" key={id} href={'/'+id}>
          <span className="event-link-name">{config[id].label}</span>
          <span className="event-link-date">{formatTarget(config[id].target)}</span>
        </Link>)}
      </nav>
    </section>
  </main>;
}

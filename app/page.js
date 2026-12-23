import Link from "next/link";
import { Header, Footer } from "./chrome";
import { ChristmasArt, NewYearArt } from "./art";
import { Arrow, Spark } from "./icons";
import config from "../config/events.json";
import { formatTarget } from "../lib/events.mjs";

const events = [
  {slug:"christmas", art:<ChristmasArt/>},
  {slug:"new-year", art:<NewYearArt/>}
];

export default function Home() {
  return <div className="site-shell">
    <Header/>
    <main className="home-main">
      <section className="hero">
        <div className="hero-spark hero-spark-left"><Spark size={25}/></div>
        <div className="hero-spark hero-spark-right"><Spark size={19}/></div>
        <div className="eyebrow"><Spark size={15}/> LES DÉCOMPTES DES FÊTES</div>
        <h1>Les fêtes <span>approchent.</span></h1>
        <p>Choisissez votre événement et suivez le temps qui reste,<br className="desktop-break"/> à votre heure locale.</p>
      </section>
      <section className="events-section" aria-labelledby="events-title">
        <div className="section-heading"><h2 id="events-title">Les événements</h2><span>02 événements</span></div>
        <div className="event-grid">
          {events.map(event => <Link href={'/'+event.slug} className={'event-card '+event.slug} key={event.slug} aria-label={'Suivre le décompte : '+config[event.slug].label}>
            <div className="art-wrap">{event.art}</div>
            <div className="card-content">
              <div><p className="event-date">{formatTarget(config[event.slug].target)}</p><h3>{config[event.slug].label}</h3></div>
              <span className="card-arrow"><Arrow/></span>
            </div>
          </Link>)}
        </div>
      </section>
    </main>
    <Footer/>
  </div>;
}

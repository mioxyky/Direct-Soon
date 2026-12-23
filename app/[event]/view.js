"use client";

import { useEffect, useState } from "react";
import config from "../../config/events.json";
import { getEventState, splitDuration, formatClock } from "../../lib/events.mjs";
import { Header, Footer } from "../chrome";
import { Snow, Fireworks } from "../effects";

const units = ["jours", "heures", "minutes", "secondes"];

export default function EventView({id}) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update, 200);
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pageshow", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pageshow", update);
    };
  }, []);
  const state = now ? getEventState(id, now, config) : null;
  const showClock = state ? state.showClock : id === "christmas";
  const values = state ? splitDuration(state.remaining) : [0,0,0,0];
  return <div className={'site-shell detail-shell '+id}>
    <Header detail/>
    {state?.decorated && <Snow/>}
    {state?.fireworks && <Fireworks target={state.target.getTime()}/>}
    <main className={'detail-main '+(showClock ? "clock-mode" : "count-mode")}>
      <div className="detail-label"><span className="label-line"/>{config[id].label}<span className="label-line"/></div>
      <div className="display-stack">
        <div className="clock-slot" aria-hidden={!showClock}>
          <div className="clock-value">{now ? formatClock(now) : "--:--:--"}</div>
          <div className="clock-caption">Heure locale</div>
        </div>
        <div className="countdown" role="timer" aria-label="Temps restant">
          {values.map((value,i) => <div className="count-unit" key={units[i]}>
            <span className="count-value">{String(value).padStart(2,"0")}</span>
            <span className="unit-label">{units[i]}</span>
          </div>)}
        </div>
        <div className="count-caption">Temps restant</div>
      </div>
    </main>
    <Footer/>
  </div>;
}

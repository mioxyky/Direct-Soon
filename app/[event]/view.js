"use client";

import { useEffect, useState } from "react";
import config from "../../config/events.json";
import { getEventState, splitDuration, formatClock } from "../../lib/events.mjs";
import { RollingNumber } from "../rolling";
import { Snow, Fireworks } from "../effects";

const units = ["jours","heures","minutes","secondes"];

export default function EventView({id}) {
  const [now,setNow] = useState(null);
  const [testStart,setTestStart] = useState(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update,100);
    document.addEventListener("visibilitychange",update);
    window.addEventListener("pageshow",update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange",update);
      window.removeEventListener("pageshow",update);
    };
  }, []);
  const state = now ? getEventState(id,now,config) : null;
  const testActive = testStart !== null && now && now.getTime() - testStart < config["new-year"].fireworksSeconds*1000;
  useEffect(() => {
    if (testStart !== null && now && now.getTime() - testStart >= config["new-year"].fireworksSeconds*1000) {
      setTestStart(null);
    }
  }, [now,testStart]);

  const showClock = Boolean(testActive || state?.showClock);
  const values = testActive ? ["00","00","00","00"] : state
    ? splitDuration(state.remaining).map(n=>String(n).padStart(2,"0"))
    : ["--","--","--","--"];
  const time = now ? formatClock(now) : "--:--:--";
  const zone = now && Intl.DateTimeFormat().resolvedOptions().timeZone;
  const date = now?.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  return <main className={'event-screen '+(showClock ? "clock-mode" : "count-mode")}>
    {state?.decorated && <Snow/>}
    {(testActive || state?.fireworks) && <Fireworks target={testActive ? testStart : state.target.getTime()}/>}
    <section className="event-display" aria-label={config[id].label}>
      <h1 className="event-title">{config[id].label}</h1>
      <div className="clock-slot" aria-hidden={!showClock}>
        <div className="digits clock-digits" role="timer" aria-label={time}>
          {time.split(":").map((pair,i)=><span className={'part'+(i===2 ? " seconds" : "")} key={i}>
            {i>0 && <span className="separator" aria-hidden="true">:</span>}
            <RollingNumber value={pair}/>
          </span>)}
        </div>
        <p className="date">{date || "Chargement…"}</p>
        <p className="zone">Heure locale{zone ? " · "+zone.replaceAll("_"," ") : ""}</p>
      </div>
      <div className="countdown" role="timer" aria-label={values.map((v,i)=>v+" "+units[i]).join(", ")}>
        {values.map((value,i)=><div className={'count-unit'+(i===3 ? " seconds" : "")} key={units[i]}>
          <span className="count-value"><RollingNumber value={value}/></span>
          <span className="unit-label">{units[i]}</span>
        </div>)}
      </div>
      <p className="count-caption">Temps restant</p>
    </section>
    {/* Temporary control for previewing the New Year animation. */}
    {id === "new-year" && <button className="test-fireworks" type="button"
      onClick={()=>{ if(testActive) setTestStart(null); else { const time = Date.now(); setNow(new Date(time)); setTestStart(time); } }}>
      {testActive ? "Arrêter le test" : "Tester les feux"}
    </button>}
  </main>;
}

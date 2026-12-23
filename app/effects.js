"use client";

import { useEffect, useRef } from "react";

export function Snow() {
  return <div className="snow-layer" aria-hidden="true">
    {Array.from({length:42},(_,i)=><i key={i} style={{
      left: ((i*73+11)%100)+'%',
      '--size': (2+i%4)+'px',
      '--duration': (9+i%9)+'s',
      '--delay': (-((i*7)%19))+'s',
      '--drift': ((i%2 ? 1 : -1)*(18+i%35))+'px'
    }}/>)}
    <EvergreenCorner side="left"/><EvergreenCorner side="right"/>
  </div>;
}

function random(seed) {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export function Fireworks({target}) {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    let frame;
    let width, height;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = width*dpr;
      el.height = height*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    resize();
    window.addEventListener("resize", resize);
    const colors = ["#ffd38b","#b6a2ff","#8cd6ff","#ff9bb5","#a9f4d0"];
    const draw = () => {
      const now = new Date();
      const elapsed = (now.getTime() - target)/1000;
      ctx.clearRect(0,0,width,height);
      ctx.globalCompositeOperation = "lighter";
      // Only draw launches and particles that can still be visible.
      const first = Math.max(0, Math.floor((elapsed - 4.5) / .72));
      const last = Math.floor(elapsed / .72);
      for (let n=first; n<=last; n++) {
        const age = elapsed - n*.72;
        const flight = .85 + random(n+11)*.65;
        const x = width*(.08+random(n+1)*.84);
        const y = height*(.12+random(n+21)*.48);
        const color = colors[n%colors.length];
        if (age >= 0 && age < flight) {
          const t = age/flight;
          const px = x + (1-t)*(random(n+7)-.5)*width*.12;
          const py = height + (y-height)*(1-(1-t)*(1-t));
          ctx.strokeStyle = color;
          ctx.globalAlpha = .85;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px,Math.min(height,py+20+25*(1-t))); ctx.stroke();
        }
        const t = age-flight;
        if (t >= 0 && t < 2.5) {
          for (let j=0;j<68;j++) {
            const angle = j/68*Math.PI*2;
            const speed = (45+random(n*101+j+2)*85)*Math.min(width,height)/650;
            const r = speed*(1-Math.exp(-t*1.6));
            const px = x+Math.cos(angle)*r;
            const py = y+Math.sin(angle)*r+17*t*t;
            ctx.globalAlpha = Math.max(0,1-t/2.5)*.8;
            ctx.fillStyle = color;
            ctx.beginPath(); ctx.arc(px,py,1.3,0,Math.PI*2); ctx.fill();
            ctx.strokeStyle = color;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px-Math.cos(angle)*5,py-Math.sin(angle)*5); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); };
  }, [target]);
  return <canvas ref={canvas} className="fireworks-layer" aria-hidden="true"/>;
}

function EvergreenCorner({side}) {
  return <svg className={'evergreen-corner '+side} viewBox="0 0 240 180" aria-hidden="true">
    <g fill="none" strokeLinecap="round">
      {[0,1,2,3].map((branch)=>{
        const angle = 10 + branch*19;
        return <g key={branch} transform={'translate(-8 -8) rotate('+angle+')'}>
          <path d="M0 0 Q65 7 151 0" stroke="#527c65" strokeWidth="3"/>
          {Array.from({length:18},(_,i)=><g key={i} transform={'translate('+(i*8+9)+' 3)'}>
            <path d={'M0 0 l'+(10+i%4*2)+' -'+(15+i%3*3)} stroke={i%2 ? "#51846c" : "#6b9b78"} strokeWidth="2"/>
            <path d={'M0 0 l'+(9+i%3*2)+' '+(13+i%4*2)} stroke={i%2 ? "#3c705a" : "#619074"} strokeWidth="2"/>
          </g>)}
        </g>;
      })}
      <path d="M112 12v41M58 34v62" stroke="#c7a46d" strokeWidth="1.5"/>
    </g>
    <g>
      <rect x="106" y="50" width="12" height="8" rx="2" fill="#d9b477"/>
      <circle cx="112" cy="72" r="16" fill="#bb5e57"/>
      <path d="M97 70q15 8 30 0M99 77q13 7 26 0" stroke="#f4c592" strokeWidth="1.5" fill="none"/>
      <ellipse cx="106" cy="63" rx="4" ry="2" fill="#ffd7bc" opacity=".8"/>
      <rect x="53" y="94" width="10" height="7" rx="2" fill="#d9b477"/>
      <circle cx="58" cy="114" r="14" fill="#b79759"/>
      <path d="m46 112 6 6 6-7 6 7 6-6" fill="none" stroke="#ffe0a2" strokeWidth="1.5"/>
    </g>
  </svg>;
}

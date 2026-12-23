const stars = Array.from({length:42}, (_, i) => ({
  x: (i * 83 + 19) % 480, y: (i * 47 + 13) % 205, r: i % 5 === 0 ? 1.8 : .9
}));

function Sky() {
  return <g fill="#e1e9ff">{stars.map((s,i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={.35 + (i % 4) * .17}/>)}</g>;
}

function Fir({x,y,scale=1}) {
  return <g transform={'translate('+x+' '+y+') scale('+scale+')'}>
    <path d="M0 -94 19 -60 10 -61 29 -35 17 -38 39 -8 12 -13 12 0 -12 0 -12 -13 -39 -8 -17 -38 -29 -35 -10 -61 -19 -60Z" fill="#194b49"/>
    <path d="M0 -94 19 -60 7 -65 0 -73 -7 -65 -19 -60Z M-18 -47 0 -54 18 -47 29 -35 10 -40 0 -43 -12 -39 -29 -35Z M-29 -22 0 -29 30 -21 39 -8 14 -14 0 -19 -16 -13 -39 -8Z" fill="#83b5af"/>
    <path d="M-23 -30 0 -36 23 -30 M-12 -55 0 -60 12 -55" stroke="#43847a" fill="none" strokeWidth="2"/>
  </g>;
}

export function ChristmasArt() {
  return <svg className="event-art" viewBox="0 0 480 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="christmas-sky"><stop stopColor="#285b66"/><stop offset="1" stopColor="#102d3a"/></radialGradient>
      <linearGradient id="bauble" x2=".8" y2="1"><stop stopColor="#ffb5a0"/><stop offset=".4" stopColor="#df6356"/><stop offset="1" stopColor="#983b45"/></linearGradient>
      <clipPath id="ornament-clip"><circle cx="251" cy="111" r="52"/></clipPath>
    </defs>
    <path fill="url(#christmas-sky)" d="M0 0h480v220H0z"/>
    <Sky/>
    <circle cx="250" cy="108" r="76" fill="#f3b981" opacity=".06"/>
    <path d="M0 170q75-26 150 1t154-3 176-8v60H0Z" fill="#416d75"/>
    <path d="M0 188q91-19 168 5t156-2 156-9v38H0Z" fill="#8caeb3"/>
    <Fir x={39} y={191} scale={.72}/><Fir x={90} y={185} scale={.48}/>
    <Fir x={420} y={195} scale={.9}/><Fir x={462} y={195} scale={.52}/>
    <path d="M251 0v52" stroke="#d2af77" strokeWidth="1.8"/>
    <rect x="239" y="52" width="24" height="13" rx="3" fill="#dbb779"/>
    <circle cx="251" cy="111" r="52" fill="url(#bauble)"/>
    <g clipPath="url(#ornament-clip)" fill="none" stroke="#ffd6a2" strokeWidth="2.3" opacity=".9">
      <path d="M194 96q57 18 115 0M194 103q57 18 115 0M194 132q57 18 115 0"/>
      <path d="m209 114 6 8 6-6 7 9 7-6 7 8 7-7 7 8 7-8 7 5 7-9 7 5 8-10"/>
    </g>
    <ellipse cx="227" cy="83" rx="10" ry="5" transform="rotate(-35 227 83)" fill="#ffd7bc" opacity=".7"/>
    <path d="M0 0q68 14 128 0M0 10q45 28 103 29M480 0q-54 15-103 10" stroke="#497b69" strokeWidth="6" fill="none"/>
    {Array.from({length:12},(_,i)=><path key={i} d={'M'+(i*9)+' '+(9+i*2)+' l-8 14 m8-14 3 15'} stroke="#568c73" strokeWidth="2.5" strokeLinecap="round"/>)}
  </svg>;
}

function Burst({x,y,r,color}) {
  return <g transform={'translate('+x+' '+y+')'} stroke={color} fill="none" strokeLinecap="round">
    {Array.from({length:32},(_,i)=>{
      const a=i*Math.PI*2/32, length=r*(.76+(i%3)*.12);
      const c=Math.cos(a), s=Math.sin(a);
      return <g key={i}>
        <path d={'M'+(c*r*.19)+' '+(s*r*.19)+' Q'+(c*length*.68)+' '+(s*length*.68-3)+' '+(c*length)+' '+(s*length+3)} strokeWidth={i%3===0?2:1.2} opacity=".9"/>
        <circle cx={c*(length+4)} cy={s*(length+4)+4} r="1.5" fill={color} stroke="none"/>
      </g>;
    })}
    <circle r="3" fill={color} stroke="none"/>
  </g>;
}

export function NewYearArt() {
  return <svg className="event-art" viewBox="0 0 480 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><radialGradient id="year-sky"><stop stopColor="#463761"/><stop offset="1" stopColor="#211f40"/></radialGradient></defs>
    <path fill="url(#year-sky)" d="M0 0h480v220H0z"/>
    <Sky/>
    <Burst x={230} y={83} r={62} color="#f4c884"/>
    <Burst x={346} y={63} r={34} color="#c5a6ff"/>
    <Burst x={129} y={105} r={30} color="#9dbeff"/>
    <path d="M0 205h480v15H0Z" fill="#171c34"/>
    {Array.from({length:30},(_,i)=>{
      const h=12+(i*29%36), x=i*17;
      return <g key={i}><path d={'M'+x+' 210v-'+h+'h13v'+h+'Z'} fill="#191c35"/>
        {Array.from({length:3},(_,j)=><path key={j} d={'M'+(x+3+j*3)+' '+(215-h)+'v3'} stroke="#e8bc83" strokeWidth="1.5" opacity=".7"/>)}
      </g>;
    })}
    <path d="M0 214q120-9 240 0t240-2v8H0Z" fill="#11172a"/>
  </svg>;
}

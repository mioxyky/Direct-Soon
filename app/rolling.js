"use client";

import { useState } from "react";

function RollingDigit({digit}) {
  const [frame,setFrame] = useState({digit,previous:null,step:0});
  if (frame.digit !== digit) {
    setFrame({digit,previous:frame.digit === "-" ? null : frame.digit,step:frame.step+1});
  }
  return <span className="rolling-digit" aria-hidden="true">
    {frame.previous !== null && <span className="digit-out" key={'out-'+frame.step}>{frame.previous}</span>}
    <span className={frame.previous === null ? "digit-static" : "digit-in"} key={'in-'+frame.step}>{frame.digit}</span>
  </span>;
}

export function RollingNumber({value}) {
  return <span className="number-pair" aria-hidden="true">
    {[...String(value)].map((digit,i)=><RollingDigit key={i} digit={digit}/>)}
  </span>;
}

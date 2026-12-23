import Link from "next/link";
import { BrandMark, Arrow } from "./icons";

export function Header({detail = false}) {
  return <header className="site-header">
    <div className="header-inner">
      <Link href="/" className="brand" aria-label="Direct Soon, accueil"><span className="brand-mark"><BrandMark/></span><span>Direct <b>Soon</b></span></Link>
      <div className="header-actions">
        {detail && <Link href="/" className="back-link"><Arrow back/> <span>Accueil</span></Link>}
        <span className="local-pill"><i/> Heure locale</span>
      </div>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer"><span>Direct Soon</span><span>Le temps des fêtes, en direct.</span></footer>;
}

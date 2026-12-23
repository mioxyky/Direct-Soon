import "./globals.css";
import DisplayShell from "./display-shell";
import {LanguageProvider} from "./language";

export const metadata = {
  title: "Direct Soon — Les décomptes des fêtes",
  description: "Suivez Noël et le Nouvel An en direct, à votre heure locale.",
  icons: {icon:"/logo.svg"}
};

const themeInit = `try{var t=localStorage.getItem("direct-soon-theme");if(["auto","light","dark","oled"].includes(t))document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({children}) {
  return <html lang="fr" data-theme="auto" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:themeInit}}/></head>
    <body><LanguageProvider><DisplayShell>{children}</DisplayShell></LanguageProvider></body>
  </html>;
}

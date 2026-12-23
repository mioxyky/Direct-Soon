import "./globals.css";

export const metadata = {
  title: "Direct Soon — Les décomptes des fêtes",
  description: "Suivez Noël et le Nouvel An en direct, à votre heure locale."
};

export default function RootLayout({ children }) {
  return <html lang="fr"><body>{children}</body></html>;
}

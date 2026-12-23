import { notFound } from "next/navigation";
import EventView from "./view";

const routes = {christmas:"christmas", "new-year":"new-year", noel:"christmas", "nouvel-an":"new-year"};
export function generateStaticParams() {
  return Object.keys(routes).map(event=>({event}));
}

export async function generateMetadata({params}) {
  const {event} = await params;
  return {title:(routes[event] === "christmas" ? "Noël" : "Nouvel An") + " — Direct Soon"};
}

export default async function EventPage({params}) {
  const {event} = await params;
  if (!Object.hasOwn(routes,event)) notFound();
  return <EventView id={routes[event]}/>;
}

import { notFound } from "next/navigation";
import EventView from "./view";

export function generateStaticParams() {
  return [{event:"christmas"}, {event:"new-year"}];
}

export async function generateMetadata({params}) {
  const {event} = await params;
  return {title: (event === "christmas" ? "Noël" : "Nouvel An") + " — Direct Soon"};
}

export default async function EventPage({params}) {
  const {event} = await params;
  if (!["christmas", "new-year"].includes(event)) notFound();
  return <EventView id={event}/>;
}

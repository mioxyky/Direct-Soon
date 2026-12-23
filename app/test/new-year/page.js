import EventView from "../../[event]/view";

export const metadata = {title:"Test Nouvel An — Direct Soon", robots:{index:false,follow:false}};

export default function TestPage() {
  return <EventView id="new-year" testEnabled/>;
}

import type { Metadata } from "next";
import PageTop from "@/components/PageTop";
import { loadout } from "@/content/extra";
export const metadata: Metadata = { title: "Hardware", description: "The laptops and phones Prakarsh Goel uses.", alternates: { canonical: "/loadout" } };
export default function LoadoutPage() {
  return (
    <>
      <PageTop title="Hardware"><p>{loadout.quote}</p></PageTop>
      <ul className="wrap kit">
        {[...loadout.hardware, ...loadout.phones].map((h) => <li key={h.name}><a href={h.url} target="_blank" rel="noreferrer"><b>{h.name}</b><span>{h.note}</span><span>{h.os}</span></a></li>)}
      </ul>
    </>
  );
}

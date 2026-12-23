"use client";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
// Bengaluru time, to the minute, so people know whether to expect a quick reply.
export default function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timezone }).format(new Date()));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return <>{t ? `It’s ${t} in Bengaluru.` : "Based in Bengaluru."}</>;
}

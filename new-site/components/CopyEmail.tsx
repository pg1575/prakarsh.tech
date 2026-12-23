"use client";
import { useState } from "react";
export default function CopyEmail({ value }: { value: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const copy = () => {
    const done = (s: "ok" | "fail") => { setState(s); setTimeout(() => setState("idle"), 2000); };
    if (!navigator.clipboard) return done("fail");
    navigator.clipboard.writeText(value).then(() => done("ok"), () => done("fail"));
  };
  return <button className="btn line" onClick={copy}><span aria-live="polite">{state === "ok" ? "Copied" : state === "fail" ? "Couldn’t copy. Select the address above" : "Copy address"}</span></button>;
}

"use client";
import { useState } from "react";
import { Copy as CopyIcon, Check } from "./icons";
export default function CopyBtn({ value, label }: { value: string; label: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button className={ok ? "ok" : ""} aria-label={`Copy ${label}`} onClick={() => navigator.clipboard.writeText(value).then(() => { setOk(true); setTimeout(() => setOk(false), 1300); }).catch(() => {})}>
      {ok ? <Check /> : <CopyIcon />}
    </button>
  );
}

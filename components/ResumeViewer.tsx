"use client";
import { useState } from "react";
export default function ResumeViewer({ pages }: { pages: string[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="window resume-win" data-mm>
      <div className="window-bar"><i /><i /><i /><span>resume.pdf · page {i + 1} of {pages.length}</span></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="window-body"><img src={pages[i]} alt={`Resume page ${i + 1}`} /></div>
      {pages.length > 1 && (
        <div style={{ display: "flex", justifyContent: "space-between", padding: 10 }}>
          <button className="chip" disabled={i === 0} onClick={() => setI(i - 1)}>‹ Prev</button>
          <button className="chip" disabled={i === pages.length - 1} onClick={() => setI(i + 1)}>Next ›</button>
        </div>
      )}
    </div>
  );
}

"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Global effects: loading curtain (once per session), cursor bloom, scroll progress bar, page minimap.
export default function Chrome() {
  const bar = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    try { sessionStorage.setItem("pg-loaded", "1"); } catch {}
    const t = setTimeout(() => html.setAttribute("data-loaded", "1"), 1500);

    let raf = 0;
    const move = (e: PointerEvent) => {
      html.classList.add("bloom-on");
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        html.style.setProperty("--mx", `${e.clientX}px`);
        html.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    const leave = () => html.classList.remove("bloom-on");
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => { clearTimeout(t); removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, []);

  useEffect(() => {
    const build = () => {
      const H = document.documentElement.scrollHeight;
      if (!inner.current) return;
      inner.current.querySelectorAll("i").forEach((n) => n.remove());
      const box = inner.current.getBoundingClientRect().height;
      document.querySelectorAll<HTMLElement>("[data-mm]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const top = ((r.top + scrollY) / H) * box;
        const h = Math.max(3, (r.height / H) * box - 3);
        const i = document.createElement("i");
        i.style.top = `${top}px`; i.style.height = `${h}px`;
        inner.current!.appendChild(i);
      });
    };
    const update = () => {
      const H = document.documentElement.scrollHeight;
      const max = H - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      const mm = inner.current?.parentElement;
      if (mm) mm.style.opacity = max - scrollY < 260 ? "0" : "1";
      if (view.current && inner.current) {
        const box = inner.current.getBoundingClientRect().height;
        view.current.style.top = `${8 + (scrollY / H) * box}px`;
        view.current.style.height = `${Math.max(10, (innerHeight / H) * box)}px`;
        const mid = scrollY + innerHeight / 2;
        const blocks = inner.current.querySelectorAll("i");
        document.querySelectorAll<HTMLElement>("[data-mm]").forEach((el, k) => {
          const r = el.getBoundingClientRect();
          const a = r.top + scrollY, b = a + r.height;
          blocks[k]?.classList.toggle("on", mid >= a && mid < b);
        });
      }
    };
    const id = setTimeout(() => { build(); update(); }, 300);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", () => { build(); update(); });
    return () => { clearTimeout(id); removeEventListener("scroll", update); };
  }, [path]);

  return (
    <>
      <div className="progress" aria-hidden><i ref={bar} /></div>
      <div className="cursor-bloom" aria-hidden />
      <div className="minimap" aria-hidden>
        <div className="minimap-inner" ref={inner} />
        <div className="minimap-view" ref={view} />
      </div>
    </>
  );
}

export default function Head({ label, title, lede, children, narrow }: { label: string; title: string; lede?: string; children?: React.ReactNode; narrow?: boolean }) {
  return (
    <header className={`page-head${narrow ? " narrow" : ""}`} data-mm>
      <p className="eyebrow">§00 · {label}</p>
      <h1 className="glow-text">{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </header>
  );
}

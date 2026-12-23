// The evidence line for a claim. Hidden until the visitor turns Sources on.
export default function Src({ children }: { children: string }) {
  return <small className="src">Source: {children}</small>;
}

export default function PageTop({ title, children }: { title: string; children?: React.ReactNode }) {
  return <header className="page-top wrap"><h1>{title}</h1>{children && <div className="page-lede">{children}</div>}</header>;
}

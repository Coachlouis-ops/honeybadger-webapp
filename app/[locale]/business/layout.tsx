import "./business.css";

export default function BusinessLayout({ children }: { children: React.ReactNode }) {
  return <section className="section"><div className="wrap">{children}</div></section>;
}

import "./compatibility.css";

export default function CompatibilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="section">
      <div className="wrap">{children}</div>
    </section>
  );
}

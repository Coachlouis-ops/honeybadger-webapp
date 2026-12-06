import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>That page is not here</h1>
        </div>
        <p className="lede">The shop is still open.</p>
        <Link className="btn btn-primary" href="/shop">
          See the shop
        </Link>
      </div>
    </section>
  );
}

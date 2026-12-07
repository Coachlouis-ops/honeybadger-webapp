import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplyControl } from "@/components/apply-control";
import { ProductPhoto } from "@/components/product-photo";
import {
  getShopItem,
  shopItems,
  statusLabel,
} from "@/lib/shop-items";
import { site } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return shopItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getShopItem(slug);
  if (!item) {
    return { title: "Not found" };
  }

  return {
    title: item.name,
    description: `${item.description} Applications are not open yet. ${site.legalLine}`,
    alternates: { canonical: `/shop/${item.slug}` },
    openGraph: {
      title: item.name,
      description: item.description,
      url: `/shop/${item.slug}`,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const item = getShopItem(slug);
  if (!item) {
    notFound();
  }

  return (
    <section className="section">
      <div className="wrap product-layout">
        <ProductPhoto item={item} />
        <div className="product-copy">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/shop">Shop</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{item.name}</span>
          </nav>
          {item.status ? (
            <span className={`badge badge-${item.status}`}>
              {statusLabel(item.status)}
            </span>
          ) : null}
          <h1>{item.name}</h1>
          <p className="core">{item.description}</p>
          {item.detail ? <p>{item.detail}</p> : null}
          <h2>What it was built for</h2>
          <p>{item.built_for}</p>
          <h2>Where else it can be used</h2>
          <ul>
            {item.also_works_for.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
          {item.note ? <p className="not-this">{item.note}</p> : null}
          <div className="card-actions" style={{ marginTop: 18 }}>
            <ApplyControl item={item} />
          </div>
          <p className="secondary-path">
            <Link href="/shop">Back to the shop</Link>
            {" · "}
            <Link href="/contact">Ask a question</Link>
          </p>
          <p className="legal">{site.legalLine}</p>
          <p className="legal">{site.notAPromise}</p>
        </div>
      </div>
    </section>
  );
}

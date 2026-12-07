import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  const actions = await getTranslations("actions");

  return (
    <section className="section">
      <div className="wrap">
        <div className="page-intro">
          <h1>{t("title")}</h1>
        </div>
        <p className="lede">{t("lede")}</p>
        <Link className="btn btn-primary" href="/shop">
          {actions("seeShop")}
        </Link>
      </div>
    </section>
  );
}

import { setRequestLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";

type PageProps = { params: Promise<{ locale: string }> };

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  redirect({ href: "/privacy", locale });
}

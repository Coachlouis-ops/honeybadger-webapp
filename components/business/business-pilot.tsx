"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { BarSegment, BizStep, BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";

function More({ children, label }: { children: string; label: string }) {
  return (
    <details className="biz-more">
      <summary>{label}</summary>
      <p>{children}</p>
    </details>
  );
}

function StepIcon({ icon }: { icon: BizStep["icon"] }) {
  if (icon === "search") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M15 15l5 5" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (icon === "chart") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 18V8M10 18V4M16 18v-6M22 18H2" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (icon === "lead") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M6 19c1.2-3 3.2-4.5 6-4.5S16.8 16 18 19" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (icon === "box") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 8l8-4 8 4v8l-8 4-8-4V8z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 12V4M4 8l8 4 8-4" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (icon === "tag") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 12l8-8h6v6l-8 8-6-6z" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="15" cy="9" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (icon === "paid") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M8 12l3 3 5-6" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16v10H7l-3 3V6z" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function amountText(
  total: number,
  suffix: string,
  kind: "money" | "sales",
  sale: string,
  sales: string,
) {
  if (kind === "sales") {
    return `${total} ${total === 1 ? sale : sales} ${suffix}`;
  }
  return `${formatRand(total)} ${suffix}`;
}

function Stack({
  segments,
  label,
  total,
  max,
  suffix,
  maxPx,
  kind,
  sale,
  sales,
}: {
  segments: BarSegment[];
  label: string;
  total: number;
  max: number;
  suffix: string;
  maxPx: number;
  kind: "money" | "sales";
  sale: string;
  sales: string;
}) {
  const height = Math.max(28, Math.round((maxPx * total) / max));
  return (
    <div className="biz-bar-col">
      <div className="biz-stack" style={{ height }} aria-hidden="true">
        {segments.map((segment) => (
          <div
            key={`${segment.tone}-${segment.amount}`}
            className={`biz-seg ${segment.tone === "purple" ? "retainers" : segment.tone === "orange" ? "ads" : segment.tone === "pink" ? "posts" : "leads"}`}
            style={{ flex: segment.amount }}
          />
        ))}
      </div>
      <strong>{label}</strong>
      <span>{amountText(total, suffix, kind, sale, sales)}</span>
    </div>
  );
}

export function BusinessPilot({ data }: { data: BusinessPageData }) {
  const t = useTranslations("biz");
  const [step, setStep] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const slide = data.slides[step];

  useEffect(() => {
    if (step === 0) return;
    headingRef.current?.focus();
    document.querySelector(".biz-slides")?.scrollIntoView({ block: "start" });
  }, [step]);

  if (!slide) return null;

  function onKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" && step < data.slides.length - 1) {
      event.preventDefault();
      setStep(step + 1);
    }
    if (event.key === "ArrowLeft" && step > 0) {
      event.preventDefault();
      setStep(step - 1);
    }
  }

  const last = step === data.slides.length - 1;
  const monthlyMax = slide.money
    ? Math.max(slide.money.lowTotal, slide.money.highTotal)
    : 1;
  const moneyKind = slide.money?.kind ?? "money";
  const periodHeading = slide.money?.periodHeading ?? t("everyMonth");
  const amountSuffix = slide.money?.totalSuffix || t("perMonth");
  const said = (total: number, suffix: string) =>
    amountText(total, suffix, moneyKind, t("sale"), t("sales"));

  return (
    <div className="biz">
      <p className="biz-kicker">{data.kicker}</p>
      {data.mark ? (
        <Image
          className="biz-mark"
          src={data.mark.src}
          alt={data.mark.alt}
          width={64}
          height={64}
        />
      ) : null}
      <h1 className={data.title.length > 28 ? "biz-title compact" : "biz-title"}>{data.title}</h1>
      <p>{data.lede}</p>
      {data.hero ? (
        <Image
          className={
            data.hero.frame === "poster"
              ? "biz-hero poster"
              : data.hero.frame === "shop"
                ? "biz-hero shop"
                : "biz-hero"
          }
          src={data.hero.src}
          alt={data.hero.alt}
          width={data.hero.frame === "poster" ? 1080 : 1200}
          height={data.hero.frame === "poster" ? 1920 : 900}
          sizes="(max-width: 800px) 100vw, 640px"
          priority
        />
      ) : null}
      <div className="biz-strip" aria-label={data.stepsLabel}>
        {data.steps.map((item) => (
          <div key={item.label} className={item.main ? "biz-step main" : "biz-step"}>
            <StepIcon icon={item.icon} />
            <strong>{item.label}</strong>
            {item.hint ? <span>{item.hint}</span> : null}
          </div>
        ))}
      </div>
      <Link className="btn btn-primary btn-pulse" href={data.testPath}>
        {t("testCta")}
      </Link>
      <div
        className="biz-slides"
        role="region"
        aria-roledescription="slideshow"
        aria-label={t("about")}
        tabIndex={0}
        onKeyDown={onKeys}
      >
        <p className="biz-kicker" aria-live="polite">
          {t("count", { n: step + 1, total: data.slides.length })}
        </p>
        <div className="fit-progress" aria-hidden="true">
          <span style={{ width: `${((step + 1) / data.slides.length) * 100}%` }} />
        </div>
        <section className="biz-section">
          <h2 ref={headingRef} tabIndex={-1}>
            {slide.title}
          </h2>
          {slide.intro ? <p>{slide.intro}</p> : null}
          {slide.badge ? (
            <p className={slide.country ? "biz-badge country" : "biz-badge"}>{slide.badge}</p>
          ) : null}
          {slide.cards ? (
            <div className="biz-cards">
              {slide.cards.map((card) => (
                <article
                  key={card.title}
                  className={`biz-card${card.good ? " good" : ""}${card.strong ? " strong" : ""}`}
                >
                  <b>{card.title}</b>
                  <span>{card.text}</span>
                </article>
              ))}
            </div>
          ) : null}
          {slide.money ? (
            <div className="biz-money">
              <p className="biz-note">{t("example")}</p>
              <h3>{periodHeading}</h3>
              <div
                className="biz-bars"
                aria-label={`${periodHeading}, ${t("low")} ${said(slide.money.lowTotal, amountSuffix)} ${t("high")} ${said(slide.money.highTotal, amountSuffix)}`}
              >
                <Stack
                  segments={slide.money.lowSegments}
                  label={t("low")}
                  total={slide.money.lowTotal}
                  max={monthlyMax}
                  suffix={amountSuffix}
                  maxPx={64}
                  kind={moneyKind}
                  sale={t("sale")}
                  sales={t("sales")}
                />
                <Stack
                  segments={slide.money.highSegments}
                  label={t("high")}
                  total={slide.money.highTotal}
                  max={monthlyMax}
                  suffix={amountSuffix}
                  maxPx={64}
                  kind={moneyKind}
                  sale={t("sale")}
                  sales={t("sales")}
                />
              </div>
              {slide.money.onceOff ? (
                <>
                  <h3>{slide.money.onceOff.heading || t("onceHeading")}</h3>
                  <div
                    className="biz-bars"
                    aria-label={`${slide.money.onceOff.heading || t("onceHeading")}, ${t("low")} ${said(slide.money.onceOff.low, t("once"))} ${t("high")} ${said(slide.money.onceOff.high, t("once"))}`}
                  >
                    <Stack
                      segments={
                        slide.money.onceOff.lowSegments ?? [
                          { amount: slide.money.onceOff.low, tone: "orange" },
                        ]
                      }
                      label={t("low")}
                      total={slide.money.onceOff.low}
                      max={Math.max(slide.money.onceOff.low, slide.money.onceOff.high)}
                      suffix={t("once")}
                      maxPx={52}
                      kind={moneyKind}
                      sale={t("sale")}
                      sales={t("sales")}
                    />
                    <Stack
                      segments={
                        slide.money.onceOff.highSegments ?? [
                          { amount: slide.money.onceOff.high, tone: "orange" },
                        ]
                      }
                      label={t("high")}
                      total={slide.money.onceOff.high}
                      max={Math.max(slide.money.onceOff.low, slide.money.onceOff.high)}
                      suffix={t("once")}
                      maxPx={52}
                      kind={moneyKind}
                      sale={t("sale")}
                      sales={t("sales")}
                    />
                  </div>
                </>
              ) : null}
              <p className="biz-note">
                {slide.money.foot ?? t("beforeCosts")}
              </p>
            </div>
          ) : null}
          {slide.more || slide.money?.more ? (
            <More label={t("more")}>{slide.more ?? slide.money?.more ?? ""}</More>
          ) : null}
        </section>
        <div className="slide-nav">
          <button
            className="btn btn-secondary"
            type="button"
            disabled={step === 0}
            onClick={() => setStep((value) => Math.max(0, value - 1))}
          >
            {t("back")}
          </button>
          {last ? (
            <Link className="btn btn-primary" href={data.interestPath}>
              {t("details")}
            </Link>
          ) : (
            <button className="btn btn-primary" type="button" onClick={() => setStep(step + 1)}>
              {t("next")}
            </button>
          )}
        </div>
        {last ? (
          <Link className="btn btn-primary btn-pulse" href={data.testPath}>
            {t("testShort")}
          </Link>
        ) : null}
        <p className="fine">
          <Link href="/business/terms">{t("terms")}</Link>
          {" · "}
          <Link href="/business/privacy">{t("privacy")}</Link>
        </p>
      </div>
    </div>
  );
}

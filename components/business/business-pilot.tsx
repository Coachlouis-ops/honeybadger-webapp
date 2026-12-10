"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@/i18n/navigation";
import type { BarSegment, BizStep, BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";

function More({ children }: { children: string }) {
  return (
    <details className="biz-more">
      <summary>Read more</summary>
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

function Stack({
  segments,
  label,
  total,
  max,
  suffix,
}: {
  segments: BarSegment[];
  label: string;
  total: number;
  max: number;
  suffix: string;
}) {
  const height = Math.max(48, Math.round((220 * total) / max));
  return (
    <div className="biz-bar-col">
      <div className="biz-stack" style={{ height }} aria-hidden="true">
        {segments.map((segment) => (
          <div
            key={`${segment.tone}-${segment.amount}`}
            className={`biz-seg ${segment.tone === "purple" ? "retainers" : segment.tone === "orange" ? "ads" : "leads"}`}
            style={{ flex: segment.amount }}
          />
        ))}
      </div>
      <strong>{label}</strong>
      <span>
        About {formatRand(total)} {suffix}
      </span>
    </div>
  );
}

export function BusinessPilot({ data }: { data: BusinessPageData }) {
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

  return (
    <div className="biz">
      <p className="biz-kicker">{data.kicker}</p>
      <h1 className="biz-title">{data.title}</h1>
      <p>{data.lede}</p>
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
        Are you suitable for this business? Take a 1-minute test
      </Link>
      <div
        className="biz-slides"
        role="region"
        aria-roledescription="slideshow"
        aria-label="About this business"
        tabIndex={0}
        onKeyDown={onKeys}
      >
        <p className="biz-kicker" aria-live="polite">
          {step + 1} of {data.slides.length}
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
            <>
              <p className="biz-note">Example only, not a promise</p>
              <div
                className="biz-bars"
                aria-label={`${slide.money.lowLabel} about ${formatRand(slide.money.lowTotal)} and ${slide.money.highLabel} about ${formatRand(slide.money.highTotal)} ${slide.money.totalSuffix}`}
              >
                <Stack
                  segments={slide.money.lowSegments}
                  label={slide.money.lowLabel}
                  total={slide.money.lowTotal}
                  max={monthlyMax}
                  suffix={slide.money.totalSuffix}
                />
                <Stack
                  segments={slide.money.highSegments}
                  label={slide.money.highLabel}
                  total={slide.money.highTotal}
                  max={monthlyMax}
                  suffix={slide.money.totalSuffix}
                />
              </div>
              {slide.money.legend ? (
                <div className="biz-legend">
                  {slide.money.legend.map((item) => (
                    <span key={item.label}>
                      <i
                        style={{
                          background:
                            item.tone === "purple" ? "#660af7" : item.tone === "orange" ? "#ff6b1a" : "#00d4ff",
                        }}
                      />{" "}
                      {item.label}
                    </span>
                  ))}
                </div>
              ) : null}
              {slide.money.onceOff ? (
                <>
                  <h3>{slide.money.onceOff.heading}</h3>
                  <div className="biz-bars" aria-label={slide.money.onceOff.heading}>
                    <Stack
                      segments={[{ amount: slide.money.onceOff.low, tone: "orange" }]}
                      label={slide.money.onceOff.lowLabel}
                      total={slide.money.onceOff.low}
                      max={Math.max(slide.money.onceOff.low, slide.money.onceOff.high)}
                      suffix="once-off"
                    />
                    <Stack
                      segments={[{ amount: slide.money.onceOff.high, tone: "orange" }]}
                      label={slide.money.onceOff.highLabel}
                      total={slide.money.onceOff.high}
                      max={Math.max(slide.money.onceOff.low, slide.money.onceOff.high)}
                      suffix="once-off"
                    />
                  </div>
                </>
              ) : null}
            </>
          ) : null}
          {slide.more || slide.money?.more ? <More>{slide.more ?? slide.money?.more ?? ""}</More> : null}
        </section>
        <div className="slide-nav">
          <button
            className="btn btn-secondary"
            type="button"
            disabled={step === 0}
            onClick={() => setStep((value) => Math.max(0, value - 1))}
          >
            Back
          </button>
          {last ? (
            <Link className="btn btn-primary" href={data.interestPath}>
              Leave your details
            </Link>
          ) : (
            <button className="btn btn-primary" type="button" onClick={() => setStep(step + 1)}>
              Next
            </button>
          )}
        </div>
        {last ? (
          <Link className="btn btn-primary btn-pulse" href={data.testPath}>
            Take the 1-minute test
          </Link>
        ) : null}
        <p className="fine">
          <Link href="/business/terms">Terms</Link>
          {" · "}
          <Link href="/business/privacy">Privacy notice</Link>
        </p>
      </div>
    </div>
  );
}

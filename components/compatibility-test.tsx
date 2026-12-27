"use client";

import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import {
  compatibilityCopy,
  compatibilityQuestions,
  formatCount,
  formatPercent,
  rankAnswers,
  SHOP_LOOKUP_SLUG,
  showsShopNote,
  type CompatibilityLocale,
} from "@/lib/compatibility";
import { getShopItem, localizedShopItem, shopCardPicture } from "@/lib/shop-items";
import Image from "next/image";

export function CompatibilityTest({ locale }: { locale: CompatibilityLocale }) {
  const copy = compatibilityCopy[locale];
  const questions = compatibilityQuestions[locale];
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const ranking = useMemo(() => {
    if (!done || picks.length !== questions.length) return null;
    return rankAnswers(locale, picks);
  }, [done, locale, picks, questions.length]);

  function start() {
    setStarted(true);
    setStep(0);
    setPicks([]);
    setDone(false);
  }

  function choose(optionIndex: number) {
    const next = [...picks.slice(0, step), optionIndex];
    setPicks(next);
    if (step === questions.length - 1) {
      setDone(true);
      return;
    }
    setStep(step + 1);
  }

  function goBack() {
    setStep((value) => Math.max(0, value - 1));
  }

  if (!started) {
    return (
      <section className="compat">
        <div className="compat-main">
          <p className="compat-kicker">Honey Badger</p>
          <h1>{copy.introTitle}</h1>
          <p className="lede">{copy.introBody}</p>
        </div>
        <div className="compat-actions">
          <button className="btn btn-primary" type="button" onClick={start}>
            {copy.start}
          </button>
        </div>
      </section>
    );
  }

  if (done && ranking) {
    return (
      <section className="compat compat-result">
        <div className="compat-main">
          <p className="compat-kicker">{copy.resultKicker}</p>
          <h1>{copy.resultLead}</h1>
          <p className="compat-disclaimer">{copy.disclaimer}</p>
          <ol className="compat-rank">
            {ranking.map((entry, index) => {
              const item = localizedShopItem(
                getShopItem(SHOP_LOOKUP_SLUG[entry.slug])!,
                locale,
              );
              const note = showsShopNote(entry.slug) ? item.tile_badge : undefined;
              return (
                <li key={entry.slug} className="compat-rank-item">
                  <p className="compat-rank-place">{index + 1}</p>
                  <div className="compat-rank-body">
                    <Image
                      className="compat-rank-photo"
                      src={shopCardPicture(item.image)}
                      alt={item.image_alt || item.name}
                      width={600}
                      height={450}
                      sizes="(max-width: 800px) 100vw, 640px"
                    />
                    <div className="compat-rank-top">
                      <h2>{item.name}</h2>
                      <p className="compat-rank-percent">
                        {formatPercent(copy.percent, entry.percent)}
                      </p>
                    </div>
                    {note ? <p className="compat-note">{note}</p> : null}
                    <Link
                      className="btn btn-primary"
                      href={`/business/${entry.slug}`}
                    >
                      {copy.seeBusiness}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="compat-actions compat-actions-inline">
          <button className="btn btn-secondary" type="button" onClick={start}>
            {copy.retake}
          </button>
        </div>
      </section>
    );
  }

  const question = questions[step];
  if (!question) return null;
  const progress = ((step + 1) / questions.length) * 100;

  return (
    <section className="compat">
      <div className="compat-main">
        <p className="compat-kicker">
          {formatCount(copy.count, step + 1, questions.length)}
        </p>
        <div className="compat-progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <h1 className="compat-q">{question.prompt}</h1>
        <div className="compat-options" role="group" aria-label={question.prompt}>
          {question.options.map((option, optionIndex) => {
            const picked = picks[step] === optionIndex;
            return (
              <button
                key={option.text}
                type="button"
                className={picked ? "is-on" : undefined}
                aria-pressed={picked}
                onClick={() => choose(optionIndex)}
              >
                {option.text}
              </button>
            );
          })}
        </div>
      </div>
      {step > 0 ? (
        <div className="compat-actions compat-actions-inline">
          <button className="btn btn-secondary" type="button" onClick={goBack}>
            {copy.back}
          </button>
        </div>
      ) : null}
    </section>
  );
}

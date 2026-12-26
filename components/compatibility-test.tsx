"use client";

import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import {
  compatibilityCopy,
  compatibilityQuestions,
  formatCount,
  scoreCompatibility,
  SHOP_LOOKUP_SLUG,
  showsShopNote,
  type CompatibilityLocale,
} from "@/lib/compatibility";
import { getShopItem, localizedShopItem } from "@/lib/shop-items";

export function CompatibilityTest({ locale }: { locale: CompatibilityLocale }) {
  const copy = compatibilityCopy[locale];
  const questions = compatibilityQuestions[locale];
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const match = useMemo(() => {
    if (!done || picks.length !== questions.length) return null;
    return scoreCompatibility(locale, picks);
  }, [done, locale, picks, questions.length]);

  const matchItem = match
    ? localizedShopItem(getShopItem(SHOP_LOOKUP_SLUG[match])!, locale)
    : null;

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
    if (done) {
      setDone(false);
      setStep(questions.length - 1);
      return;
    }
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

  if (done && match && matchItem) {
    const note = showsShopNote(match) ? matchItem.tile_badge : undefined;
    return (
      <section className="compat">
        <div className="compat-main">
          <p className="compat-kicker">{copy.resultKicker}</p>
          <h1>{matchItem.name}</h1>
          {note ? <p className="compat-note">{note}</p> : null}
          <p className="lede">{copy.resultLead}</p>
          <p className="compat-disclaimer">{copy.disclaimer}</p>
        </div>
        <div className="compat-actions">
          <Link className="btn btn-primary" href={`/business/${match}`}>
            {copy.seeBusiness}
          </Link>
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
      <div className="compat-actions">
        <button
          className="btn btn-secondary"
          type="button"
          disabled={step === 0}
          onClick={goBack}
        >
          {copy.back}
        </button>
      </div>
    </section>
  );
}

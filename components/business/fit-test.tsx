"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import {
  fitVerdict,
  furnitureFitDisclaimer,
  furnitureFitQuestions,
  type FitAnswer,
  type FitOption,
  type FitQuestion,
} from "@/lib/furniture-fit";

const STORAGE_KEY = "hb-furniture-fit";

function mix(seed: number) {
  return function next() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(options: readonly FitOption[], random: () => number) {
  const copy = [...options];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const current = copy[i];
    const swap = copy[j];
    if (!current || !swap) continue;
    copy[i] = swap;
    copy[j] = current;
  }
  return copy;
}

export function FitTest({
  questions = furnitureFitQuestions,
  storageKey = STORAGE_KEY,
  interestPath = "/business/furniture-supplier-search/interest",
}: {
  questions?: readonly FitQuestion[];
  storageKey?: string;
  interestPath?: string;
}) {
  const router = useRouter();
  const [seed] = useState(() => Math.floor(Math.random() * 1_000_000_000));
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<FitOption[]>([]);
  const [done, setDone] = useState(false);
  const [shown, setShown] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const advanceTimer = useRef<number | null>(null);

  const order = useMemo(() => {
    const random = mix(seed);
    return questions.map((question) => shuffle(question.options, random));
  }, [seed, questions]);

  const score = picks.reduce((sum, pick) => sum + pick.points, 0);
  const verdict = fitVerdict(score);
  const question = questions[step];
  const choices = order[step];

  useEffect(() => {
    if (!done || reduceMotion) return;
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 900);
      setShown(Math.round(score * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const revealTimer = window.setTimeout(() => setReveal(true), 980);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(revealTimer);
    };
  }, [done, reduceMotion, score]);

  function choose(option: FitOption) {
    const next = [...picks.slice(0, step), option];
    setPicks(next);
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => {
      if (step === questions.length - 1) {
        const answers: FitAnswer[] = questions.map((item, index) => ({
          question: item.prompt,
          answer: next[index]?.text ?? "",
          points: next[index]?.points ?? 0,
        }));
        const total = next.reduce((sum, pick) => sum + pick.points, 0);
        sessionStorage.setItem(storageKey, JSON.stringify({ score: total, answers }));
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setReduceMotion(reduce);
        setShown(reduce ? total : 0);
        setReveal(reduce);
        setDone(true);
        return;
      }
      setStep(step + 1);
    }, reduceMotion ? 0 : 650);
  }

  function goToForm() {
    router.push(`${interestPath}?score=${score}`);
  }

  if (!question || !choices) return null;

  if (done) {
    return (
      <section className={`fit-result ${verdict}`}>
        {reveal && verdict === "natural" && !reduceMotion ? (
          <div className="fit-confetti" aria-hidden="true">
            {Array.from({ length: 28 }, (_, index) => (
              <i
                key={index}
                style={{
                  left: `${(index * 37) % 100}%`,
                  background: ["#660af7", "#c0c0c0", "#ff2e93", "#00d4ff", "#7cff4f", "#ffc800", "#ff6b1a"][index % 7],
                  animationDelay: `${index * 30}ms`,
                }}
              />
            ))}
          </div>
        ) : null}
        <p className="biz-kicker">Your score</p>
        <p className="fit-score" aria-live="polite">
          {shown}
          <span style={{ fontSize: 28 }}>/20</span>
        </p>
        {reveal && verdict === "natural" ? (
          <>
            <h1 className="fit-verdict">YOU&apos;RE A NATURAL FIT!</h1>
            <p className="biz-badge">Strong fit</p>
            <p>You have what it takes to run this business.</p>
            <button className="btn btn-primary" type="button" onClick={goToForm}>
              Yes, I want this business
            </button>
          </>
        ) : null}
        {reveal && verdict === "even" ? (
          <>
            <h1 className="fit-verdict">IT&apos;S A 50/50</h1>
            <p>You could make it work with training and support from HB. Let&apos;s talk.</p>
            <button className="btn btn-primary" type="button" onClick={goToForm}>
              Talk to us
            </button>
          </>
        ) : null}
        {reveal && verdict === "not-now" ? (
          <>
            <h1 className="fit-verdict">NOT THE RIGHT FIT RIGHT NOW</h1>
            <p>This business may not suit you today. Have a look at our other businesses.</p>
            <Link className="btn btn-primary" href="/shop">
              See other businesses
            </Link>
            <button className="btn btn-secondary" type="button" onClick={goToForm}>
              Talk to us anyway
            </button>
          </>
        ) : null}
        {reveal ? <p className="fine">{furnitureFitDisclaimer}</p> : null}
      </section>
    );
  }

  const progress = ((step + 1) / questions.length) * 100;

  return (
    <section>
      <p className="biz-kicker">
        {step + 1} of {questions.length}
      </p>
      <div className="fit-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <h1 className="fit-q">{question.prompt}</h1>
      <div className="fit-options" role="group" aria-label={question.prompt}>
        {choices.map((option) => {
          const picked = picks[step]?.text === option.text;
          return (
            <button
              key={option.text}
              type="button"
              className={picked ? "is-on" : undefined}
              aria-pressed={picked}
              onClick={() => choose(option)}
            >
              {picked ? (
                <span className="fit-tick" aria-hidden="true">
                  ✓
                </span>
              ) : null}
              {option.text}
            </button>
          );
        })}
      </div>
      <button
        className="btn btn-secondary"
        type="button"
        disabled={step === 0}
        onClick={() => {
          if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
          setStep((value) => Math.max(0, value - 1));
        }}
      >
        Back
      </button>
    </section>
  );
}

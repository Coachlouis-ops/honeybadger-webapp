"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type BetterLifeSlide = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const INTERVAL_MS = 5200;

export function BetterLifeCarousel({
  slides,
  label,
  prevLabel,
  nextLabel,
}: {
  slides: BetterLifeSlide[];
  label: string;
  prevLabel: string;
  nextLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const measure = () => {
      const first = slideRefs.current[0];
      const current = slideRefs.current[index];
      if (!first || !current) return;
      const nextOffset = current.offsetLeft - first.offsetLeft;
      const last = slideRefs.current[slideRefs.current.length - 1];
      const trackWidth = last
        ? last.offsetLeft - first.offsetLeft + last.offsetWidth
        : viewport.clientWidth;
      const maxOffset = Math.max(0, trackWidth - viewport.clientWidth);
      setOffset(Math.min(nextOffset, maxOffset));
      if (window.matchMedia("(max-width: 799px)").matches) {
        viewport.style.height = `${current.offsetHeight}px`;
      } else {
        viewport.style.height = "";
      }
    };

    const frame = window.requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    for (const slide of slideRefs.current) {
      if (slide) observer.observe(slide);
    }
    window.addEventListener("resize", measure);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [index, slides.length]);

  const maxIndex = Math.max(0, slides.length - 1);

  useEffect(() => {
    if (paused || reduceMotion || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, slides.length, maxIndex]);

  function go(next: number) {
    if (next < 0) {
      setIndex(maxIndex);
      return;
    }
    if (next > maxIndex) {
      setIndex(0);
      return;
    }
    setIndex(next);
  }

  return (
    <section
      className="life-row"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      onPointerDown={() => setPaused(true)}
      onPointerUp={() => setPaused(false)}
      onPointerCancel={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.changedTouches[0]?.clientX ?? null;
        setPaused(true);
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        const end = event.changedTouches[0]?.clientX;
        touchStartX.current = null;
        setPaused(false);
        if (start == null || end == null) return;
        const delta = end - start;
        if (Math.abs(delta) < 40) return;
        go(delta < 0 ? index + 1 : index - 1);
      }}
    >
      <div className="life-row-inner">
        <div className="life-viewport" ref={viewportRef}>
          <div
            className="life-track"
            style={{ transform: `translateX(-${offset}px)` }}
          >
            {slides.map((slide, slideIndex) => (
              <figure
                className="life-slide"
                key={slide.src}
                ref={(node) => {
                  slideRefs.current[slideIndex] = node;
                }}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  sizes="(max-width: 799px) 100vw, 560px"
                  quality={75}
                  loading={slideIndex < 3 ? "eager" : "lazy"}
                  fetchPriority={slideIndex === 0 ? "high" : "auto"}
                  className="life-photo"
                />
              </figure>
            ))}
          </div>
        </div>
        <div className="life-controls">
          <button
            type="button"
            className="life-nav"
            onClick={() => go(index - 1)}
            aria-label={prevLabel}
          >
            ‹
          </button>
          <div className="life-dots" aria-hidden="true">
            {slides.map((slide, dot) => (
              <span
                key={slide.src}
                className={dot === index ? "life-dot on" : "life-dot"}
              />
            ))}
          </div>
          <button
            type="button"
            className="life-nav"
            onClick={() => go(index + 1)}
            aria-label={nextLabel}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

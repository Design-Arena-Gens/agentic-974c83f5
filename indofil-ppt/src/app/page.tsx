"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { slides } from "../data/slides";

const backgroundPalette = [
  "from-emerald-600/90 via-emerald-700/80 to-emerald-900/90",
  "from-sky-600/90 via-indigo-700/80 to-slate-900/90",
  "from-amber-600/90 via-orange-600/80 to-rose-800/90",
  "from-cyan-600/90 via-teal-700/80 to-slate-900/90",
];

export default function Presentation() {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const slide = slides[index];

  const background = useMemo(() => {
    return backgroundPalette[index % backgroundPalette.length];
  }, [index]);

  const goNext = useCallback(
    () => setIndex((prev) => Math.min(prev + 1, total - 1)),
    [total],
  );

  const goPrev = useCallback(
    () => setIndex((prev) => Math.max(prev - 1, 0)),
    [],
  );

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goPrev();
      }
      if (event.key === "Home") {
        event.preventDefault();
        setIndex(0);
      }
      if (event.key === "End") {
        event.preventDefault();
        setIndex(total - 1);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [goNext, goPrev, total]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className={`relative min-h-screen w-full bg-gradient-to-br ${background}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18)_0%,rgba(13,13,13,0.5)_60%)]" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-12 pt-16 sm:px-10 lg:px-16">
          <header className="flex items-start justify-between gap-6 pb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/70">
                Indofil M-45 Technical Brief
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                Field-ready insights for crop protection strategists
              </h1>
            </div>
            <span className="self-center rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Slide {index + 1} / {total}
            </span>
          </header>

          <main className="flex flex-1 flex-col justify-between gap-10 rounded-3xl bg-black/30 px-8 py-10 shadow-[0_60px_120px_-80px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:px-12 lg:flex-row lg:items-center">
            <div className="w-full max-w-2xl space-y-5">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-200/80">
                  {slide.layout === "timeline"
                    ? "Program Flow"
                    : slide.layout === "split"
                    ? "Key Guidance"
                    : "Executive Highlights"}
                </p>
                <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  {slide.headline}
                </h2>
                {slide.subheadline ? (
                  <p className="text-base text-white/80 sm:text-lg">
                    {slide.subheadline}
                  </p>
                ) : null}
              </div>

              {slide.bullets ? (
                <ul
                  className={`space-y-3 text-base leading-relaxed text-white/90 sm:text-lg ${
                    slide.layout === "timeline"
                      ? "border-l border-white/15 pl-6"
                      : ""
                  }`}
                >
                  {slide.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 block h-2 w-2 flex-shrink-0 rounded-full bg-emerald-300" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {slide.spotlight ? (
                <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white/90 sm:text-base">
                  {slide.spotlight}
                </div>
              ) : null}

              {slide.quote ? (
                <figure className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4">
                  <blockquote className="text-lg italic text-white/90">
                    “{slide.quote.text}”
                  </blockquote>
                  <figcaption className="mt-3 text-sm uppercase tracking-[0.25em] text-white/60">
                    {slide.quote.source}
                  </figcaption>
                </figure>
              ) : null}
            </div>

            {slide.stats ? (
              <aside className="w-full max-w-sm space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-sm uppercase tracking-[0.35em] text-white/70">
                  Field Benchmarks
                </h3>
                <div className="space-y-4">
                  {slide.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3"
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/80">
                        {stat.label}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </aside>
            ) : null}
          </main>

          <footer className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={goPrev}
                disabled={index === 0}
                className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] transition-all duration-150 hover:bg-white/15 disabled:cursor-not-allowed disabled:border-white/10 disabled:text-white/40"
              >
                Previous
              </button>
              <button
                onClick={goNext}
                disabled={index === total - 1}
                className="rounded-full bg-emerald-400/90 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-950 transition-all duration-150 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/50"
              >
                Next
              </button>
            </div>
            <div className="flex w-full max-w-xl items-center gap-2">
              {slides.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 flex-1 rounded-full transition-opacity duration-200 ${
                    idx === index
                      ? "bg-emerald-300 opacity-100"
                      : "bg-white/30 opacity-50 hover:opacity-80"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/60">
              Tap • Click • Arrow Keys
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

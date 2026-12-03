"use client";

import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/logo";

export type ReelSlide = {
  image: string;
  srcSet?: string;
  title: string;
  accent: string;
  lede: string;
  credit?: string;
  focus?: string;
};

const show = { image: "/img/bemnet-mesfin-XqrA7pnJqYA-unsplash.jpg", focus: "object-[center_40%]", credit: "Bemnet Mesfin · Unsplash" };
const stage = { image: "/img/arindam-mahanta-z1Mr51q7tRg-unsplash.jpg", focus: "object-[center_38%]", credit: "Arindam Mahanta · Unsplash" };
const room = { image: "/img/adedotun-adegborioye--xW1mO33bWw-unsplash.jpg", focus: "object-center", credit: "Adedotun Adegborioye · Unsplash" };
const hills = { image: "/img/daniele-levis-pelusi-kUzXgJ3-ThA-unsplash.jpg", focus: "object-center", credit: "Daniele Levis Pelusi · Unsplash" };

const homeSlides: readonly ReelSlide[] = [
  {
    ...show,
    title: "The crowd",
    accent: "takes over.",
    lede: "Concerts, exhibitions, trade fairs, and corporate and institutional events.",
  },
  {
    ...stage,
    title: "Driven by",
    accent: "creativity.",
    lede: "Campaigns, identities, and the live moment people remember.",
  },
  {
    ...room,
    title: "Before the",
    accent: "doors open.",
    lede: "The room, the stage, and the crew are finished before the first guest arrives.",
  },
  {
    ...hills,
    title: "Rooted in",
    accent: "experience.",
    lede: "A full-service marketing, events and entertainment company in Addis Ababa.",
  },
];

export function HomeHero() {
  return <PictureReel variant="poster" eyebrow="Addis Ababa" />;
}

export function PictureReel({
  eyebrow = "Damakese Marketing & Events",
  slides = homeSlides,
  tall = true,
  variant = "stack",
}: {
  eyebrow?: string;
  slides?: readonly ReelSlide[];
  tall?: boolean;
  variant?: "stack" | "poster";
}) {
  const [index, setIndex] = useState(0);
  const [reduce, setReduce] = useState(false);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLElement>(null);
  const seen = useRef(true);
  const count = slides.length;
  const current = slides[index];
  const poster = variant === "poster";

  const go = useCallback(
    (next: number) => {
      setIndex((next + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        seen.current = entry.isIntersecting && entry.intersectionRatio > 0.45;
      },
      { threshold: [0, 0.45, 1] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      const inside = root.current?.contains(target ?? null);
      if (!inside && !seen.current) return;
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      go(event.key === "ArrowRight" ? index + 1 : index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => go(index + 1), 5600);
    return () => window.clearInterval(id);
  }, [go, index, paused, poster, reduce]);

  const next = slides[(index + 1) % count];

  if (poster) {
    return (
      <header
        ref={root}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Pictures"
        className="relative isolate overflow-hidden bg-sand text-green"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
        }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-[46%] opacity-50 blur-3xl">
          <img src={current.image} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-[90rem] items-center gap-10 px-5 pt-32 pb-16 md:grid-cols-2 md:px-12 md:pt-36 md:pb-20">
          <div>
            <p className="ui text-[13px] font-semibold tracking-[0.22em] text-forest uppercase">{eyebrow}</p>
            <h1 key={current.accent} className="mt-5 max-w-[12ch] font-[family-name:var(--font-source)] text-[clamp(3.2rem,6vw,5.4rem)] leading-[0.92] font-normal tracking-[-0.03em] text-green">
              {current.title}
              <span className="mt-1 block">{current.accent}</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-green/80">{current.lede}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/inquire" className="btn bg-lime text-green hover:bg-ivory">
                Let&apos;s talk
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="/work" className="ui font-semibold text-green underline decoration-lime decoration-2 underline-offset-4">
                See the work
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2" role="tablist" aria-label="Hero pictures">
                {slides.map((slide, item) => (
                  <button
                    key={slide.accent}
                    type="button"
                    role="tab"
                    aria-selected={item === index}
                    aria-label={`Show picture ${item + 1}: ${slide.title} ${slide.accent}`}
                    onClick={() => go(item)}
                    className={`cursor-pointer rounded-full transition-all ${item === index ? "h-2.5 w-8 bg-lime" : "h-2.5 w-2.5 bg-green/25"}`}
                  />
                ))}
              </div>
              <button type="button" aria-label="Previous picture" onClick={() => go(index - 1)} className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-green/20 text-green hover:bg-lime">
                <CaretLeft size={18} />
              </button>
              <button type="button" aria-label="Next picture" onClick={() => go(index + 1)} className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-green/20 text-green hover:bg-lime">
                <CaretRight size={18} />
              </button>
            </div>
          </div>
          <div>
            <div className="relative mx-auto h-[28rem] w-full max-w-xl sm:h-[32rem]">
              <img src={next.image} alt="" className="absolute top-8 left-0 z-10 h-48 w-36 rounded-[1.25rem] object-cover shadow-[0_22px_44px_rgba(18,52,29,0.18)] ring-8 ring-sand sm:h-60 sm:w-44" />
              <img key={current.image} src={current.image} alt="" className={`absolute top-0 right-0 h-[22rem] w-[78%] rounded-[1.35rem] object-cover sm:h-[26rem] ${current.focus ?? "object-[center_40%]"}`} />
              <LogoMark className="pointer-events-none absolute top-4 right-4 z-20 h-14 w-14 text-lime sm:h-16 sm:w-16" />
            </div>
            {current.credit ? <p className="mt-3 text-right text-[11px] tracking-wide text-forest">{current.credit}</p> : null}
          </div>
        </div>
      </header>
    );
  }

  const height = tall ? "min-h-[100dvh]" : "min-h-[72dvh]";

  return (
    <header
      ref={root}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Pictures"
      className={`on-green relative overflow-hidden bg-green text-ivory ${height}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {slides.map((slide, item) => {
        const active = item === index;
        return (
          <img
            key={slide.accent}
            src={slide.image}
            srcSet={slide.srcSet}
            sizes="100vw"
            alt=""
            fetchPriority={poster && item === 0 ? "high" : "auto"}
            decoding="async"
            draggable={false}
            className={`absolute inset-0 h-full w-full object-cover ${slide.focus ?? "object-[center_40%]"} transition-opacity duration-700 ease-out ${active ? "opacity-100" : "opacity-0"} ${active && !reduce && !poster ? "hero-drift" : ""}`}
          />
        );
      })}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: poster
            ? "linear-gradient(180deg, rgba(8, 14, 10, 0.3) 0%, transparent 18%), linear-gradient(0deg, rgba(8, 14, 10, 0.34) 0%, transparent 26%), linear-gradient(100deg, rgba(8, 14, 10, 0.46) 0%, rgba(8, 14, 10, 0.1) 32%, transparent 60%)"
            : "linear-gradient(100deg, color-mix(in srgb, var(--green) 92%, black) 0%, color-mix(in srgb, var(--green) 72%, transparent) 46%, color-mix(in srgb, var(--green) 34%, transparent) 100%)",
        }}
      />
      {poster ? <div className="hero-wash" aria-hidden /> : null}
      {poster ? <div className="hero-lights" aria-hidden /> : null}
      {poster ? null : <div className="stage-panel absolute inset-y-0 left-0 z-20 w-14" aria-hidden />}
      {poster ? null : <div className="absolute inset-y-0 left-14 z-20 w-px bg-lime" aria-hidden />}
      {poster && !reduce ? (
        <div className="meteor-field" aria-hidden>
          {[
            { top: "8%", delay: "0s", dur: "3.6s", len: "9rem" },
            { top: "22%", delay: "1.2s", dur: "2.9s", len: "7rem" },
            { top: "38%", delay: "0.5s", dur: "4s", len: "11rem" },
            { top: "54%", delay: "1.9s", dur: "3.2s", len: "8rem" },
            { top: "68%", delay: "0.8s", dur: "2.7s", len: "6.5rem" },
            { top: "14%", delay: "2.4s", dur: "3.5s", len: "8rem" },
            { top: "46%", delay: "2.8s", dur: "3s", len: "7rem" },
          ].map((meteor) => (
            <span
              key={meteor.top}
              className="meteor"
              style={{ top: meteor.top, ["--delay" as string]: meteor.delay, ["--dur" as string]: meteor.dur, ["--len" as string]: meteor.len }}
            />
          ))}
        </div>
      ) : null}
      {poster ? (
        <div className="absolute top-32 bottom-56 left-[1.35rem] z-30 w-[3px] bg-ivory/25 lg:left-12" aria-hidden>
          {reduce ? (
            <div className="h-full w-full bg-lime" />
          ) : (
            <div
              key={index}
              className="hero-meter absolute inset-0 bg-lime"
              style={{ animationPlayState: paused ? "paused" : "running" }}
              onAnimationEnd={() => {
                if (!paused) go(index + 1);
              }}
            />
          )}
        </div>
      ) : null}
      <div
        className={`relative z-10 mx-auto flex max-w-[90rem] flex-col ${
          poster
            ? "min-h-[100dvh] justify-center px-5 pt-28 pb-52 pl-20 md:pl-28 lg:pr-16"
            : `justify-end px-5 pt-36 pb-28 pl-20 md:px-12 md:pb-24 md:pl-24 ${height}`
        }`}
      >
        <div key={poster ? index : "stack"}>
          {poster ? (
            <div className={`flex items-center gap-4 ${reduce ? "" : "hero-bounce"}`}>
              <span className="h-px w-10 bg-lime" />
              <p className="ui text-[11px] font-semibold tracking-[0.28em] text-ivory uppercase">{eyebrow}</p>
            </div>
          ) : (
            <p className="eyebrow">{eyebrow}</p>
          )}
          <h1
            className={
              poster
                ? "mt-5 max-w-[12ch] font-[family-name:var(--font-montserrat)] text-[clamp(2.7rem,5.8vw,5.4rem)] leading-[0.88] font-extrabold tracking-[-0.035em] text-ivory uppercase [text-shadow:0_10px_28px_rgba(8,22,14,0.65)]"
                : "display mt-4 max-w-5xl text-5xl leading-[0.98] sm:text-6xl md:text-8xl"
            }
          >
            <span className={`block ${poster ? `text-lime ${reduce ? "" : "hero-bounce hero-bounce-2"}` : ""}`}>{current.title}</span>
            <span className={`mt-1 block ${poster ? `text-ivory ${reduce ? "" : "hero-bounce hero-bounce-3"}` : "text-lime"}`}>
              {current.accent}
            </span>
          </h1>
          <span className={`rule ${poster ? `mt-6 ${reduce ? "" : "hero-bounce hero-bounce-3"}` : "mt-7"}`} />
          <p className={`leading-relaxed text-ivory/90 ${poster ? `mt-5 max-w-md text-base [text-shadow:0_2px_16px_rgba(8,22,14,0.75)] md:text-lg ${reduce ? "" : "hero-bounce hero-bounce-3"}` : "mt-6 max-w-xl text-lg"}`}>{current.lede}</p>
        </div>
      </div>

      {current.credit ? <p className="absolute right-5 bottom-3 z-30 max-w-[16rem] text-right text-[10px] leading-snug tracking-wide text-ivory/70">{current.credit}</p> : null}
      <div className="absolute inset-x-0 bottom-0 z-30">
        <div className={poster ? "flex max-w-md flex-col gap-5 px-5 pb-8 pl-20 md:pl-28 lg:pb-10" : "mx-auto flex max-w-[90rem] items-end justify-between gap-6 px-5 pb-6 md:px-12 md:pb-8"}>
          <p key={poster ? index : "count"} className={poster ? `display text-5xl leading-none text-lime lg:text-6xl ${reduce ? "" : "hero-bounce"}` : "ui text-sm tracking-[0.16em]"}>
            <span className={poster ? "" : "text-ivory"}>{String(index + 1).padStart(2, "0")}</span>
            {poster ? null : <span className="text-ivory/50"> / {String(count).padStart(2, "0")}</span>}
          </p>
          <div className={`flex items-center gap-2 ${poster ? "justify-between" : ""}`} role="tablist" aria-label="Hero pictures">
            {slides.map((slide, item) => (
              <button
                key={slide.accent}
                type="button"
                role="tab"
                aria-selected={item === index}
                aria-label={`Show picture ${item + 1}: ${slide.title} ${slide.accent}`}
                onClick={() => go(item)}
                className={`cursor-pointer transition-all ${
                  poster
                    ? item === index
                      ? "h-7 w-[3px] bg-lime"
                      : "h-4 w-[3px] bg-ivory/40"
                    : item === index
                      ? "h-1 w-10 rounded-full bg-lime"
                      : "h-1 w-6 rounded-full bg-ivory/40"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous picture"
              onClick={() => go(index - 1)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-lime/70 text-lime hover:bg-lime hover:text-green"
            >
              <CaretLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next picture"
              onClick={() => go(index + 1)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-lime/70 text-lime hover:bg-lime hover:text-green"
            >
              <CaretRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

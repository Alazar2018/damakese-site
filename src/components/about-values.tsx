"use client";

import { useState } from "react";
import { values } from "@/lib/content";

export function AboutValues() {
  const [open, setOpen] = useState(0);
  const current = values[open];

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[90rem] items-start gap-12 px-5 py-16 md:px-12 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">How we behave</p>
          <h2 className="display mt-4 max-w-md text-4xl text-green md:text-5xl">Five ways the day is kept.</h2>
          <ol className="relative mt-10">
            <span className="absolute top-4 bottom-4 left-[1.15rem] w-px bg-green/15" aria-hidden />
            <span
              className="absolute top-4 left-[1.15rem] w-px bg-lime transition-all duration-500"
              style={{ height: `calc(${open} * 4.5rem)` }}
              aria-hidden
            />
            {values.map((value, index) => {
              const selected = open === index;
              return (
                <li key={value.index}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setOpen(index)}
                    onMouseEnter={() => setOpen(index)}
                    onFocus={() => setOpen(index)}
                    className="group relative flex w-full cursor-pointer items-center gap-5 py-4 text-left"
                  >
                    <span className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-300 ${selected ? "bg-lime text-green" : "bg-white text-green ring-1 ring-green/20 group-hover:ring-lime"}`}>
                      {value.index}
                    </span>
                    <span className={`display text-2xl transition-transform duration-200 ${selected ? "translate-x-2 text-green" : "text-green/55 group-hover:translate-x-2 group-hover:text-green"}`}>
                      {value.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <article key={current.index} className="fade-up bento-tile bg-white p-8 text-green dot-field md:p-12 lg:col-span-7 lg:mt-16">
          <p className="display text-7xl leading-none text-lime md:text-8xl">{current.index}</p>
          <h3 className="display mt-6 text-4xl text-green">{current.title}</h3>
          <span className="rule mt-6" />
          <p className="relative mt-6 max-w-[var(--measure)] text-xl leading-relaxed">{current.body}</p>
        </article>
      </div>
    </section>
  );
}

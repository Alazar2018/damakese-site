"use client";

import { useEffect, useState } from "react";

export function LineCycle({ lines }: { lines: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % lines.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [lines.length, reduce]);

  return (
    <div>
      <p className="sr-only" aria-live="polite">
        {lines[index]}
      </p>
      <ul className="flex flex-col gap-[0.22em] leading-none">
        {lines.map((line, item) => {
          const active = reduce || item === index;
          return (
            <li key={line} className="leading-none">
              <button
                type="button"
                aria-current={item === index ? "true" : undefined}
                onClick={() => setIndex(item)}
                className={`display block w-max cursor-pointer whitespace-nowrap px-0 text-left text-[1em] leading-none transition duration-300 ${
                  active ? "text-lime underline decoration-lime decoration-2 underline-offset-[0.18em]" : "text-ivory/80 hover:text-ivory"
                }`}
              >
                {line}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

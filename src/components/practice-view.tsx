"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PracticeStack } from "@/components/practice-stack";
import { disciplines, howWeWork } from "@/lib/content";
import { frames } from "@/lib/photos";
import { useShelf } from "@/lib/shelf";

export function PracticeView() {
  const added = useShelf("service");
  const list = [
    ...disciplines,
    ...added.map((item, index) => ({
      index: item.lane || String(disciplines.length + index + 1).padStart(2, "0"),
      id: item.slug || item.id,
      title: item.title,
      line: item.line,
      body: item.body || item.line,
      image: item.image || frames.hall,
      imageAlt: item.imageAlt || item.title,
    })),
  ];
  const [open, setOpen] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <>
      <section className="bg-ivory">
        <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-24">
          <p className="eyebrow">What we do</p>
          <h2 className="display mt-4 max-w-3xl text-4xl text-green md:text-5xl">Four ways the work shows up.</h2>
          <div className="mt-12 grid gap-16 md:gap-20">
            {list.map((item, index) => (
              <article id={item.id} key={item.id} className="practice-step group grid scroll-mt-24 items-center gap-8 md:grid-cols-2 md:gap-14">
                <span className={`block overflow-hidden rounded-[1.35rem] bg-green ${index % 2 ? "md:order-2" : ""}`}>
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </span>
                <div className="flex flex-col justify-center">
                  <p className="ui text-sm font-semibold tracking-[0.16em] text-green">{item.index}</p>
                  <h3 className="display mt-3 text-3xl text-green transition-transform duration-200 group-hover:translate-x-2">{item.title}</h3>
                  <p className="mt-3 text-xl text-green">{item.line}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PracticeStack open={open} onOpen={setOpen} />

      <section className="on-green bg-green text-ivory">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-20 md:grid-cols-12 md:px-12 md:py-24">
          <div className="md:col-span-5">
            <p className="eyebrow">End to end</p>
            <h2 className="display mt-4 text-4xl">The day, in the order it is made.</h2>
            <span className="rule mt-6" />
            <p className="mt-6 max-w-sm text-lg text-ivory/85">{howWeWork[step]}</p>
            <Link href="/inquire" className="btn btn-inverse mt-8">
              Let&apos;s talk
            </Link>
          </div>
          <ol className="md:col-span-6 md:col-start-7">
            {howWeWork.map((item, index) => {
              const selected = step === index;
              return (
                <li key={item}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setStep(index)}
                    className={`grid w-full cursor-pointer grid-cols-[2.5rem_1fr] gap-3 border-t py-4 text-left transition-transform duration-200 ${selected ? "translate-x-2 border-lime text-lime" : "border-ivory/25 text-ivory/65 hover:translate-x-2"}`}
                  >
                    <span className="ui text-sm">{`0${index + 1}`}</span>
                    <span>{item}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}

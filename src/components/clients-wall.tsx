"use client";

import { CountUp } from "@/components/count-up";
import { clientMarks } from "@/lib/content";

export function ClientMarks() {
  const loop = [...clientMarks, ...clientMarks];

  return (
    <div className="client-reel relative left-1/2 mt-10 w-screen -translate-x-1/2" aria-label="Clients">
      <ul className="client-reel-track flex w-max items-center gap-6">
        {loop.map((mark, index) => (
          <li key={`${mark.src}-${index}`} className="client-coin">
            <img src={mark.src} alt={index < clientMarks.length ? mark.name : ""} className="h-full w-full object-contain" draggable={false} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ClientsWall() {
  return (
    <>
      <section className="bg-ivory">
        <div className="mx-auto max-w-[90rem] px-5 pt-16 pb-10 md:px-12 md:pt-20">
          <p className="eyebrow">Clients</p>
          <h2 className="display mt-4 max-w-4xl text-4xl text-green md:text-7xl">The company we keep.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-12">
            <p className="bento-tile on-green bg-green px-8 py-10 text-ivory md:col-span-5">
              <span className="display relative block text-5xl text-lime md:text-6xl">
                <CountUp to={9} />
              </span>
              <span className="relative mt-3 block">years of industry experience across the team.</span>
            </p>
            <p className="bento-tile bg-lime px-8 py-10 text-green dot-field-ink md:col-span-3">
              <span className="display relative block text-5xl md:text-6xl">
                <CountUp to={4} />
              </span>
              <span className="relative mt-3 block">ways the work shows up.</span>
            </p>
            <p className="bento-tile on-green bg-[#0c2416] px-8 py-10 text-ivory dot-field md:col-span-4">
              <span className="display relative block text-5xl text-lime">Addis</span>
              <span className="relative mt-3 block">Ababa is home. The programme can travel when the brief does.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[90rem] px-5 py-12 md:px-12 md:py-16">
          <ClientMarks />
        </div>
      </section>
    </>
  );
}

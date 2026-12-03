"use client";

import { useMemo } from "react";
import { CountUp } from "@/components/count-up";
import { clientMarks } from "@/lib/content";
import { useDesk } from "@/lib/store";

export function ClientMarks() {
  const { events } = useDesk();
  const named = useMemo(() => {
    const known = new Set(clientMarks.map((mark) => mark.name.trim().toLowerCase()));
    const seen = new Set<string>();
    return events
      .filter((event) => event.visibility === "public" && event.client.trim())
      .filter((event) => {
        const key = event.client.trim().toLowerCase();
        if (known.has(key) || seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }, [events]);

  return (
    <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden bg-green/10 sm:grid-cols-3 lg:grid-cols-4">
      {clientMarks.map((mark) => (
        <li key={mark.src} className="group flex h-44 flex-col items-center justify-center bg-white px-5 py-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(18,52,29,0.08)] sm:h-52">
          <img src={mark.src} alt={mark.name} className="max-h-24 w-full object-contain transition duration-300 group-hover:scale-[1.04]" />
          <span className="ui mt-3 text-center text-[11px] font-semibold tracking-[0.14em] text-forest uppercase">{mark.short}</span>
        </li>
      ))}
      {named.map((event) => (
        <li key={event.id} className="flex h-36 items-center justify-center bg-white px-6 py-4 text-center sm:h-44" title={event.kind}>
          <span className="ui text-[13px] font-semibold tracking-[0.16em] text-green uppercase">{event.client}</span>
        </li>
      ))}
    </ul>
  );
}

export function ClientsWall() {
  return (
    <>
      <section className="bg-ivory">
        <div className="mx-auto max-w-[90rem] px-5 pt-16 pb-10 md:px-12 md:pt-20">
          <p className="eyebrow">Clients</p>
          <h2 className="display mt-4 max-w-4xl text-5xl text-green md:text-7xl">The company we keep.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-12">
            <p className="bento-tile on-green bg-green px-8 py-10 text-ivory weave md:col-span-5">
              <span className="display relative block text-6xl text-lime">
                <CountUp to={9} />
              </span>
              <span className="relative mt-3 block">years of industry experience across the team.</span>
            </p>
            <p className="bento-tile bg-lime px-8 py-10 text-green dot-field-ink md:col-span-3">
              <span className="display relative block text-6xl">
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
          <p className="mt-8 max-w-2xl text-sm text-forest">The marks of the organisations the work has stood beside.</p>
        </div>
      </section>
    </>
  );
}

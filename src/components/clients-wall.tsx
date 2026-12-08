"use client";

import { useEffect, useState } from "react";
import { CountUp } from "@/components/count-up";
import { clientMarks } from "@/lib/content";

type PublicClient = { id: string; organisation: string; note: string; image: string };

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

function usePublicClients() {
  const [rows, setRows] = useState<PublicClient[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/clients`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : { clients: [] }))
      .then((data: { clients?: PublicClient[] }) => setRows(Array.isArray(data.clients) ? data.clients : []))
      .catch(() => setRows([]));
    return () => controller.abort();
  }, []);
  return rows;
}

function Mark({ src, name }: { src: string; name: string }) {
  if (src) return <img src={src} alt="" className="max-h-full max-w-full object-contain" />;
  const letters = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
  return <span className="display text-2xl text-green">{letters || "DM"}</span>;
}

export function ClientMarks() {
  const added = usePublicClients();
  const extra = added
    .filter((client) => client.image && !clientMarks.some((mark) => mark.name === client.organisation))
    .map((client) => ({ name: client.organisation, src: client.image }));
  const marks = [...clientMarks, ...extra];
  const loop = [...marks, ...marks];

  return (
    <div className="client-reel relative left-1/2 mt-6 w-screen -translate-x-1/2" aria-label="Clients">
      <ul className="client-reel-track flex w-max items-center gap-6">
        {loop.map((mark, index) => (
          <li key={`${mark.name}-${index}`} className="client-coin">
            <img src={mark.src} alt={index < marks.length ? mark.name : ""} className="h-full w-full object-contain" draggable={false} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ClientsWall() {
  const added = usePublicClients().filter((client) => !clientMarks.some((mark) => mark.name === client.organisation));
  return (
    <>
      <section className="bg-ivory">
        <div className="mx-auto max-w-[90rem] px-5 pt-16 pb-10 md:px-12 md:pt-20">
          <p className="eyebrow">Clients</p>
          <h2 className="display mt-4 max-w-4xl text-4xl text-green md:text-7xl">The company we keep.</h2>
          <div className="mt-12 grid items-stretch gap-4 md:grid-cols-3">
            <p className="flex h-full min-h-52 flex-col justify-between bg-green px-8 py-10 text-ivory">
              <span className="display block text-5xl text-lime md:text-6xl">
                <CountUp to={9} />
              </span>
              <span className="mt-6 block text-lg leading-relaxed">years of industry experience across the team.</span>
            </p>
            <p className="flex h-full min-h-52 flex-col justify-between bg-white px-8 py-10 text-green">
              <span className="display block text-5xl md:text-6xl">
                <CountUp to={4} />
              </span>
              <span className="mt-6 block text-lg leading-relaxed">ways the work shows up.</span>
            </p>
            <p className="flex h-full min-h-52 flex-col justify-between bg-white px-8 py-10 text-green">
              <span className="display block text-5xl">Addis</span>
              <span className="mt-6 block text-lg leading-relaxed">Ababa is home. The programme can travel when the brief does.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="on-green bg-green text-ivory">
        <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-24">
          <p className="eyebrow">Our clients</p>
          <ul className="mt-12 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clientMarks.map((mark) => (
              <li key={mark.src} className="flex h-full flex-col items-center justify-between bg-ivory px-6 py-8 text-center text-green">
                <span className="client-tile">
                  <Mark src={mark.src} name={mark.name} />
                </span>
                <span className="mt-6 flex min-h-16 items-center justify-center text-lg leading-snug">{mark.name}</span>
              </li>
            ))}
            {added.map((client) => (
              <li key={client.id} className="flex h-full flex-col items-center justify-between bg-ivory px-6 py-8 text-center text-green">
                <span className="client-tile">
                  <Mark src={client.image} name={client.organisation} />
                </span>
                <span className="mt-6 flex min-h-16 items-center justify-center text-lg leading-snug">{client.organisation}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

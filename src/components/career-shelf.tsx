"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CareerApply } from "@/components/career-apply";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { ShelfItem } from "@/lib/shelf";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export function CareerShelfPage({ slug }: { slug: string }) {
  const [role, setRole] = useState<ShelfItem | null | undefined>(undefined);

  useEffect(() => {
    fetch(`${API_URL}/shelf?kind=career`)
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data: { items?: ShelfItem[] }) => {
        const match = (data.items ?? []).find((item) => item.slug === slug || item.id === slug);
        setRole(match ?? null);
      })
      .catch(() => setRole(null));
  }, [slug]);

  if (role === undefined) {
    return (
      <>
        <SiteHeader />
        <main id="content" className="min-h-[50vh] bg-ivory" />
      </>
    );
  }

  if (!role) {
    return (
      <>
        <SiteHeader />
        <main id="content" className="bg-ivory px-5 py-32">
          <h1 className="display text-4xl text-green">That seat is not on the board.</h1>
          <Link href="/career" className="btn btn-solid mt-8">
            All roles
          </Link>
        </main>
        <SiteFooter />
      </>
    );
  }

  const asks = (role.body || role.line).split("\n").map((line) => line.trim()).filter(Boolean);

  return (
    <>
      <SiteHeader />
      <main id="content" className="bg-ivory">
        <header className="bg-white text-green">
          <div className="mx-auto max-w-[90rem] px-5 pt-32 pb-12 md:px-12 md:pt-40">
            <p className="eyebrow">{role.lane || "Studio"}</p>
            <h1 className="display mt-4 max-w-4xl text-4xl md:text-7xl">{role.title}</h1>
            <span className="rule mt-6" />
            <p className="mt-4 text-lg">{role.meta || "Write in"}</p>
          </div>
        </header>
        <article className="mx-auto grid max-w-[90rem] gap-12 px-5 py-16 md:px-12 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link href="/career" className="ui text-sm font-medium text-forest underline decoration-lime decoration-2 underline-offset-4">
              All roles
            </Link>
            <span className="rule mt-8" />
            <p className="mt-6 max-w-[var(--measure)] text-xl">{role.line}</p>
            {asks.length ? (
              <ul className="mt-8 max-w-[var(--measure)]">
                {asks.map((ask, index) => (
                  <li key={ask} className="flex gap-4 border-t border-green/15 py-4">
                    <span className="ui w-8 shrink-0 text-xs tracking-[0.16em] text-forest">{`0${index + 1}`}</span>
                    <span className="text-lg">{ask}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow">Write to us</p>
            <h2 className="display mt-3 text-3xl text-green">Send a note for this seat.</h2>
            <div className="mt-8">
              <CareerApply role={role.title} />
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

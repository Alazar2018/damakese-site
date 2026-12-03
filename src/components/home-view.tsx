"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { AboutValues } from "@/components/about-values";
import { ClientMarks } from "@/components/clients-wall";
import { CountUp } from "@/components/count-up";
import { HomeHero } from "@/components/home-hero";
import { LineCycle } from "@/components/line-cycle";
import { Reveal } from "@/components/marks";
import { SiteFooter } from "@/components/site-footer";
import { SocialLinks, StudioMail } from "@/components/social-links";
import { SiteHeader } from "@/components/site-header";
import { rooms, SpaceMarquee } from "@/components/space-marquee";
import {
  aboutCopy,
  disciplines,
  faqs,
  laneForKind,
  manifesto,
  workLanes,
  workPieces,
  type WorkLane,
} from "@/lib/content";
import { frames } from "@/lib/photos";
import { useDesk } from "@/lib/store";

export function HomeView() {
  const { events } = useDesk();
  const [lane, setLane] = useState<WorkLane>("All");
  const [practice, setPractice] = useState(0);
  const current = disciplines[practice];
  const shelf = [
    ...events
      .filter((event) => event.visibility === "public")
      .map((event) => ({
        id: event.id,
        lane: laneForKind(event.kind),
        badge: event.kind,
        title: event.client?.trim() || event.name,
        line: event.note,
        image: event.images[0]?.src || event.image || frames.conference,
        alt: event.images[0]?.alt || event.imageAlt || event.name,
      })),
    ...workPieces.map((piece) => ({ ...piece, alt: "" })),
  ];
  const shown = (lane === "All" ? shelf : shelf.filter((piece) => piece.lane === lane)).slice(0, 6);

  return (
    <>
      <SiteHeader />
      <main id="content" className="min-h-screen overflow-hidden bg-sand">
        <HomeHero />

        <SpaceMarquee slides={rooms} topClass="text-sand" groundClass="bg-sand" bottomClass="text-green" />

        <section className="on-green bg-green text-ivory">
          <div className="mx-auto max-w-[90rem] px-5 py-12 md:px-12 md:py-28">
            <p className="eyebrow">We are</p>
            <div className="mt-8 max-w-5xl">
              <LineCycle lines={manifesto} />
            </div>
          </div>
        </section>

        <section className="bg-ivory">
          <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-5 py-16 md:px-12 md:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(16rem,0.8fr)] lg:gap-16">
            <Reveal>
              <p className="eyebrow">About us</p>
              <h2 className="display mt-4 max-w-3xl text-3xl text-green md:text-6xl">The experience starts before the doors open.</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">{aboutCopy.years}</p>
              <Link href="/about" className="btn btn-solid mt-8">
                About the company
              </Link>
            </Reveal>
            <img
              src={frames.hall}
              alt="An event floor, lit and empty, before the doors open."
              className="h-64 w-full rounded-[1.5rem] object-cover md:h-[26rem]"
            />
          </div>
          <dl className="mx-auto grid max-w-[90rem] gap-4 px-5 pb-16 md:grid-cols-3 md:px-12 md:pb-24">
            <div className="rounded-[1.25rem] bg-lime px-6 py-8 text-green">
              <dt className="display text-5xl md:text-7xl">
                <CountUp to={9} />
              </dt>
              <dd className="mt-3 max-w-xs text-base md:text-lg">years of industry experience across the team.</dd>
            </div>
            <div className="rounded-[1.25rem] bg-green px-6 py-8 text-ivory">
              <dt className="display text-5xl text-lime md:text-7xl">4</dt>
              <dd className="mt-3 max-w-xs text-base text-ivory/80 md:text-lg">ways the work shows up.</dd>
            </div>
            <div className="rounded-[1.25rem] bg-white px-6 py-8 text-green shadow-[0_12px_30px_rgba(18,52,29,0.06)]">
              <dt className="display text-4xl md:text-6xl">Addis</dt>
              <dd className="mt-3 max-w-xs text-base md:text-lg">Ababa is home. The programme can travel when the brief does.</dd>
            </div>
          </dl>
        </section>

        <section className="bg-lime text-green">
          <div className="mx-auto grid max-w-[90rem] items-start gap-8 px-5 py-14 md:px-12 md:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.85fr)] lg:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow">What we do</p>
                <h2 className="display mt-4 max-w-xl text-3xl text-green md:text-6xl">Each brief starts with a question.</h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-green/80 md:mt-6 md:text-lg">
                  A brand finding its voice. A campaign that gives people a reason to take part. A stage ready for the first cue.
                </p>
              </Reveal>
              <ul className="mt-8 border-t border-green/20">
                {disciplines.map((item, index) => {
                  const open = index === practice;
                  return (
                    <li key={item.id} className="border-b border-green/20" onMouseEnter={() => setPractice(index)}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setPractice(index)}
                        onFocus={() => setPractice(index)}
                        className="flex w-full cursor-pointer items-baseline gap-4 py-4 text-left md:py-5"
                      >
                        <span className="ui w-8 shrink-0 text-xs font-semibold tracking-[0.14em] text-green">{item.index}</span>
                        <span className={`display text-xl leading-tight transition-colors duration-200 md:text-3xl ${open ? "text-green" : "text-green/40"}`}>
                          {item.title}
                        </span>
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden" inert={!open} aria-hidden={!open}>
                          <div className="pb-5 pl-12">
                            <p className="max-w-md text-base leading-relaxed text-green/80 lg:sr-only">{item.line}</p>
                            <img src={item.image} alt="" className="mt-3 h-36 w-full rounded-2xl object-cover lg:hidden" />
                            <Link href={`/practice#${item.id}`} tabIndex={open ? 0 : -1} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green">
                              See the practice
                              <ArrowUpRight size={15} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Link href={`/practice#${current.id}`} className="group sticky top-28 hidden lg:block">
              <div className="overflow-hidden rounded-[1.5rem] bg-white p-2 shadow-[0_18px_40px_rgba(18,52,29,0.12)]">
                <img key={current.id} src={current.image} alt={current.imageAlt} className="photo-zoom aspect-[4/5] w-full rounded-[1.15rem] object-cover" />
              </div>
              <p className="mt-5 max-w-sm text-2xl leading-snug text-green">{current.line}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green">
                See the practice
                <ArrowUpRight size={15} className="transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>
        </section>

        <AboutValues eyebrow="Our values" title="How the work is kept." />

        <section className="bg-white">
          <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-24">
            <Reveal>
              <p className="eyebrow">Selected projects</p>
              <h2 className="display mt-4 max-w-3xl text-4xl text-green md:text-5xl">The same four shelves.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter the work">
              {workLanes.map((item) => {
                const selected = lane === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setLane(item)}
                    className={`ui min-h-11 cursor-pointer rounded-full px-5 text-sm font-medium ${
                      selected ? "bg-lime text-green" : "border border-green/15 bg-white/80 text-green"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <p className="mt-6 max-w-2xl text-lg">
              Marketing, branding, events, and concerts. A client’s name replaces the title when that day is public.
            </p>
            <div className="mt-10 grid items-start gap-8 md:grid-cols-3">
              {shown.map((piece) => (
                <Link key={piece.id} href="/work" className="group block rounded-[1.4rem] bg-ivory p-3">
                  <div className="overflow-hidden rounded-[1.05rem] bg-green">
                    <img src={piece.image} alt={piece.alt} className="photo-zoom aspect-[16/10] max-h-52 w-full object-cover" />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4 px-2 pb-2">
                    <div>
                      <p className="ui text-xs font-medium tracking-[0.14em] text-forest uppercase">{piece.badge}</p>
                      <h3 className="mt-2 text-2xl text-green italic">{piece.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink/80">{piece.line}</p>
                    </div>
                    <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-green/15 text-green transition duration-200 group-hover:-translate-y-0.5 group-hover:border-lime group-hover:bg-lime">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <Link href="/work" className="btn btn-solid mt-8">
              The full shelf
            </Link>
          </div>
        </section>

        <section className="bg-stone">
          <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Clients</p>
                <h2 className="display mt-4 max-w-3xl text-3xl text-green md:text-6xl">The company we keep.</h2>
              </div>
              <Link href="/clients" className="ui font-semibold text-green underline decoration-lime decoration-2 underline-offset-4">
                All clients
              </Link>
            </div>
            <ClientMarks />
          </div>
        </section>

        <section className="on-green bg-green text-ivory">
          <div className="mx-auto max-w-[90rem] px-5 py-12 md:px-12 md:py-28">
            <p className="eyebrow">The next brief</p>
            <h2 className="display mt-4 max-w-3xl text-3xl leading-[1.05] md:text-6xl md:leading-[1.02]">Tell us the date, and what that day has to achieve.</h2>
            <p className="mt-6 max-w-xl text-lg text-ivory/80">Every brief starts with what the work has to achieve.</p>
            <Link href="/inquire" className="btn mt-8 bg-lime text-green hover:bg-ivory">
              Contact us
              <ArrowRight size={16} />
            </Link>
            <StudioMail className="mt-6 block break-all text-lg text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime" />
            <div className="mt-5">
              <SocialLinks />
            </div>
          </div>
        </section>

        <section className="bg-ivory">
          <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-16 md:px-12 md:py-24 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow">Before you write</p>
              <h2 className="display mt-4 text-4xl text-green md:text-5xl">Questions clients ask first.</h2>
              <span className="rule mt-6" />
            </Reveal>
            <div className="lg:col-span-8">
              {faqs.map((item, index) => (
                <details key={item.question} className="group border-t border-green/20 open:border-lime">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 py-4 text-green [&::-webkit-details-marker]:hidden">
                    <span className="ui w-8 shrink-0 text-xs tracking-[0.16em] text-forest">{`0${index + 1}`}</span>
                    <span className="display flex-1 text-xl transition-transform duration-200 group-open:translate-x-2 group-hover:translate-x-2 md:text-2xl">{item.question}</span>
                    <span aria-hidden className="ui inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green text-lg text-lime transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-[var(--measure)] pb-6 pl-12 text-lg leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

      </main>
      <SiteFooter line={false} />
    </>
  );
}

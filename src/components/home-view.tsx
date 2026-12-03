"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { AboutValues } from "@/components/about-values";
import { ClientMarks } from "@/components/clients-wall";
import { CountUp } from "@/components/count-up";
import { HomeHero } from "@/components/home-hero";
import { LogoMark } from "@/components/logo";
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

const briefMarks = [
  "M6 7h12v12H6zM6 11h12M10 7V5M14 7V5",
  "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  "M8 11a4 4 0 1 1 8 0v3a4 4 0 1 1-8 0zm4 7v3M8 21h8",
  "M5 19h14M8 19V9l4-4 4 4v10",
];

export function HomeView() {
  const { events } = useDesk();
  const [service, setService] = useState(0);
  const [lane, setLane] = useState<WorkLane>("All");
  const active = disciplines[service];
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
  const shown = (lane === "All" ? shelf : shelf.filter((piece) => piece.lane === lane)).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main id="content" className="min-h-screen overflow-hidden bg-sand">
        <HomeHero />

        <SpaceMarquee slides={rooms} topClass="text-sand" groundClass="bg-sand" bottomClass="text-green" />

        <section className="on-green relative overflow-hidden bg-green text-ivory">
          <div className="weave pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto flex max-w-[90rem] items-center gap-6 px-5 py-16 md:gap-12 md:px-12 md:py-24">
            <div className="min-w-0 flex-1">
              <p className="eyebrow">We are</p>
              <div className="mt-6 max-w-4xl">
                <LineCycle lines={manifesto} />
              </div>
            </div>
            <div className="relative h-28 w-28 shrink-0 sm:h-40 sm:w-40" aria-hidden>
              <span className="mark-ring absolute inset-0 rounded-full" />
              <span className="mark-ring mark-ring-slow absolute inset-3 rounded-full" />
              <span className="mark-orbit absolute inset-0">
                <span className="absolute top-0 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-lime shadow-[0_0_18px_#9cca3b]" />
              </span>
              <LogoMark className="mark-breathe absolute inset-6 text-lime" />
            </div>
          </div>
        </section>

        <section className="logo-field bg-sand">
          <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-5 py-16 md:px-12 md:py-24 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">About us</p>
              <h2 className="display mt-4 text-4xl text-green md:text-5xl">The experience starts before the doors open.</h2>
              <span className="rule mt-6" />
              <p className="mt-6 text-lg leading-relaxed">{aboutCopy.years}</p>
              <Link href="/about" className="btn btn-solid mt-8">
                About the company
              </Link>
            </Reveal>
            <Reveal className="bento-tile on-green relative overflow-hidden bg-[#0e2618] px-8 py-12 text-ivory weave lg:col-span-5" delay={80}>
              <p className="display relative text-8xl leading-none text-lime drop-shadow-[0_0_36px_rgba(156,202,59,0.55)] md:text-9xl">
                <CountUp to={9} />
              </p>
              <p className="relative mt-4 text-xl leading-snug">years of industry experience across our team.</p>
              <p className="relative mt-4 text-ivory/80">{aboutCopy.close}</p>
            </Reveal>
          </div>
        </section>

        <section className="on-green bg-green text-ivory">
          <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-24">
            <Reveal>
              <p className="eyebrow">What we do</p>
              <h2 className="display mt-4 max-w-3xl text-4xl text-ivory md:text-5xl">Each brief starts with a question.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/85">
                A brand finding its voice. A campaign that gives people a reason to take part. A stage ready for the first cue. What do we want people to take away?
              </p>
            </Reveal>
            <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-12">
              <div role="tablist" aria-label="What we do" className="lg:col-span-5">
                {disciplines.map((item, index) => {
                  const selected = service === index;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setService(index)}
                      onMouseEnter={() => setService(index)}
                      onFocus={() => setService(index)}
                      onKeyDown={(event) => {
                        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
                        event.preventDefault();
                        const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
                        const next = forward ? (index + 1) % disciplines.length : (index - 1 + disciplines.length) % disciplines.length;
                        setService(next);
                        const tabs = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
                        tabs?.[next]?.focus();
                      }}
                      className={`group flex w-full cursor-pointer items-baseline gap-4 border-t py-5 text-left transition-colors duration-200 ${selected ? "border-lime bg-lime/10 text-ivory" : "border-ivory/25 text-ivory/65 hover:bg-white/5"}`}
                    >
                      <span className="ui w-8 shrink-0 text-xs tracking-[0.16em] text-lime">{item.index}</span>
                      <span className={`display text-2xl transition-transform duration-200 md:text-3xl ${selected ? "translate-x-2 text-lime" : "group-hover:translate-x-2"}`}>
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
              <article className="group relative min-h-80 overflow-hidden rounded-[1.35rem] bg-[#0c2416] lg:col-span-7">
                <img key={active.title} src={active.image} alt={active.imageAlt} className="fade-up absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c2416] via-[#0c2416]/25 to-transparent" />
                <div className="relative flex h-full min-h-80 flex-col justify-end p-6 md:p-10">
                  <p className="ui text-xs font-medium tracking-[0.16em] text-lime uppercase">{active.index}</p>
                  <h3 className="display mt-3 max-w-xl text-3xl text-ivory md:text-4xl">{active.line}</h3>
                  <p className="mt-4 max-w-[var(--measure)] text-lg leading-relaxed text-ivory/85">{active.body}</p>
                  <Link href={`/practice#${active.id}`} className="ui mt-6 inline-flex items-center gap-2 font-semibold text-lime underline decoration-lime decoration-2 underline-offset-4">
                    See the practice
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <AboutValues eyebrow="Our values" title="How the work is kept." />

        <section className="bg-sand">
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
                      selected ? "bg-lime text-green" : "border border-green/20 bg-sand text-green"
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
                <Link key={piece.id} href="/work" className="group block">
                  <div className="overflow-hidden rounded-[1.35rem] bg-green">
                    <img src={piece.image} alt={piece.alt} className="photo-zoom aspect-[16/10] max-h-52 w-full object-cover" />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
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

        <section className="bg-white">
          <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Clients</p>
                <h2 className="display mt-4 max-w-3xl text-4xl text-green md:text-6xl">The company we keep.</h2>
              </div>
              <Link href="/clients" className="ui font-semibold text-green underline decoration-lime decoration-2 underline-offset-4">
                All clients
              </Link>
            </div>
            <ClientMarks />
          </div>
        </section>

        <section className="on-green relative overflow-hidden bg-green text-ivory">
          <div className="weave pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div className="relative mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-16 md:grid-cols-12 md:px-12 md:py-24">
            <div className="md:col-span-7">
              <p className="eyebrow">The next brief</p>
              <h2 className="display mt-4 max-w-xl text-4xl leading-[1.05] md:text-6xl">Tell us the date, and what that day has to achieve.</h2>
              <Link href="/inquire" className="btn mt-8 bg-lime text-green hover:bg-ivory">
                Contact us
                <ArrowRight size={16} />
              </Link>
              <StudioMail className="mt-6 block break-all text-lg text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime" />
              <div className="mt-5">
                <SocialLinks />
              </div>
            </div>
            <ul className="grid w-fit grid-cols-2 gap-4 md:col-span-5 md:justify-self-end" aria-hidden>
              {briefMarks.map((d, index) => (
                <li key={d} className="icon-avatar icon-avatar-lg" style={{ animationDelay: `${index * 180}ms` }}>
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path className="icon-draw" style={{ animationDelay: `${index * 180}ms` }} d={d} />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-sand">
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

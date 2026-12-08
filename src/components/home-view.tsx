"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { AboutValues } from "@/components/about-values";
import { ClientMarks } from "@/components/clients-wall";
import { CountUp } from "@/components/count-up";
import { HomeHero } from "@/components/home-hero";
import { LineCycle } from "@/components/line-cycle";
import { LogoMark } from "@/components/logo";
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
import { useShelf } from "@/lib/shelf";
import { useDesk } from "@/lib/store";

export function HomeView() {
  const { events } = useDesk();
  const addedServices = useShelf("service");
  const addedWork = useShelf("work");
  const serviceList = [
    ...disciplines,
    ...addedServices.map((item, index) => ({
      index: item.lane || String(disciplines.length + index + 1).padStart(2, "0"),
      id: item.slug || item.id,
      title: item.title,
      line: item.line,
      body: item.body || item.line,
      image: item.image || frames.hall,
      imageAlt: item.imageAlt || item.title,
    })),
  ];
  const [lane, setLane] = useState<WorkLane>("All");
  const [practice, setPractice] = useState(0);
  const current = serviceList[practice] ?? serviceList[0];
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
    ...addedWork.map((item) => ({
      id: item.id,
      lane: (["Marketing", "Branding", "Events", "Concerts"].includes(item.lane) ? item.lane : "Events") as Exclude<WorkLane, "All">,
      badge: item.meta || item.lane || "Work",
      title: item.title,
      line: item.line,
      image: item.image || frames.hall,
      alt: item.imageAlt,
    })),
    ...workPieces.map((piece) => ({ ...piece, alt: "" })),
  ];
  const shown = (lane === "All" ? shelf : shelf.filter((piece) => piece.lane === lane)).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main id="content" className="min-h-screen overflow-hidden bg-ivory">
        <HomeHero />

        <SpaceMarquee slides={rooms} topClass="text-green" groundClass="bg-white" bottomClass="text-green" />

        <section className="on-green bg-green text-ivory">
          <div className="mx-auto flex max-w-[90rem] flex-wrap items-end justify-between gap-6 px-5 pt-10 md:px-12 md:pt-14">
            <div>
              <p className="eyebrow">Our clients</p>
              <h2 className="display mt-4 max-w-3xl text-3xl text-ivory md:text-6xl">The company we keep.</h2>
            </div>
            <Link href="/clients" className="btn bg-lime text-green hover:bg-green hover:text-white">
              All clients
            </Link>
          </div>
          <ClientMarks />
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
            <span className="frame frame-arch">
              <img
                src={frames.hall}
                alt="An event floor, lit and empty, before the doors open."
                className="aspect-[3/4] w-full object-cover"
              />
            </span>
          </div>
          <dl className="mx-auto grid max-w-[90rem] gap-4 px-5 pb-16 md:grid-cols-3 md:px-12 md:pb-24">
            <div className="bg-green px-6 py-8 text-ivory">
              <dt className="display text-5xl text-lime md:text-7xl">
                <CountUp to={9} />
              </dt>
              <dd className="mt-3 max-w-xs text-base text-ivory/85 md:text-lg">years of industry experience across the team.</dd>
            </div>
            <div className="bg-sand px-6 py-8 text-green">
              <dt className="display text-5xl md:text-7xl">4</dt>
              <dd className="mt-3 max-w-xs text-base md:text-lg">ways the work shows up.</dd>
            </div>
            <div className="bg-sand px-6 py-8 text-green">
              <dt className="display text-4xl md:text-6xl">Addis</dt>
              <dd className="mt-3 max-w-xs text-base md:text-lg">Ababa is home. The programme can travel when the brief does.</dd>
            </div>
          </dl>
        </section>

        <section className="on-green bg-green text-ivory">
          <div className="flex justify-center px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="grid w-fit max-w-full grid-cols-[auto_max-content] items-center gap-x-[0.95em] gap-y-[0.38em] text-[clamp(1.05rem,0.18rem+3.9vw,5rem)]">
              <p className="eyebrow col-start-2 row-start-1">We are</p>
              <LogoMark className="col-start-1 row-start-2 h-[4.35em] w-auto self-center text-ivory" />
              <div className="col-start-2 row-start-2">
                <LineCycle lines={manifesto} />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white text-green">
          <div className="mx-auto grid max-w-[90rem] items-start gap-8 px-5 py-14 md:px-12 md:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.85fr)] lg:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow">What we do</p>
                <h2 className="display mt-4 max-w-xl text-3xl text-green md:text-6xl">Each brief starts with a question.</h2>
              </Reveal>
              <ul className="mt-8 border-t border-green/15">
                {serviceList.map((item, index) => {
                  const open = index === practice;
                  return (
                    <li key={item.id} className="border-b border-green/15" onMouseEnter={() => setPractice(index)}>
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setPractice(index)}
                        onFocus={() => setPractice(index)}
                        className="flex w-full cursor-pointer items-baseline gap-4 py-4 text-left md:py-5"
                      >
                        <span className="flex w-8 shrink-0 items-center gap-2">
                          <span className={`inline-block h-2 w-2 ${open ? "bg-lime" : "bg-transparent"}`} />
                        </span>
                        <span className="ui w-8 shrink-0 text-xs font-semibold tracking-[0.14em] text-green">{item.index}</span>
                        <span className={`display text-xl leading-tight transition-colors duration-200 md:text-3xl ${open ? "text-green" : "text-forest"}`}>
                          {item.title}
                        </span>
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden" inert={!open} aria-hidden={!open}>
                          <div className="pb-5 pl-12">
                            <p className="max-w-md text-base leading-relaxed lg:sr-only">{item.line}</p>
                            <span className="mt-3 block overflow-hidden rounded-[1.35rem] bg-green lg:hidden">
                              <img src={item.image} alt="" className="aspect-[4/3] w-full object-cover" />
                            </span>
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
              <span className="block overflow-hidden rounded-[1.35rem] bg-green">
                <img key={current.id} src={current.image} alt={current.imageAlt} className="photo-zoom aspect-[4/5] w-full object-cover" />
              </span>
              <p className="mt-5 max-w-sm text-2xl leading-snug text-green">{current.line}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green">
                See the practice
                <ArrowUpRight size={15} className="transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>
        </section>

        <AboutValues eyebrow="Our values" title="How the work is kept." tone="green" />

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
                      selected ? "bg-green text-ivory" : "border border-green/15 bg-sand text-green"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <div className="mt-12 grid items-stretch gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((piece, index) => (
                <Link key={piece.id} href={`/work?piece=${piece.id}`} className="group flex h-full flex-col">
                  <span className="block h-72 overflow-hidden rounded-[1.35rem] bg-green md:h-80">
                    <img src={piece.image} alt={piece.alt} className="photo-zoom h-full w-full object-cover" />
                  </span>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="ui text-xs font-medium tracking-[0.14em] text-forest uppercase">{piece.badge}</p>
                      <h3 className="mt-2 text-2xl text-green italic">{piece.title}</h3>
                    </div>
                    <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-green/15 text-green transition duration-200 group-hover:-translate-y-0.5 group-hover:border-lime group-hover:bg-lime">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <Link href="/work" className="btn btn-solid">
                The full shelf
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-ivory text-green">
          <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-5 py-12 md:grid-cols-2 md:px-12 md:py-28">
            <div>
              <p className="eyebrow">The next brief</p>
              <h2 className="display mt-4 max-w-3xl text-3xl leading-[1.05] text-green md:text-6xl md:leading-[1.02]">Tell us the date, and what that day has to achieve.</h2>
              <Link href="/inquire" className="btn mt-8 bg-lime text-green hover:bg-green hover:text-white">
                Contact us
                <ArrowRight size={16} />
              </Link>
              <StudioMail className="mt-6 block break-all text-lg text-green underline decoration-green/30 underline-offset-4 hover:decoration-green" />
              <div className="mt-5">
                <SocialLinks tone="green" />
              </div>
            </div>
            <div className="flex justify-center md:justify-end" aria-hidden>
              <LogoMark className="h-36 w-36 text-green md:h-72 md:w-72" />
            </div>
          </div>
        </section>

        <section className="bg-white">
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

import Link from "next/link";
import { RoomMarks } from "@/components/brand-marks";
import { LogoMark } from "@/components/logo";
import { frames } from "@/lib/photos";

export function InteriorHero({
  crumb,
  title,
  line,
  image,
  imageAlt,
}: {
  crumb: string;
  title: string;
  line: string;
  image: string;
  imageAlt: string;
}) {
  const second = image === frames.hall ? frames.stage : frames.hall;

  return (
    <header className="relative isolate overflow-hidden bg-sand text-green">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40 blur-3xl">
        <img src={image} alt="" className="h-full w-full object-cover object-top" />
      </div>
      <div className="relative z-10 mx-auto grid max-w-[90rem] items-center gap-10 px-5 pt-32 pb-16 md:grid-cols-2 md:px-12 md:pt-36 md:pb-20">
        <div className="flex flex-col items-start">
          <p className="ui text-[13px] font-semibold tracking-[0.14em] uppercase">
            <Link href="/" className="text-forest">
              Home
            </Link>
            <span aria-hidden className="mx-3 inline-block h-1.5 w-1.5 rotate-45 bg-lime shadow-[0_0_12px_rgba(156,202,59,0.85)]" />
            <span className="text-green">{crumb}</span>
          </p>
          <h1 className="mt-5 max-w-[10ch] font-[family-name:var(--font-source)] text-[clamp(3.4rem,6.5vw,5.6rem)] leading-[0.92] font-normal tracking-[-0.03em] text-green">
            {title}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-green/80">{line}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/inquire" className="btn bg-lime text-green hover:bg-ivory">
              Let&apos;s talk
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href="/work" className="ui font-semibold text-green underline decoration-lime decoration-2 underline-offset-4">
              See the work
            </Link>
          </div>
          <RoomMarks />
        </div>
        <div className="relative mx-auto h-[30rem] w-full max-w-xl sm:h-[34rem]">
          <img
            src={second}
            alt=""
            className="absolute top-10 left-0 z-10 h-52 w-40 rounded-[1.25rem] object-cover shadow-[0_22px_44px_rgba(18,52,29,0.18)] ring-8 ring-sand sm:h-64 sm:w-48"
          />
          <img src={image} alt={imageAlt} className="absolute top-0 right-0 h-[24rem] w-[78%] rounded-[1.35rem] object-cover sm:h-[28rem]" />
          <LogoMark className="pointer-events-none absolute right-3 bottom-2 z-20 h-16 w-16 text-lime sm:h-20 sm:w-20" />
        </div>
      </div>
    </header>
  );
}

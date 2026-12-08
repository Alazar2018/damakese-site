"use client";

import { useEffect, useState } from "react";
import { studioPlace } from "@/lib/site";

const KEY = "damakese-desk-guide";

const steps = [
  {
    target: "desk",
    title: "The desk is open",
    body: "You are signed in. This book holds the days, the briefs, and what the public site shows. The guide walks each section once.",
  },
  {
    target: "days",
    title: "Days",
    body: "Add a produced day: the name, the date, the room, and whether the public site may show it.",
  },
  {
    target: "briefs",
    title: "Briefs",
    body: "Inquiries land here, including a career note. Move each one from new, to review, to briefed, to closed.",
  },
  {
    target: "work",
    title: "Work",
    body: "Add a piece for the public shelf. Give it a title, a shelf, a line, and an image address.",
  },
  {
    target: "careers",
    title: "Careers",
    body: "Add a seat people can write for. It appears on the careers board with the roles already listed.",
  },
  {
    target: "clients",
    title: "Clients",
    body: "Keep the organisation, the person, and a note. This list stays on the desk.",
  },
  {
    target: "news",
    title: "News",
    body: "Add a note for the newsroom. Put the date in the date field and the lede on the short line.",
  },
  {
    target: "services",
    title: "Services",
    body: "Add a way the work shows up. It joins the services menu and the practice page.",
  },
  {
    target: "run",
    title: "Run sheet",
    body: "The order of the day: a time, a task, and who owns it.",
  },
  {
    target: "",
    title: "Where the studio is",
    body: `${studioPlace.name}, ${studioPlace.area}. ${studioPlace.nameAm}. ${studioPlace.areaAm}.`,
  },
];

type Hole = { top: number; left: number; width: number; height: number };

export function DeskGuide({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [hole, setHole] = useState<Hole | null>(null);
  const current = steps[step];

  useEffect(() => {
    if (open) setStep(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function place() {
      const target = current.target;
      if (!target) {
        setHole(null);
        return;
      }
      const node = document.querySelector<HTMLElement>(`[data-desk-target="${target}"]`);
      if (!node) {
        setHole(null);
        return;
      }
      node.scrollIntoView({ block: "nearest", inline: "nearest" });
      const box = node.getBoundingClientRect();
      setHole({ top: box.top - 4, left: box.left - 4, width: box.width + 8, height: box.height + 8 });
    }
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open, current.target]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const last = step === steps.length - 1;
  let cardStyle: { top: number; left: number } | undefined;
  if (hole) {
    let left = hole.left + hole.width + 16;
    let top = hole.top;
    if (left > window.innerWidth - 340) {
      left = 16;
      top = hole.top + hole.height + 16;
    }
    cardStyle = {
      top: Math.max(16, Math.min(top, window.innerHeight - 280)),
      left: Math.max(16, Math.min(left, window.innerWidth - 340)),
    };
  }

  function finish() {
    try {
      localStorage.setItem(KEY, "seen");
    } catch {
      /* this browser may be blocking storage */
    }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-labelledby="desk-guide-title">
      {hole ? (
        <>
          <div className="absolute inset-x-0 top-0 bg-green/75" style={{ height: hole.top }} />
          <div className="absolute left-0 bg-green/75" style={{ top: hole.top, width: hole.left, height: hole.height }} />
          <div className="absolute right-0 bg-green/75" style={{ top: hole.top, left: hole.left + hole.width, height: hole.height }} />
          <div className="absolute inset-x-0 bottom-0 bg-green/75" style={{ top: hole.top + hole.height }} />
          <div className="pointer-events-none absolute border-2 border-lime" style={hole} />
        </>
      ) : (
        <div className="absolute inset-0 bg-green/75" />
      )}
      <div
        className={`absolute w-[min(22rem,calc(100%-2rem))] bg-ivory p-6 text-green ${hole ? "" : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"}`}
        style={cardStyle}
      >
        <p className="eyebrow">
          Guide {String(step + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
        </p>
        <h2 id="desk-guide-title" className="display mt-3 text-2xl">
          {current.title}
        </h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed" style={{ fontFamily: "var(--font-source), var(--font-ethiopic), sans-serif" }}>{current.body}</p>
        {last ? (
          <a href={studioPlace.map} className="mt-4 inline-block text-sm font-semibold underline decoration-lime decoration-2 underline-offset-4">
            Open the map
          </a>
        ) : null}
        <div className="mt-6 flex items-center justify-between gap-3">
          <button type="button" className="ui text-sm" onClick={finish}>
            Leave
          </button>
          <div className="flex gap-2">
            {step > 0 ? (
              <button type="button" className="btn btn-ghost" onClick={() => setStep((value) => value - 1)}>
                Back
              </button>
            ) : null}
            <button type="button" className="btn btn-solid" onClick={() => (last ? finish() : setStep((value) => value + 1))}>
              {last ? "Done" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function deskGuideSeen() {
  try {
    return localStorage.getItem(KEY) === "seen";
  } catch {
    return true;
  }
}

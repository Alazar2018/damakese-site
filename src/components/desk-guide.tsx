"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { studioPlace } from "@/lib/site";

const KEY = "damakese-desk-guide-2";

export type TourStep = {
  href: string;
  target: string;
  title: string;
  body: string;
  form?: boolean;
};

const steps: TourStep[] = [
  {
    href: "/admin",
    target: "desk",
    title: "Creating from the desk",
    body: "This walk goes into each form: a day, a piece of work, a role, a client, a news note, a service, and a run-sheet line. Nothing is saved until you press the save button yourself.",
  },
  {
    href: "/admin/events",
    target: "days-add",
    title: "Start a day",
    body: "Add a day opens a blank produced date. Next opens that form.",
  },
  {
    href: "/admin/events",
    target: "days-form",
    title: "What a day needs",
    form: true,
    body: "Name and date are required. Kind is the shelf. Venue is the room. Choose Public for the work page, or Internal to keep the day on the desk.",
  },
  {
    href: "/admin/events",
    target: "days-save",
    title: "Write the day",
    form: true,
    body: "Add the day writes it to the book. The guide does not press this.",
  },
  {
    href: "/admin/works",
    target: "works-add",
    title: "Start a piece of work",
    body: "Add a piece opens a blank card for the public shelf. Next opens that form.",
  },
  {
    href: "/admin/works",
    target: "works-form",
    title: "What a piece needs",
    form: true,
    body: "Title is the name on the card. Shelf is Marketing, Branding, Events, or Concerts. The line sits under the title. Choose a photograph for the card.",
  },
  {
    href: "/admin/works",
    target: "works-save",
    title: "Publish the piece",
    form: true,
    body: "Save puts it on the work page and on the homepage shelf.",
  },
  {
    href: "/admin/careers",
    target: "careers-add",
    title: "Start a role",
    body: "Add a role opens a blank seat. Next opens that form.",
  },
  {
    href: "/admin/careers",
    target: "careers-form",
    title: "What a role needs",
    form: true,
    body: "Title is the role. Desk is the team, such as Studio or Production. Type is how they write in, such as Full time. The line is what the careers board shows.",
  },
  {
    href: "/admin/careers",
    target: "careers-save",
    title: "Publish the role",
    form: true,
    body: "Save adds the seat beside the roles already listed. People can open it and write in.",
  },
  {
    href: "/admin/clients",
    target: "clients-add",
    title: "Start a client",
    body: "Add a client opens a blank record. Next opens that form.",
  },
  {
    href: "/admin/clients",
    target: "clients-form",
    title: "What a client needs",
    form: true,
    body: "Organisation and the person are required. Choose a mark. Save puts that client on the public clients page, in the same row as the others, and in the homepage reel.",
  },
  {
    href: "/admin/clients",
    target: "clients-save",
    title: "Keep the client",
    form: true,
    body: "Add the client writes the record to the desk.",
  },
  {
    href: "/admin/news",
    target: "news-add",
    title: "Start a news note",
    body: "Add a note opens a blank newsroom item. Next opens that form.",
  },
  {
    href: "/admin/news",
    target: "news-form",
    title: "What a note needs",
    form: true,
    body: "Title is the headline. Date is the day of the note. The lede is the short line under the headline. The longer note is the rest.",
  },
  {
    href: "/admin/news",
    target: "news-save",
    title: "Publish the note",
    form: true,
    body: "Save puts the note at the top of the newsroom.",
  },
  {
    href: "/admin/services",
    target: "services-add",
    title: "Start a service",
    body: "Add a service opens a blank way the work shows up. Next opens that form.",
  },
  {
    href: "/admin/services",
    target: "services-form",
    title: "What a service needs",
    form: true,
    body: "Title is the service. The line is the sentence people remember. Index can continue from 05. A photograph is optional.",
  },
  {
    href: "/admin/services",
    target: "services-save",
    title: "Publish the service",
    form: true,
    body: "Save adds it to the services menu and the practice page.",
  },
  {
    href: "/admin/inquiries",
    target: "briefs-list",
    title: "Briefs that arrive",
    body: "You do not create these. A brief from the public site lands here, including a career application. Open one and move it from new, to review, to briefed, to closed.",
  },
  {
    href: "/admin/run-sheet",
    target: "run-add",
    title: "Start a run-sheet line",
    body: "Add a line opens a blank cue for a day. Next opens that form.",
  },
  {
    href: "/admin/run-sheet",
    target: "run-form",
    title: "What a line needs",
    form: true,
    body: "Pick the day, then the time, the task, and who owns it. State starts open.",
  },
  {
    href: "/admin/run-sheet",
    target: "run-save",
    title: "Write the line",
    form: true,
    body: "Add the line puts that cue on the day’s run sheet.",
  },
  {
    href: "/admin",
    target: "",
    title: "Where the studio is",
    body: `${studioPlace.name}, ${studioPlace.area}. ${studioPlace.nameAm}. ${studioPlace.areaAm}.`,
  },
];

const TourContext = createContext<TourStep | null>(null);

export function useTourStep() {
  return useContext(TourContext);
}

type Hole = { top: number; left: number; width: number; height: number };

export function DeskTour({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [step, setStep] = useState(0);
  const [hole, setHole] = useState<Hole | null>(null);
  const current = open ? steps[step] : null;

  useEffect(() => {
    if (open) setStep(0);
  }, [open]);

  useEffect(() => {
    if (!current) return;
    if (pathname !== current.href) router.push(current.href);
  }, [current, pathname, router]);

  useEffect(() => {
    if (!open || !current) return;
    const shown = current;
    let frame = 0;
    let tries = 0;
    function place() {
      if (!shown.target) {
        setHole(null);
        return;
      }
      const node = document.querySelector<HTMLElement>(`[data-desk-target="${shown.target}"]`);
      if (!node && tries < 40) {
        tries += 1;
        frame = window.requestAnimationFrame(place);
        return;
      }
      if (!node) {
        setHole(null);
        return;
      }
      node.scrollIntoView({ block: "center", inline: "nearest" });
      const box = node.getBoundingClientRect();
      setHole({ top: box.top - 6, left: box.left - 6, width: box.width + 12, height: box.height + 12 });
    }
    place();
    window.addEventListener("resize", place);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
    };
  }, [open, current, pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const last = step === steps.length - 1;
  let cardStyle: { top: number; left: number } | undefined;
  if (hole && open) {
    if (hole.height > 280) {
      cardStyle = {
        top: Math.max(16, window.innerHeight - 292),
        left: Math.max(16, (window.innerWidth - 352) / 2),
      };
    } else {
      let left = hole.left + hole.width + 16;
      let top = hole.top;
      if (left > window.innerWidth - 340) {
        left = 16;
        top = Math.min(hole.top + hole.height + 16, window.innerHeight - 280);
      }
      cardStyle = {
        top: Math.max(16, Math.min(top, window.innerHeight - 300)),
        left: Math.max(16, Math.min(left, window.innerWidth - 340)),
      };
    }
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
    <TourContext.Provider value={current}>
      {children}
      {open && current ? (
        <div className="pointer-events-none fixed inset-0 z-[90]" data-desk-guide="open" role="dialog" aria-modal="true" aria-labelledby="desk-guide-title">
          {hole ? (
            <>
              <div className="pointer-events-auto absolute inset-x-0 top-0 bg-green/75" style={{ height: Math.max(hole.top, 0) }} />
              <div className="pointer-events-auto absolute left-0 bg-green/75" style={{ top: hole.top, width: Math.max(hole.left, 0), height: hole.height }} />
              <div className="pointer-events-auto absolute bg-green/75" style={{ top: hole.top, left: hole.left + hole.width, right: 0, height: hole.height }} />
              <div className="pointer-events-auto absolute inset-x-0 bg-green/75" style={{ top: hole.top + hole.height, bottom: 0 }} />
              <div className="pointer-events-none absolute border-2 border-lime" style={hole} />
            </>
          ) : (
            <div className="pointer-events-auto absolute inset-0 bg-green/75" />
          )}
          <div
            className={`pointer-events-auto absolute z-10 w-[min(22rem,calc(100%-2rem))] bg-ivory p-6 text-green ${hole ? "" : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"}`}
            style={cardStyle}
          >
            <p className="eyebrow">
              Guide {String(step + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
            </p>
            <h2 id="desk-guide-title" className="display mt-3 text-2xl">
              {current.title}
            </h2>
            <p className="mt-3 text-[1.05rem] leading-relaxed" style={{ fontFamily: "var(--font-source), var(--font-ethiopic), sans-serif" }}>
              {current.body}
            </p>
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
      ) : null}
    </TourContext.Provider>
  );
}

export function deskGuideSeen() {
  try {
    return localStorage.getItem(KEY) === "seen";
  } catch {
    return true;
  }
}

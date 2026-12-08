"use client";

import { FormEvent, useEffect, useState } from "react";
import { useTourStep } from "@/components/desk-guide";
import { preparePhoto } from "@/components/image-field";
import { Modal } from "@/components/modal";
import { removeShelf, saveShelf, useShelf, type ShelfItem, type ShelfKind } from "@/lib/shelf";

const copy: Record<ShelfKind, { eyebrow: string; title: string; add: string; lane: string; meta: string; line: string }> = {
  work: {
    eyebrow: "Work",
    title: "Pieces for the public shelf.",
    add: "Add a piece",
    lane: "Shelf",
    meta: "Badge",
    line: "The line under the title",
  },
  career: {
    eyebrow: "Careers",
    title: "Seats people can write for.",
    add: "Add a role",
    lane: "Desk",
    meta: "Type",
    line: "One line on the board",
  },
  news: {
    eyebrow: "News",
    title: "Notes for the newsroom.",
    add: "Add a note",
    lane: "Section",
    meta: "Date",
    line: "The lede",
  },
  service: {
    eyebrow: "Services",
    title: "Ways the work shows up.",
    add: "Add a service",
    lane: "Index",
    meta: "Short name",
    line: "The line people remember",
  },
};

function empty(kind: ShelfKind): ShelfItem {
  return { id: "", kind, title: "", slug: "", line: "", body: "", lane: "", meta: "", image: "", imageAlt: "" };
}

const pageFor: Record<ShelfKind, string> = {
  work: "/admin/works",
  career: "/admin/careers",
  news: "/admin/news",
  service: "/admin/services",
};

const markFor: Record<ShelfKind, string> = {
  work: "works",
  career: "careers",
  news: "news",
  service: "services",
};

export function ShelfDesk({ kind }: { kind: ShelfKind }) {
  const tour = useTourStep();
  const items = useShelf(kind);
  const text = copy[kind];
  const [draft, setDraft] = useState<ShelfItem | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [list, setList] = useState<ShelfItem[] | null>(null);
  const shown = list ?? items;

  useEffect(() => {
    if (!tour || tour.href !== pageFor[kind]) return;
    if (tour.form) setDraft((current) => (current && current.id === "" ? current : empty(kind)));
    else setDraft(null);
  }, [tour, kind]);

  function close() {
    setDraft(null);
    setError("");
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!draft) return;
    if (draft.title.trim().length < 2) {
      setError("Give it a title.");
      return;
    }
    try {
      const saved = await saveShelf(draft, !draft.id);
      setList((current) => {
        const base = current ?? items;
        return draft.id ? base.map((item) => (item.id === saved.id ? saved : item)) : [saved, ...base];
      });
      setNotice("Saved to the public site.");
      close();
    } catch (err) {
      setError(err instanceof Error ? err.message : "The entry could not be saved.");
    }
  }

  async function onRemove(id: string) {
    try {
      await removeShelf(id);
      setList((current) => (current ?? items).filter((item) => item.id !== id));
      setNotice("Removed from the public site.");
      close();
    } catch (err) {
      setError(err instanceof Error ? err.message : "The entry could not be removed.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{text.eyebrow}</p>
          <h1 className="display mt-3 text-4xl text-green">{text.title}</h1>
        </div>
        <button type="button" data-desk-target={`${markFor[kind]}-add`} className="btn btn-solid" onClick={() => { setDraft(empty(kind)); setError(""); }}>
          {text.add}
        </button>
      </div>
      {notice ? <p className="mt-4 text-forest">{notice}</p> : null}
      <ul className="mt-10">
        {shown.length === 0 ? <li className="border-t border-stone py-8">Nothing added from the desk yet.</li> : null}
        {shown.map((item) => (
          <li key={item.id} className="grid items-start gap-3 border-t border-stone py-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="display text-2xl text-green">{item.title}</p>
              <p className="mt-2 text-sm text-forest">{item.lane || item.meta}</p>
            </div>
            <p className="md:col-span-5">{item.line}</p>
            <button type="button" className="btn btn-solid md:col-span-2" onClick={() => { setDraft(item); setError(""); }}>
              Edit
            </button>
          </li>
        ))}
      </ul>
      <Modal open={draft !== null} title={draft?.id ? "Edit" : text.add} onClose={close}>
        {draft ? (
          <form className="grid gap-4" data-desk-target={`${markFor[kind]}-form`} onSubmit={onSubmit}>
            <label className="field">
              <span>Title</span>
              <input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} required />
            </label>
            <label className="field">
              <span>{text.lane}</span>
              <input value={draft.lane} onChange={(event) => setDraft({ ...draft, lane: event.target.value })} />
            </label>
            <label className="field">
              <span>{text.meta}</span>
              <input value={draft.meta} onChange={(event) => setDraft({ ...draft, meta: event.target.value })} />
            </label>
            <label className="field">
              <span>{text.line}</span>
              <input value={draft.line} onChange={(event) => setDraft({ ...draft, line: event.target.value })} />
            </label>
            <label className="field">
              <span>Longer note</span>
              <textarea value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })} rows={4} />
            </label>
            <div className="grid gap-3">
              <p className="ui text-xs font-medium tracking-[0.2em] text-forest uppercase">Photograph</p>
              {draft.image ? (
                <img src={draft.image} alt="" className="aspect-[4/5] w-full max-w-xs object-cover" />
              ) : (
                <div className="grid aspect-[4/5] max-w-xs place-items-center bg-white px-4 text-center text-sm text-forest">No photograph yet.</div>
              )}
              <label className="btn btn-solid w-fit cursor-pointer">
                Choose a photograph
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = "";
                    if (!file) return;
                    void preparePhoto(file).then((photo) => {
                      if (!photo) {
                        setError("Use a photograph under 12 MB. JPG, PNG, or WebP.");
                        return;
                      }
                      setError("");
                      setDraft({ ...draft, image: photo.src, imageAlt: draft.imageAlt || photo.alt });
                    });
                  }}
                />
              </label>
            </div>
            <label className="field">
              <span>Image description</span>
              <input value={draft.imageAlt} onChange={(event) => setDraft({ ...draft, imageAlt: event.target.value })} />
            </label>
            {error ? <p className="error">{error}</p> : null}
            <div className="flex flex-wrap gap-3">
              <button type="submit" data-desk-target={`${markFor[kind]}-save`} className="btn btn-solid">Save</button>
              {draft.id ? (
                <button type="button" className="btn btn-ghost" onClick={() => void onRemove(draft.id)}>
                  Remove
                </button>
              ) : null}
            </div>
          </form>
        ) : null}
      </Modal>
    </div>
  );
}

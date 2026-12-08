"use client";

import { frames } from "@/lib/photos";
import { useShelf } from "@/lib/shelf";

export function NewsShelf() {
  const items = useShelf("news");
  if (!items.length) return null;

  return (
    <>
      {items.map((story, index) => (
        <li key={story.id} className="group grid items-start gap-6 border-t border-stone pt-10 md:grid-cols-12">
          <p className="display text-5xl leading-none text-green md:col-span-1">{String(index + 1).padStart(2, "0")}</p>
          <span className="block overflow-hidden rounded-[1.35rem] bg-green md:col-span-4">
            <img src={story.image || frames.hall} alt={story.imageAlt || ""} className="aspect-[4/5] w-full object-cover" />
          </span>
          <div className="md:col-span-7">
            <p className="ui text-sm text-forest">{story.meta}</p>
            <h2 className="display mt-3 text-3xl text-green md:text-4xl">{story.title}</h2>
            <p className="mt-4 text-lg">{story.line}</p>
          </div>
        </li>
      ))}
    </>
  );
}

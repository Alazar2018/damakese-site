"use client";

import { useEffect, useState } from "react";

export const shelfKinds = ["work", "career", "news", "service"] as const;
export type ShelfKind = (typeof shelfKinds)[number];

export type ShelfItem = {
  id: string;
  kind: ShelfKind;
  title: string;
  slug: string;
  line: string;
  body: string;
  lane: string;
  meta: string;
  image: string;
  imageAlt: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export function useShelf(kind: ShelfKind) {
  const [items, setItems] = useState<ShelfItem[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/shelf?kind=${kind}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data: { items?: ShelfItem[] }) => setItems(Array.isArray(data.items) ? data.items : []))
      .catch(() => setItems([]));
    return () => controller.abort();
  }, [kind]);

  return items;
}

export async function saveShelf(item: ShelfItem, isNew: boolean) {
  const path = isNew ? "/shelf" : `/shelf/${item.id}`;
  const res = await fetch(`${API_URL}${path}`, {
    method: isNew ? "POST" : "PATCH",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(body?.message || "The entry could not be saved.");
  }
  return (await res.json()) as ShelfItem;
}

export async function removeShelf(id: string) {
  const res = await fetch(`${API_URL}/shelf/${id}`, { method: "DELETE", credentials: "include" });
  if (!res.ok) throw new Error("The entry could not be removed.");
}

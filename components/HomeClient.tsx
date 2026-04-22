"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid, Map as MapIcon, SlidersHorizontal } from "lucide-react";
import { clsx } from "clsx";
import PinCard from "./PinCard";
import MapLoader from "./MapLoader";
import type { Pin, Photo, User } from "@/lib/types";
import { TIMING_LABELS, ALL_TAGS } from "@/lib/constants";

const TIMINGS = ["sunrise", "golden", "midday", "sunset", "blue", "night", "any"];

export default function HomeClient({
  pins,
  photos,
  users,
  searchQuery = "",
}: {
  pins: Pin[];
  photos: Photo[];
  users: User[];
  searchQuery?: string;
}) {
  const router = useRouter();
  const [view, setView] = useState<"split" | "map" | "grid">("split");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [filterTiming, setFilterTiming] = useState<string | null>(null);
  const [filterTag, setFilterTag] = useState<string | null>(null);

  const photoMap = new Map<string, Photo>(photos.map((p) => [p.pinId, p]));
  const userMap = new Map<string, User>(users.map((u) => [u.id, u]));

  const q = searchQuery.toLowerCase().trim();

  const filtered = pins.filter((p) => {
    if (filterTiming && p.timing !== filterTiming) return false;
    if (filterTag && !p.tags.includes(filterTag)) return false;
    if (q) {
      const haystack = `${p.title} ${p.city} ${p.country} ${p.tags.join(" ")} ${p.description}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const coverPhotos = photos.filter((p) => {
    const pin = pins.find((pin) => pin.coverPhotoId === p.id);
    return !!pin;
  });

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 64px)" }}>
      {/* Filter bar */}
      <div className="flex items-center gap-3 overflow-x-auto border-b border-ink-3 px-5 py-3 scrollbar-none">
        {/* View toggle */}
        <div className="flex shrink-0 items-center rounded-full border border-ink-4 bg-ink-2 p-0.5">
          {(["split", "grid", "map"] as const).map((v) => {
            const Icon = v === "grid" ? LayoutGrid : v === "map" ? MapIcon : SlidersHorizontal;
            return (
              <button
                key={v}
                onClick={() => setView(v)}
                className={clsx(
                  "flex h-7 w-7 items-center justify-center rounded-full text-xs transition",
                  view === v ? "bg-bone text-ink" : "text-bone-dim hover:text-bone"
                )}
              >
                <Icon size={14} />
              </button>
            );
          })}
        </div>

        <div className="h-5 w-px bg-ink-4 shrink-0" />

        {/* Timing chips */}
        {TIMINGS.map((t) => (
          <button
            key={t}
            onClick={() => setFilterTiming(filterTiming === t ? null : t)}
            className={clsx("chip shrink-0", filterTiming === t && "chip-active")}
          >
            {TIMING_LABELS[t]}
          </button>
        ))}

        <div className="h-5 w-px bg-ink-4 shrink-0" />

        {/* Tag chips */}
        {ALL_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilterTag(filterTag === tag ? null : tag)}
            className={clsx("chip shrink-0 capitalize", filterTag === tag && "chip-active")}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Listings panel */}
        {view !== "map" && (
          <div
            className={clsx(
              "flex flex-col overflow-y-auto",
              view === "split" ? "w-full md:w-[480px] lg:w-[540px]" : "w-full"
            )}
          >
            {/* Search banner */}
            {q && (
              <div className="mx-5 mt-4 flex items-center justify-between rounded-xl bg-coral/10 px-3 py-2 text-xs text-coral">
                <span>Showing results for &quot;{searchQuery}&quot;</span>
                <button onClick={() => router.push("/")} className="hover:text-coral-soft underline">
                  Clear
                </button>
              </div>
            )}
            {/* Count */}
            <div className="px-5 pt-4 pb-2 text-xs text-bone-faint">
              {filtered.length} spot{filtered.length !== 1 ? "s" : ""} found
            </div>

            <div
              className={clsx(
                "grid gap-4 p-5 pt-2",
                view === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1 sm:grid-cols-2"
              )}
            >
              {filtered.map((pin) => (
                <PinCard
                  key={pin.id}
                  pin={pin}
                  coverPhoto={photoMap.get(pin.coverPhotoId)}
                  author={userMap.get(pin.authorId)}
                  className={clsx(
                    "cursor-pointer transition",
                    activePin === pin.id && "ring-2 ring-coral"
                  )}
                />
              ))}
            </div>
          </div>
        )}

        {/* Map panel */}
        {view !== "grid" && (
          <div className={clsx("relative flex-1", view === "map" && "w-full")}>
            <MapLoader
              pins={filtered}
              photos={coverPhotos}
              activePin={activePin}
              onPinClick={(id) => {
                setActivePin(id);
                if (view === "map") router.push(`/pin/${id}`);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

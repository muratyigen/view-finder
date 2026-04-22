"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Clock, MapPin } from "lucide-react";
import { clsx } from "clsx";
import type { Pin, Photo, User } from "@/lib/types";
import { TIMING_LABELS } from "@/lib/constants";

const TIMING_COLORS: Record<string, string> = {
  sunrise: "text-amber-400",
  golden: "text-yellow-400",
  midday: "text-sky-400",
  sunset: "text-orange-400",
  blue: "text-blue-400",
  night: "text-indigo-400",
  any: "text-bone-dim",
};

export default function PinCard({
  pin,
  coverPhoto,
  author,
  className,
}: {
  pin: Pin;
  coverPhoto: Photo | undefined;
  author: User | undefined;
  className?: string;
}) {
  return (
    <Link
      href={`/pin/${pin.id}`}
      className={clsx(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-ink-2 border border-ink-3 transition-all duration-200 hover:border-ink-4 hover:shadow-2xl hover:-translate-y-0.5",
        className
      )}
    >
      {/* Photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-3">
        {coverPhoto && (
          <Image
            src={coverPhoto.url}
            alt={pin.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-2/80 via-transparent to-transparent" />

        {/* Like badge */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-ink/70 px-2.5 py-1 text-xs text-bone backdrop-blur-sm">
          <Heart size={11} className="fill-coral text-coral" />
          {coverPhoto?.likes.toLocaleString() ?? 0}
        </div>

        {/* Timing badge */}
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-ink/70 px-2.5 py-1 text-xs backdrop-blur-sm">
          <Clock size={11} className={TIMING_COLORS[pin.timing]} />
          <span className={TIMING_COLORS[pin.timing]}>
            {TIMING_LABELS[pin.timing]}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1.5 p-4">
        <h3 className="font-semibold leading-tight text-bone line-clamp-1">
          {pin.title}
        </h3>
        <div className="flex items-center gap-1 text-xs text-bone-dim">
          <MapPin size={11} />
          <span>
            {pin.city}, {pin.country}
          </span>
        </div>

        {/* Tags */}
        <div className="mt-1 flex flex-wrap gap-1">
          {pin.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-ink-3 px-2 py-0.5 text-[11px] text-bone-faint"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

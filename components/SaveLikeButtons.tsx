"use client";

import { useState, useTransition } from "react";
import { Heart, Bookmark, Check } from "lucide-react";
import { toggleRouteLike } from "@/app/actions";

export default function SaveLikeButtons({
  initialLikes,
  routeId,
}: {
  initialLikes: number;
  routeId?: string;
}) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [, startTransition] = useTransition();
  const count = initialLikes + (liked ? 1 : 0);

  function handleLike() {
    const next = !liked;
    setLiked(next);
    if (routeId) {
      startTransition(() => {
        toggleRouteLike(routeId, next).catch(() => setLiked(liked));
      });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={() => setSaved((s) => !s)}
        className={`w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold transition ${
          saved
            ? "bg-coral text-white"
            : "bg-coral text-white hover:bg-coral-soft"
        }`}
      >
        {saved ? <Check size={16} /> : <Bookmark size={16} />}
        {saved ? "Saved!" : "Save this route"}
      </button>
      <button
        onClick={handleLike}
        className={`w-full flex items-center justify-center gap-2 rounded-2xl border py-3.5 text-sm transition ${
          liked
            ? "border-coral/40 text-coral"
            : "border-ink-4 text-bone-dim hover:text-bone"
        }`}
      >
        <Heart size={14} className={liked ? "fill-coral text-coral" : ""} />
        {liked ? `${count.toLocaleString()} likes` : `Like (${count.toLocaleString()})`}
      </button>
    </div>
  );
}

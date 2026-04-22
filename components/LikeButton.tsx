"use client";

import { useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { clsx } from "clsx";
import { togglePhotoLike } from "@/app/actions";

export default function LikeButton({
  initialCount,
  size = "md",
  photoId,
}: {
  initialCount: number;
  size?: "sm" | "md";
  photoId?: string;
}) {
  const [liked, setLiked] = useState(false);
  const [, startTransition] = useTransition();
  const count = initialCount + (liked ? 1 : 0);

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    const next = !liked;
    setLiked(next);
    if (photoId) {
      startTransition(() => {
        togglePhotoLike(photoId, next).catch(() => setLiked(liked));
      });
    }
  }

  return (
    <button
      onClick={handleClick}
      className={clsx(
        "flex items-center gap-1 rounded-full transition active:scale-90",
        size === "sm"
          ? "bg-ink-3 px-2.5 py-1 text-xs"
          : "bg-ink-3 px-3 py-1.5 text-sm",
        liked ? "text-coral" : "text-bone-dim hover:text-coral"
      )}
    >
      <Heart
        size={size === "sm" ? 11 : 14}
        className={clsx("transition", liked && "fill-coral")}
      />
      {count.toLocaleString()}
    </button>
  );
}

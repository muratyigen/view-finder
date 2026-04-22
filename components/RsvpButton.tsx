"use client";

import { useState, useTransition } from "react";
import { Check, Users } from "lucide-react";
import { toggleRsvp } from "@/app/actions";

export default function RsvpButton({
  spotsLeft,
  initialCount,
  eventId,
}: {
  spotsLeft: number;
  initialCount: number;
  eventId?: string;
}) {
  const [joined, setJoined] = useState(false);
  const [, startTransition] = useTransition();
  const count = initialCount + (joined ? 1 : 0);
  const spots = spotsLeft - (joined ? 1 : 0);

  if (spotsLeft === 0 && !joined) {
    return (
      <button className="w-full rounded-2xl border border-ink-4 py-3.5 text-sm text-bone-dim cursor-not-allowed">
        Join waitlist
      </button>
    );
  }

  function handleRsvp() {
    const next = !joined;
    setJoined(next);
    if (eventId) {
      startTransition(() => {
        toggleRsvp(eventId, next).catch(() => setJoined(joined));
      });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className={`rounded-xl p-3 text-center text-sm font-semibold ${
        spots > 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
      }`}>
        <span className="flex items-center justify-center gap-1.5">
          <Users size={13} />
          {count} going · {spots > 0 ? `${spots} spot${spots !== 1 ? "s" : ""} left` : "Last spot taken!"}
        </span>
      </div>
      <button
        onClick={handleRsvp}
        className={`w-full rounded-2xl py-3.5 text-sm font-semibold transition flex items-center justify-center gap-2 ${
          joined
            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
            : "bg-coral text-white hover:bg-coral-soft"
        }`}
      >
        {joined && <Check size={16} />}
        {joined ? "You're going! (tap to cancel)" : "RSVP — Join event"}
      </button>
    </div>
  );
}

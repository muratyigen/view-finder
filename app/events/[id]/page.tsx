import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Users, Lock, MessageCircle } from "lucide-react";
import { events, getUser } from "@/lib/data";
import Avatar from "@/components/Avatar";
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function EventDetailPage(props: PageProps<"/events/[id]">) {
  const { id } = await props.params;
  const event = events.find((e) => e.id === id);
  if (!event) notFound();

  const host = getUser(event.hostId);
  const attendees = event.attendeeIds.map(getUser).filter(Boolean);
  const spotsLeft = event.maxAttendees - event.attendeeIds.length;

  return (
    <div className="min-h-screen bg-ink">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[320px] overflow-hidden">
        <Image src={event.cover} alt={event.title} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <Link
          href="/events"
          className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-2 text-sm text-bone backdrop-blur-sm hover:bg-ink/90"
        >
          <ArrowLeft size={16} /> All events
        </Link>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="mx-auto max-w-4xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-coral">
              {event.theme}
            </p>
            <h1 className="font-display text-4xl text-bone md:text-6xl">{event.title}</h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-5 py-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_300px]">
          {/* Left */}
          <div className="flex flex-col gap-8">
            <p className="text-lg leading-relaxed text-bone-dim">{event.description}</p>

            {/* Attendees */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-bone-faint">
                Who's going ({attendees.length})
              </h2>
              <div className="flex flex-wrap gap-3">
                {attendees.map((a) =>
                  a ? (
                    <Link
                      key={a.id}
                      href={`/profile/${a.id}`}
                      className="flex items-center gap-2 rounded-full border border-ink-3 bg-ink-2 px-3 py-1.5 text-sm transition hover:border-ink-4"
                    >
                      <Avatar src={a.avatar} name={a.name} size={24} />
                      <span className="text-bone">@{a.handle}</span>
                    </Link>
                  ) : null
                )}
              </div>
            </div>

            {/* Discussion stub */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-bone-faint flex items-center gap-2">
                <MessageCircle size={14} className="text-coral" />
                Discussion
              </h2>
              <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
                <p className="text-sm text-bone-dim">
                  Sign in to join the conversation.
                </p>
                <Link
                  href="/signup"
                  className="mt-3 inline-block rounded-full bg-coral px-4 py-2 text-sm font-semibold text-white hover:bg-coral-soft transition"
                >
                  Sign in / Sign up
                </Link>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {/* RSVP card */}
            <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
              <div className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-bone-dim flex items-center gap-1.5">
                    <Calendar size={13} className="text-coral" /> Date
                  </span>
                  <span className="text-right text-bone font-medium text-xs">
                    {formatDate(event.date)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-bone-dim flex items-center gap-1.5">
                    <MapPin size={13} className="text-coral" /> Location
                  </span>
                  <span className="font-medium text-bone">{event.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-bone-dim flex items-center gap-1.5">
                    <Users size={13} className="text-coral" /> Capacity
                  </span>
                  <span className="font-medium text-bone">
                    {event.attendeeIds.length}/{event.maxAttendees}
                  </span>
                </div>
                {event.visibility === "invite" && (
                  <div className="flex items-center gap-1 text-xs text-bone-faint">
                    <Lock size={11} /> Invite only event
                  </div>
                )}
              </div>

              <div
                className={`mt-4 rounded-xl p-3 text-center text-sm font-semibold ${
                  spotsLeft > 0
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-red-500/10 text-red-400"
                }`}
              >
                {spotsLeft > 0
                  ? `${spotsLeft} spot${spotsLeft !== 1 ? "s" : ""} remaining`
                  : "Fully booked"}
              </div>

              <button
                className="mt-4 w-full rounded-2xl bg-coral py-3.5 text-sm font-semibold text-white hover:bg-coral-soft transition disabled:opacity-50"
                disabled={spotsLeft === 0}
              >
                {spotsLeft > 0 ? "RSVP — Join event" : "Join waitlist"}
              </button>
            </div>

            {/* Host */}
            {host && (
              <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-bone-faint">
                  Hosted by
                </p>
                <Link
                  href={`/profile/${host.id}`}
                  className="flex items-center gap-3 hover:opacity-80"
                >
                  <Avatar src={host.avatar} name={host.name} size={40} />
                  <div>
                    <p className="font-semibold text-bone">{host.name}</p>
                    <p className="text-xs text-bone-dim">@{host.handle}</p>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Users, Lock, MessageCircle } from "lucide-react";
import { getEvent } from "@/lib/db/events";
import Avatar from "@/components/Avatar";
import RsvpButton from "@/components/RsvpButton";

export const revalidate = 60;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric",
    year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

export default async function EventDetailPage(props: PageProps<"/events/[id]">) {
  const { id } = await props.params;
  const event = await getEvent(id).catch(() => null);
  if (!event) notFound();

  const attendees = event.event_attendees ?? [];
  const spotsLeft = event.max_attendees - attendees.length;

  return (
    <div className="min-h-screen bg-ink">
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[320px] overflow-hidden">
        {event.cover_url && (
          <Image src={event.cover_url} alt={event.title} fill priority className="object-cover" sizes="100vw" />
        )}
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
                Who&apos;s going ({attendees.length})
              </h2>
              <div className="flex flex-wrap gap-3">
                {attendees.map((a) =>
                  a.user ? (
                    <Link
                      key={a.user_id}
                      href={`/profile/${a.user.id}`}
                      className="flex items-center gap-2 rounded-full border border-ink-3 bg-ink-2 px-3 py-1.5 text-sm transition hover:border-ink-4"
                    >
                      <Avatar src={a.user.avatar_url} name={a.user.name} size={24} />
                      <span className="text-bone">@{a.user.handle}</span>
                    </Link>
                  ) : null
                )}
              </div>
            </div>

            {/* Discussion */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-bone-faint flex items-center gap-2">
                <MessageCircle size={14} className="text-coral" />
                Discussion
              </h2>
              <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
                <p className="text-sm text-bone-dim">Sign in to join the conversation.</p>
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
                    {attendees.length}/{event.max_attendees}
                  </span>
                </div>
                {event.visibility === "invite" && (
                  <div className="flex items-center gap-1 text-xs text-bone-faint">
                    <Lock size={11} /> Invite only event
                  </div>
                )}
              </div>
              <div className="mt-4">
                <RsvpButton
                  spotsLeft={spotsLeft}
                  initialCount={attendees.length}
                  eventId={event.id}
                />
              </div>
            </div>

            {event.host && (
              <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-bone-faint">
                  Hosted by
                </p>
                <Link href={`/profile/${event.host.id}`} className="flex items-center gap-3 hover:opacity-80">
                  <Avatar src={event.host.avatar_url} name={event.host.name} size={40} />
                  <div>
                    <p className="font-semibold text-bone">{event.host.name}</p>
                    <p className="text-xs text-bone-dim">@{event.host.handle}</p>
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

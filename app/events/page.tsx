import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users, Lock, ChevronRight } from "lucide-react";
import { getAllEvents } from "@/lib/db/events";
import Avatar from "@/components/Avatar";

export const revalidate = 60;

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default async function EventsPage() {
  const events = await getAllEvents().catch(() => []);

  return (
    <div className="min-h-screen bg-ink">
      <div className="border-b border-ink-3 bg-grid px-5 py-14 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-coral">
          Meet the community
        </p>
        <h1 className="font-display text-5xl leading-tight text-bone md:text-7xl">
          Photo <span className="italic">Events</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-bone-dim">
          Walks, workshops, and shooting tours organized by photographers near you.
        </p>
      </div>

      <div className="mx-auto max-w-5xl px-5 py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {events.map((event) => {
            const host = event.host as { id: string; handle: string; name: string; avatar_url: string | null } | null;
            const attendees = (event.event_attendees ?? []) as { user_id: string }[];
            const spotsLeft = event.max_attendees - attendees.length;
            const d = new Date(event.date);

            return (
              <Link
                key={event.id}
                href={`/events/${event.id}`}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink-3 bg-ink-2 transition hover:border-ink-4"
              >
                <div className="relative h-52 overflow-hidden">
                  {event.cover_url && (
                    <Image
                      src={event.cover_url}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />

                  <div className="absolute left-4 top-4 flex flex-col items-center rounded-2xl bg-ink/90 px-4 py-2 backdrop-blur-sm text-center">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-coral">
                      {d.toLocaleDateString("en-US", { month: "short" })}
                    </span>
                    <span className="text-2xl font-bold leading-none text-bone">
                      {d.getDate()}
                    </span>
                  </div>

                  {event.visibility === "invite" && (
                    <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-xs text-bone-dim backdrop-blur-sm">
                      <Lock size={10} />
                      Invite only
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-bone-faint mb-1">{event.theme}</p>
                  <h2 className="text-lg font-bold text-bone group-hover:text-coral-soft transition-colors">
                    {event.title}
                  </h2>
                  <div className="mt-2 flex flex-col gap-1.5 text-xs text-bone-dim">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} className="text-coral" />
                      {formatDate(event.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-coral" />
                      {event.city}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users size={12} className="text-coral" />
                      {attendees.length} going ·{" "}
                      <span className={spotsLeft < 3 ? "text-amber-400" : ""}>
                        {spotsLeft} spot{spotsLeft !== 1 ? "s" : ""} left
                      </span>
                    </span>
                  </div>

                  <div className="mt-auto pt-4 flex items-center justify-between">
                    {host && (
                      <div className="flex items-center gap-2">
                        <Avatar src={host.avatar_url} name={host.name} size={26} />
                        <span className="text-xs text-bone-dim">by @{host.handle}</span>
                      </div>
                    )}
                    <span className="flex items-center gap-0.5 text-xs text-coral">
                      Join <ChevronRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-ink-4 bg-ink-2 p-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-coral/10">
            <Calendar size={24} className="text-coral" />
          </div>
          <h3 className="text-lg font-bold text-bone">Host a photo event</h3>
          <p className="max-w-xs text-sm text-bone-dim">
            Organize a walk, workshop, or meetup for photographers in your city.
          </p>
          <Link
            href="/signup"
            className="mt-2 rounded-full bg-coral px-6 py-2.5 text-sm font-semibold text-white hover:bg-coral-soft transition"
          >
            Get started
          </Link>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Flame, Star, CalendarDays, TrendingUp } from "lucide-react";
import { getAllPins } from "@/lib/db/pins";
import { getTopPhotos } from "@/lib/db/photos";
import { getAllEvents } from "@/lib/db/events";
import { getFeaturedPhotographers } from "@/lib/db/profiles";
import Avatar from "@/components/Avatar";

export const revalidate = 60;

const TIMING_LABELS: Record<string, string> = {
  sunrise: "Sunrise", golden: "Golden hour", midday: "Midday",
  sunset: "Sunset", blue: "Blue hour", night: "Night", any: "Any time",
};

export default async function ExplorePage() {
  const [topPhotos, allPins, events, photographers] = await Promise.all([
    getTopPhotos(8).catch(() => []),
    getAllPins().catch(() => []),
    getAllEvents().catch(() => []),
    getFeaturedPhotographers(5).catch(() => []),
  ]);

  // Trending: pins sorted by sum of their photos' likes
  const photosByPin = new Map<string, number>();
  topPhotos.forEach((p) => {
    const cur = photosByPin.get(p.pin_id) ?? 0;
    photosByPin.set(p.pin_id, cur + p.likes_count);
  });
  const trending = [...allPins]
    .map((pin) => ({ pin, total: photosByPin.get(pin.id) ?? 0 }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 4);

  const upcoming = [...events]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-ink">
      {/* Marquee banner */}
      <div className="overflow-hidden border-b border-ink-3 bg-coral py-2.5">
        <div className="animate-marquee flex whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="mx-8 text-xs font-semibold uppercase tracking-widest text-white">
              ✦ Discover spots · Join photo walks · Buy prints · Connect with photographers
            </span>
          ))}
        </div>
      </div>

      <div className="border-b border-ink-3 bg-grid px-5 py-14 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-coral">
          What&apos;s happening
        </p>
        <h1 className="font-display text-5xl leading-tight text-bone md:text-7xl">
          Explore <span className="italic">the world</span>
        </h1>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-12 flex flex-col gap-16">
        {/* Top Photos */}
        <section>
          <div className="mb-6 flex items-center gap-2">
            <Flame size={18} className="text-coral" />
            <h2 className="text-lg font-bold text-bone">Top photos this week</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {topPhotos.map((photo) => {
              const author = photo.author as { id: string; handle: string; name: string; avatar_url: string | null } | null;
              return (
                <Link
                  key={photo.id}
                  href={`/pin/${photo.pin_id}`}
                  className="group relative overflow-hidden rounded-2xl border border-ink-3 bg-ink-2"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={photo.url}
                      alt={photo.caption}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-xs text-bone line-clamp-1">{photo.caption}</p>
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-bone-dim">
                        <Heart size={9} className="fill-coral text-coral" />
                        {photo.likes_count.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  {author && (
                    <div className="flex items-center gap-2 p-3">
                      <Avatar src={author.avatar_url} name={author.name} size={22} />
                      <span className="text-xs text-bone-dim">@{author.handle}</span>
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Trending Spots */}
        <section>
          <div className="mb-6 flex items-center gap-2">
            <TrendingUp size={18} className="text-coral" />
            <h2 className="text-lg font-bold text-bone">Trending spots</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trending.map(({ pin, total }) => (
              <Link
                key={pin.id}
                href={`/pin/${pin.id}`}
                className="group relative overflow-hidden rounded-2xl border border-ink-3 bg-ink-2 transition hover:border-ink-4"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {pin.cover_url && (
                    <Image
                      src={pin.cover_url}
                      alt={pin.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="25vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                </div>
                <div className="p-4">
                  <p className="font-semibold text-bone line-clamp-1">{pin.title}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-bone-dim">
                    <MapPin size={10} />
                    {pin.city}, {pin.country}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-bone-faint">{TIMING_LABELS[pin.timing]}</span>
                    <span className="flex items-center gap-1 text-xs text-bone-dim">
                      <Heart size={10} className="fill-coral text-coral" />
                      {total.toLocaleString()}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Upcoming Events */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarDays size={18} className="text-coral" />
              <h2 className="text-lg font-bold text-bone">Upcoming events</h2>
            </div>
            <Link href="/events" className="text-sm text-coral hover:text-coral-soft transition">
              See all →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {upcoming.map((event) => {
              const host = event.host as { id: string; handle: string; name: string; avatar_url: string | null } | null;
              const d = new Date(event.date);
              return (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="group relative overflow-hidden rounded-2xl border border-ink-3 bg-ink-2 transition hover:border-ink-4"
                >
                  <div className="relative h-36 overflow-hidden">
                    {event.cover_url && (
                      <Image
                        src={event.cover_url}
                        alt={event.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="33vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                    <div className="absolute left-3 top-3 flex flex-col items-center rounded-xl bg-ink/90 px-3 py-1.5 text-center backdrop-blur-sm">
                      <span className="text-[9px] font-bold uppercase text-coral">
                        {d.toLocaleDateString("en-US", { month: "short" })}
                      </span>
                      <span className="text-lg font-bold leading-none text-bone">{d.getDate()}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-bone line-clamp-1">{event.title}</p>
                    <p className="text-xs text-bone-faint mt-0.5">{event.theme}</p>
                    {host && (
                      <div className="mt-3 flex items-center gap-2">
                        <Avatar src={host.avatar_url} name={host.name} size={22} />
                        <span className="text-xs text-bone-dim">@{host.handle}</span>
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured Photographers */}
        <section>
          <div className="mb-6 flex items-center gap-2">
            <Star size={18} className="text-coral" />
            <h2 className="text-lg font-bold text-bone">Featured photographers</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {photographers.map((p) => (
              <Link
                key={p.id}
                href={`/profile/${p.id}`}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-ink-3 bg-ink-2 p-5 text-center transition hover:border-ink-4"
              >
                <Avatar src={p.avatar_url} name={p.name} size={56} />
                <div>
                  <p className="font-semibold text-bone text-sm">{p.name}</p>
                  <p className="text-xs text-bone-faint">@{p.handle}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Flame, Star, CalendarDays, TrendingUp } from "lucide-react";
import { pins, photos, events, getUser, getPhoto, TIMING_LABELS } from "@/lib/data";
import Avatar from "@/components/Avatar";

export default function ExplorePage() {
  // Top photos globally (most likes)
  const topPhotos = [...photos].sort((a, b) => b.likes - a.likes).slice(0, 8);

  // Trending pins (most total likes from their photos)
  const pinLikes = pins.map((pin) => ({
    pin,
    total: photos
      .filter((p) => p.pinId === pin.id)
      .reduce((s, p) => s + p.likes, 0),
  }));
  const trending = [...pinLikes].sort((a, b) => b.total - a.total).slice(0, 4);

  // Upcoming events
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

      {/* Hero */}
      <div className="border-b border-ink-3 bg-grid px-5 py-14 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-coral">
          What's happening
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
              const author = getUser(photo.authorId);
              return (
                <Link
                  key={photo.id}
                  href={`/pin/${photo.pinId}`}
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
                        {photo.likes.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  {author && (
                    <div className="flex items-center gap-2 p-3">
                      <Avatar src={author.avatar} name={author.name} size={22} />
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
            {trending.map(({ pin, total }) => {
              const cover = getPhoto(pin.coverPhotoId);
              const author = getUser(pin.authorId);
              return (
                <Link
                  key={pin.id}
                  href={`/pin/${pin.id}`}
                  className="group relative overflow-hidden rounded-2xl border border-ink-3 bg-ink-2 transition hover:border-ink-4"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {cover && (
                      <Image
                        src={cover.url}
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
                      <span className="text-xs text-bone-faint">
                        {TIMING_LABELS[pin.timing]}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-bone-dim">
                        <Heart size={10} className="fill-coral text-coral" />
                        {total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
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
              const host = getUser(event.hostId);
              const d = new Date(event.date);
              return (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="group relative overflow-hidden rounded-2xl border border-ink-3 bg-ink-2 transition hover:border-ink-4"
                >
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={event.cover}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                    <div className="absolute left-3 top-3 flex flex-col items-center rounded-xl bg-ink/90 px-3 py-1.5 text-center backdrop-blur-sm">
                      <span className="text-[9px] font-bold uppercase text-coral">
                        {d.toLocaleDateString("en-US", { month: "short" })}
                      </span>
                      <span className="text-lg font-bold leading-none text-bone">
                        {d.getDate()}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-bone line-clamp-1">{event.title}</p>
                    <p className="text-xs text-bone-faint mt-0.5">{event.theme}</p>
                    <div className="mt-3 flex items-center gap-2">
                      {host && <Avatar src={host.avatar} name={host.name} size={22} />}
                      <span className="text-xs text-bone-dim">@{host?.handle}</span>
                    </div>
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
            {["u1", "u2", "u3", "u5"].map((uid) => {
              const u = getUser(uid);
              if (!u || u.role !== "photographer") return null;
              const cover = photos.find((p) => p.authorId === u.id);
              return (
                <Link
                  key={u.id}
                  href={`/profile/${u.id}`}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-ink-3 bg-ink-2 p-5 text-center transition hover:border-ink-4"
                >
                  <Avatar src={u.avatar} name={u.name} size={56} />
                  <div>
                    <p className="font-semibold text-bone text-sm">{u.name}</p>
                    <p className="text-xs text-bone-faint">@{u.handle}</p>
                  </div>
                  <div className="flex gap-3 text-xs text-bone-dim">
                    <span>{u.stats.pins} pins</span>
                    <span>{(u.stats.followers / 1000).toFixed(1)}k</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

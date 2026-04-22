import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, MapPin, Heart, Route as RouteIcon } from "lucide-react";
import { getRoute } from "@/lib/db/routes";
import Avatar from "@/components/Avatar";
import SaveLikeButtons from "@/components/SaveLikeButtons";

export const revalidate = 60;

const TIMING_LABELS: Record<string, string> = {
  sunrise: "Sunrise", golden: "Golden hour", midday: "Midday",
  sunset: "Sunset", blue: "Blue hour", night: "Night", any: "Any time",
};

export default async function RouteDetailPage(props: PageProps<"/routes/[id]">) {
  const { id } = await props.params;
  const route = await getRoute(id).catch(() => null);
  if (!route) notFound();

  const stops = [...route.route_pins]
    .sort((a, b) => a.position - b.position);

  return (
    <div className="min-h-screen bg-ink">
      {/* Hero */}
      <div className="relative h-[45vh] min-h-[300px] overflow-hidden">
        {route.cover_url && (
          <Image src={route.cover_url} alt={route.title} fill priority className="object-cover" sizes="100vw" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <Link
          href="/routes"
          className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-2 text-sm text-bone backdrop-blur-sm hover:bg-ink/90"
        >
          <ArrowLeft size={16} /> All routes
        </Link>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="mx-auto max-w-4xl">
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="chip"><Clock size={11} />{TIMING_LABELS[route.timing]}</span>
              <span className="chip"><RouteIcon size={11} />{route.duration}</span>
              <span className="chip capitalize">{route.difficulty}</span>
            </div>
            <h1 className="font-display text-4xl text-bone md:text-6xl">{route.title}</h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-bone-dim">
              <MapPin size={13} />{route.city}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-5 py-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_280px]">
          {/* Stops */}
          <div>
            <p className="mb-6 text-lg leading-relaxed text-bone-dim">{route.description}</p>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-bone-faint">
              Stops on this route
            </h2>
            <div className="relative flex flex-col gap-0">
              <div className="absolute left-4 top-6 bottom-6 w-px bg-ink-4" />
              {stops.map((stop, i) => {
                const pin = stop.pin;
                if (!pin) return null;
                return (
                  <Link key={pin.id} href={`/pin/${pin.id}`}
                    className="group relative flex gap-4 rounded-2xl p-4 pl-12 transition hover:bg-ink-2"
                  >
                    <div className="absolute left-2.5 top-6 flex h-3 w-3 items-center justify-center rounded-full bg-coral ring-4 ring-ink" />
                    {pin.cover_url && (
                      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
                        <Image src={pin.cover_url} alt={pin.title} fill className="object-cover" sizes="112px" />
                      </div>
                    )}
                    <div>
                      <p className="text-xs text-bone-faint mb-1">Stop {i + 1}</p>
                      <p className="font-semibold text-bone group-hover:text-coral-soft transition-colors">
                        {pin.title}
                      </p>
                      <p className="text-xs text-bone-dim mt-1">{TIMING_LABELS[pin.timing]}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {route.author && (
              <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-bone-faint">
                  Created by
                </p>
                <Link href={`/profile/${route.author.id}`} className="flex items-center gap-3 hover:opacity-80">
                  <Avatar src={route.author.avatar_url} name={route.author.name} size={40} />
                  <div>
                    <p className="font-semibold text-bone">{route.author.name}</p>
                    <p className="text-xs text-bone-dim">@{route.author.handle}</p>
                  </div>
                </Link>
              </div>
            )}
            <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5 flex flex-col gap-4">
              <div className="flex justify-between text-sm">
                <span className="text-bone-dim">Stops</span>
                <span className="font-semibold text-bone">{stops.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-bone-dim">Duration</span>
                <span className="font-semibold text-bone">{route.duration}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-bone-dim">Best time</span>
                <span className="font-semibold text-bone">{TIMING_LABELS[route.timing]}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-bone-dim">Likes</span>
                <span className="flex items-center gap-1 font-semibold text-bone">
                  <Heart size={12} className="fill-coral text-coral" />
                  {route.likes_count}
                </span>
              </div>
            </div>
            <SaveLikeButtons initialLikes={route.likes_count} routeId={route.id} />
          </div>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Heart, Route as RouteIcon, ChevronRight } from "lucide-react";
import { getAllRoutes } from "@/lib/db/routes";
import Avatar from "@/components/Avatar";

export const revalidate = 60;

const TIMING_LABELS: Record<string, string> = {
  sunrise: "Sunrise", golden: "Golden hour", midday: "Midday",
  sunset: "Sunset", blue: "Blue hour", night: "Night", any: "Any time",
};

const DIFFICULTY_COLORS = {
  easy: "text-emerald-400 bg-emerald-400/10",
  moderate: "text-amber-400 bg-amber-400/10",
  hard: "text-red-400 bg-red-400/10",
};

export default async function RoutesPage() {
  const routes = await getAllRoutes().catch(() => []);

  return (
    <div className="min-h-screen bg-ink">
      <div className="border-b border-ink-3 bg-grid px-5 py-14 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-coral">
          Community walks
        </p>
        <h1 className="font-display text-5xl leading-tight text-bone md:text-7xl">
          Photography <span className="italic">Routes</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-bone-dim">
          Curated walking paths from the community — each one a story, a city, a light.
        </p>
      </div>

      <div className="mx-auto max-w-5xl px-5 py-12">
        <div className="flex flex-col gap-6">
          {routes.map((route) => {
            const author = route.author as { id: string; handle: string; name: string; avatar_url: string | null } | null;
            const difficulty = route.difficulty as keyof typeof DIFFICULTY_COLORS;
            return (
              <Link
                key={route.id}
                href={`/routes/${route.id}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-ink-3 bg-ink-2 transition hover:border-ink-4 sm:flex-row"
              >
                <div className="relative h-48 shrink-0 overflow-hidden sm:h-auto sm:w-72">
                  {route.cover_url && (
                    <Image
                      src={route.cover_url}
                      alt={route.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="288px"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink-2/60 hidden sm:block" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink-2/80 sm:hidden" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-3 flex flex-wrap gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${DIFFICULTY_COLORS[difficulty] ?? ""}`}>
                        {route.difficulty}
                      </span>
                      <span className="chip">
                        <Clock size={11} />
                        {TIMING_LABELS[route.timing]}
                      </span>
                      <span className="chip">
                        <RouteIcon size={11} />
                        {route.duration}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-bone group-hover:text-coral-soft transition-colors">
                      {route.title}
                    </h2>
                    <p className="mt-2 flex items-center gap-1 text-xs text-bone-faint">
                      <MapPin size={11} />
                      {route.city}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-bone-dim line-clamp-2">
                      {route.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {author && (
                        <>
                          <Avatar src={author.avatar_url} name={author.name} size={28} />
                          <span className="text-xs text-bone-dim">by @{author.handle}</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-xs text-bone-dim">
                        <Heart size={12} className="fill-coral text-coral" />
                        {route.likes_count}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-coral">
                        View route <ChevronRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-ink-4 bg-ink-2 p-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-coral/10">
            <RouteIcon size={24} className="text-coral" />
          </div>
          <h3 className="text-lg font-bold text-bone">Create a route</h3>
          <p className="max-w-xs text-sm text-bone-dim">
            Share your favourite photo walk with the community.
          </p>
          <button className="mt-2 rounded-full bg-coral px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-coral-soft">
            Create route
          </button>
        </div>
      </div>
    </div>
  );
}

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Heart, Users, Pin, ExternalLink, ShoppingBag, Camera } from "lucide-react";
import { getProfile } from "@/lib/db/profiles";
import { getPinsByAuthor } from "@/lib/db/pins";
import { getPhotosByAuthor } from "@/lib/db/photos";
import Avatar from "@/components/Avatar";
import type { Json } from "@/lib/supabase/types";

export const revalidate = 60;

const TIMING_LABELS: Record<string, string> = {
  sunrise: "Sunrise", golden: "Golden hour", midday: "Midday",
  sunset: "Sunset", blue: "Blue hour", night: "Night", any: "Any time",
};

function parseLinks(links: Json): { label: string; href: string }[] {
  if (!Array.isArray(links)) return [];
  return links.filter((l): l is { label: string; href: string } =>
    typeof l === "object" && l !== null && "label" in l && "href" in l
  );
}

export default async function ProfilePage(props: PageProps<"/profile/[id]">) {
  const { id } = await props.params;

  const [profile, userPins, userPhotos] = await Promise.all([
    getProfile(id).catch(() => null),
    getPinsByAuthor(id).catch(() => []),
    getPhotosByAuthor(id).catch(() => []),
  ]);

  if (!profile) notFound();

  const forSalePhotos = userPhotos.filter((p) => p.for_sale);
  const totalLikes = userPhotos.reduce((s, p) => s + p.likes_count, 0);
  const links = parseLinks(profile.links);

  return (
    <div className="min-h-screen bg-ink">
      {/* Hero band */}
      <div className="relative h-48 w-full overflow-hidden bg-ink-3">
        <div className="absolute inset-0 flex">
          {userPhotos.slice(0, 4).map((photo) => (
            <div key={photo.id} className="relative flex-1 overflow-hidden">
              <Image
                src={photo.url}
                alt=""
                fill
                className="object-cover opacity-30"
                sizes="25vw"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="mx-auto max-w-5xl px-5">
        {/* Profile row */}
        <div className="relative -mt-14 mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-end gap-4">
            <Avatar
              src={profile.avatar_url}
              name={profile.name}
              size={88}
              className="ring-4 ring-ink"
            />
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-bone">{profile.name}</h1>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    profile.role === "photographer"
                      ? "bg-coral/20 text-coral"
                      : "bg-ink-4 text-bone-dim"
                  }`}
                >
                  {profile.role === "photographer" ? "Photographer" : "Photography Lover"}
                </span>
              </div>
              <p className="text-sm text-bone-dim">@{profile.handle}</p>
              {profile.location && (
                <div className="mt-1 flex items-center gap-1 text-xs text-bone-faint">
                  <MapPin size={11} />
                  {profile.location}
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-xl font-bold text-bone">{userPins.length}</p>
              <p className="text-xs text-bone-faint flex items-center gap-1">
                <Pin size={10} />Pins
              </p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-bone">{totalLikes.toLocaleString()}</p>
              <p className="text-xs text-bone-faint flex items-center gap-1">
                <Heart size={10} />Likes
              </p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-bone">{userPhotos.length}</p>
              <p className="text-xs text-bone-faint flex items-center gap-1">
                <Users size={10} />Photos
              </p>
            </div>
          </div>
        </div>

        {/* Bio + Links */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          {profile.bio && (
            <p className="max-w-xl text-base leading-relaxed text-bone-dim">{profile.bio}</p>
          )}
          <div className="flex flex-wrap gap-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="chip hover:chip-active flex items-center gap-1"
              >
                <ExternalLink size={11} />
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Pinned Spots */}
        {userPins.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-bone-faint">
              <MapPin size={14} className="text-coral" />
              Pinned Spots
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {userPins.map((pin) => (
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
                        sizes="33vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-bone">{pin.title}</p>
                    <p className="text-xs text-bone-dim mt-1">
                      {pin.city}, {pin.country} · {TIMING_LABELS[pin.timing]}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Photo Gallery */}
        {userPhotos.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-bone-faint">
              <Camera size={14} className="text-coral" />
              Gallery
            </h2>
            <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
              {userPhotos.map((photo) => {
                const pin = photo.pin as { id: string; title: string; city: string } | null;
                return (
                  <div
                    key={photo.id}
                    className="group mb-4 break-inside-avoid overflow-hidden rounded-xl border border-ink-3"
                  >
                    <div className="relative overflow-hidden">
                      <Image
                        src={photo.url}
                        alt={photo.caption}
                        width={400}
                        height={300}
                        className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/40" />
                    </div>
                    <div className="bg-ink-2 px-3 py-2">
                      <p className="text-xs text-bone line-clamp-1">{photo.caption}</p>
                      {pin && (
                        <p className="text-[10px] text-bone-faint mt-0.5">{pin.city}</p>
                      )}
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-bone-faint">
                        <Heart size={9} className="fill-coral text-coral" />
                        {photo.likes_count.toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Shop — photographers only */}
        {profile.role === "photographer" && forSalePhotos.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-bone-faint">
              <ShoppingBag size={14} className="text-coral" />
              Shop
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {forSalePhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="group relative overflow-hidden rounded-2xl border border-ink-3 bg-ink-2"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={photo.url}
                      alt={photo.caption}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="25vw"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-sm text-bone line-clamp-1">{photo.caption}</p>
                    <p className="mt-0.5 text-xs text-bone-faint capitalize">
                      {photo.license} license
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-base font-bold text-coral">
                        ${photo.price}
                      </span>
                      <button className="rounded-full bg-coral px-3 py-1 text-xs font-semibold text-white transition hover:bg-coral-soft">
                        Buy
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

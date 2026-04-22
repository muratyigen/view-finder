import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, MessageCircle, ArrowLeft, Tag, ShoppingBag, Upload } from "lucide-react";
import { getPin } from "@/lib/db/pins";
import { getPhotosByPin } from "@/lib/db/photos";
import Avatar from "@/components/Avatar";
import LikeButton from "@/components/LikeButton";
import CommentSection from "@/components/CommentSection";
import type { DbComment } from "@/components/CommentSection";

export const revalidate = 60;

const TIMING_LABELS: Record<string, string> = {
  sunrise: "Sunrise", golden: "Golden hour", midday: "Midday",
  sunset: "Sunset", blue: "Blue hour", night: "Night", any: "Any time",
};

const RATIO_CLASSES: Record<string, string> = {
  "1:1": "aspect-square",
  "4:3": "aspect-[4/3]",
  "16:9": "aspect-video",
  "9:16": "aspect-[9/16]",
  pano: "aspect-[3/1]",
};

export default async function PinDetailPage(props: PageProps<"/pin/[id]">) {
  const { id } = await props.params;

  const [pin, photos] = await Promise.all([
    getPin(id).catch(() => null),
    getPhotosByPin(id).catch(() => []),
  ]);

  if (!pin) notFound();

  const coverUrl = pin.cover_url ?? photos[0]?.url ?? null;
  const totalLikes = photos.reduce((s, p) => s + p.likes_count, 0);

  return (
    <div className="min-h-screen bg-ink">
      {/* Hero */}
      <div className="relative h-[55vh] min-h-[360px] w-full overflow-hidden">
        {coverUrl && (
          <Image src={coverUrl} alt={pin.title} fill priority className="object-cover" sizes="100vw" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

        <Link
          href="/"
          className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-2 text-sm text-bone backdrop-blur-sm transition hover:bg-ink/90"
        >
          <ArrowLeft size={16} />
          Back to map
        </Link>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="mx-auto max-w-5xl">
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="chip"><Clock size={11} />{TIMING_LABELS[pin.timing]}</span>
              {pin.tags.map((t) => (
                <span key={t} className="chip capitalize"><Tag size={11} />{t}</span>
              ))}
            </div>
            <h1 className="font-display text-4xl leading-tight text-bone md:text-6xl">{pin.title}</h1>
            <div className="mt-2 flex items-center gap-2 text-sm text-bone-dim">
              <MapPin size={14} /><span>{pin.city}, {pin.country}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-5xl px-5 py-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_300px]">
          {/* Gallery */}
          <div className="flex flex-col gap-8">
            <p className="text-lg leading-relaxed text-bone-dim">{pin.description}</p>

            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-bone-faint">
                Community Photos ({photos.length})
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {photos.map((photo) => {
                  const comments = photo.comments as DbComment[];
                  return (
                    <div key={photo.id} className="group relative overflow-hidden rounded-2xl bg-ink-2 border border-ink-3">
                      <div className={`relative ${RATIO_CLASSES[photo.ratio] ?? "aspect-[4/3]"} overflow-hidden`}>
                        <Image
                          src={photo.url}
                          alt={photo.caption}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>

                      <div className="flex items-start justify-between gap-3 p-4">
                        <div className="flex items-center gap-2 min-w-0">
                          {photo.author && (
                            <Link href={`/profile/${photo.author.id}`} className="shrink-0">
                              <Avatar src={photo.author.avatar_url} name={photo.author.name} size={28} />
                            </Link>
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-bone truncate">{photo.caption}</p>
                            <p className="text-xs text-bone-faint">@{photo.author?.handle}</p>
                          </div>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                          <LikeButton initialCount={photo.likes_count} size="sm" photoId={photo.id} />
                          {photo.for_sale && photo.price != null && (
                            <Link
                              href="/shop"
                              className="flex items-center gap-1 rounded-full bg-coral px-2.5 py-1 text-xs text-white hover:bg-coral-soft transition"
                            >
                              <ShoppingBag size={11} />${photo.price}
                            </Link>
                          )}
                        </div>
                      </div>

                      <div className="border-t border-ink-3 px-4 pb-4 pt-3">
                        <div className="flex items-center gap-1 mb-3 text-xs text-bone-faint">
                          <MessageCircle size={11} />
                          {comments.length} comment{comments.length !== 1 ? "s" : ""}
                        </div>
                        <CommentSection photoId={photo.id} comments={comments} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            {pin.author && (
              <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-bone-faint">Pinned by</p>
                <Link href={`/profile/${pin.author.id}`} className="flex items-center gap-3 transition hover:opacity-80">
                  <Avatar src={pin.author.avatar_url} name={pin.author.name} size={44} />
                  <div>
                    <p className="font-semibold text-bone">{pin.author.name}</p>
                    <p className="text-xs text-bone-dim">@{pin.author.handle}</p>
                  </div>
                </Link>
              </div>
            )}

            <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-bone-faint">Spot info</p>
              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-bone-dim">Best timing</dt>
                  <dd className="font-medium text-bone">{TIMING_LABELS[pin.timing]}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-bone-dim">Photos</dt>
                  <dd className="font-medium text-bone">{photos.length}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-bone-dim">Total likes</dt>
                  <dd className="font-medium text-bone">{totalLikes.toLocaleString()}</dd>
                </div>
              </dl>
            </div>

            <Link
              href="/signup"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-coral py-3.5 text-sm font-semibold text-white transition hover:bg-coral-soft"
            >
              <Upload size={16} />Upload your photo here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

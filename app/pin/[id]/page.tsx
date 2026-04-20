import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Heart,
  MessageCircle,
  ArrowLeft,
  Tag,
  ShoppingBag,
} from "lucide-react";
import { getPin, photosByPin, getUser, getPhoto, TIMING_LABELS } from "@/lib/data";
import Avatar from "@/components/Avatar";
const RATIO_CLASSES: Record<string, string> = {
  "1:1": "aspect-square",
  "4:3": "aspect-[4/3]",
  "16:9": "aspect-video",
  "9:16": "aspect-[9/16]",
  pano: "aspect-[3/1]",
};

export default async function PinDetailPage(props: PageProps<"/pin/[id]">) {
  const { id } = await props.params;
  const pin = getPin(id);
  if (!pin) notFound();

  const galleryPhotos = photosByPin(id);
  const author = getUser(pin.authorId);
  const coverPhoto = getPhoto(pin.coverPhotoId);

  return (
    <div className="min-h-screen bg-ink">
      {/* Hero */}
      <div className="relative h-[55vh] min-h-[360px] w-full overflow-hidden">
        {coverPhoto && (
          <Image
            src={coverPhoto.url}
            alt={pin.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

        {/* Back */}
        <Link
          href="/"
          className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-2 text-sm text-bone backdrop-blur-sm transition hover:bg-ink/90"
        >
          <ArrowLeft size={16} />
          Back to map
        </Link>

        {/* Hero text */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="mx-auto max-w-5xl">
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="chip">
                <Clock size={11} />
                {TIMING_LABELS[pin.timing]}
              </span>
              {pin.tags.map((t) => (
                <span key={t} className="chip capitalize">
                  <Tag size={11} />
                  {t}
                </span>
              ))}
            </div>
            <h1 className="font-display text-4xl leading-tight text-bone md:text-6xl">
              {pin.title}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-sm text-bone-dim">
              <MapPin size={14} />
              <span>
                {pin.city}, {pin.country}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-5xl px-5 py-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_300px]">
          {/* Left: description + gallery */}
          <div className="flex flex-col gap-8">
            <p className="text-lg leading-relaxed text-bone-dim">
              {pin.description}
            </p>

            {/* Gallery */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-bone-faint">
                Community Photos
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {galleryPhotos.map((photo) => {
                  const photoAuthor = getUser(photo.authorId);
                  return (
                    <div
                      key={photo.id}
                      className="group relative overflow-hidden rounded-2xl bg-ink-2 border border-ink-3"
                    >
                      <div
                        className={`relative ${RATIO_CLASSES[photo.ratio] ?? "aspect-[4/3]"} overflow-hidden`}
                      >
                        <Image
                          src={photo.url}
                          alt={photo.caption}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>

                      {/* Photo footer */}
                      <div className="flex items-start justify-between gap-3 p-4">
                        <div className="flex items-center gap-2">
                          {photoAuthor && (
                            <Link href={`/profile/${photoAuthor.id}`}>
                              <Avatar
                                src={photoAuthor.avatar}
                                name={photoAuthor.name}
                                size={28}
                              />
                            </Link>
                          )}
                          <div>
                            <p className="text-sm font-medium text-bone">
                              {photo.caption}
                            </p>
                            <p className="text-xs text-bone-faint">
                              @{photoAuthor?.handle}
                            </p>
                          </div>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                          <button className="flex items-center gap-1 rounded-full bg-ink-3 px-2.5 py-1 text-xs text-bone-dim transition hover:text-coral">
                            <Heart size={11} />
                            {photo.likes.toLocaleString()}
                          </button>
                          {photo.forSale && (
                            <Link
                              href="/shop"
                              className="flex items-center gap-1 rounded-full bg-coral px-2.5 py-1 text-xs text-white"
                            >
                              <ShoppingBag size={11} />
                              ${photo.forSale.price}
                            </Link>
                          )}
                        </div>
                      </div>

                      {/* Comments preview */}
                      {photo.comments.length > 0 && (
                        <div className="border-t border-ink-3 px-4 pb-4 pt-3">
                          <div className="flex items-center gap-1 mb-2 text-xs text-bone-faint">
                            <MessageCircle size={11} />
                            {photo.comments.length} comment
                            {photo.comments.length > 1 ? "s" : ""}
                          </div>
                          <div className="flex flex-col gap-2">
                            {photo.comments.slice(0, 1).map((c) => {
                              const cAuthor = getUser(c.authorId);
                              return (
                                <div key={c.id} className="flex gap-2">
                                  {cAuthor && (
                                    <Avatar
                                      src={cAuthor.avatar}
                                      name={cAuthor.name}
                                      size={22}
                                      className="shrink-0 mt-0.5"
                                    />
                                  )}
                                  <div>
                                    <span className="text-xs font-semibold text-bone">
                                      @{cAuthor?.handle}{" "}
                                    </span>
                                    <span className="text-xs text-bone-dim">
                                      {c.body}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: sidebar */}
          <div className="flex flex-col gap-6">
            {/* Author */}
            {author && (
              <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-bone-faint">
                  Pinned by
                </p>
                <Link
                  href={`/profile/${author.id}`}
                  className="flex items-center gap-3 transition hover:opacity-80"
                >
                  <Avatar src={author.avatar} name={author.name} size={44} />
                  <div>
                    <p className="font-semibold text-bone">{author.name}</p>
                    <p className="text-xs text-bone-dim">@{author.handle}</p>
                  </div>
                </Link>
                <p className="mt-3 text-sm leading-relaxed text-bone-dim">
                  {author.bio}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-ink-3 p-2">
                    <p className="text-sm font-bold text-bone">
                      {author.stats.pins}
                    </p>
                    <p className="text-[10px] text-bone-faint">pins</p>
                  </div>
                  <div className="rounded-xl bg-ink-3 p-2">
                    <p className="text-sm font-bold text-bone">
                      {author.stats.likes.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-bone-faint">likes</p>
                  </div>
                  <div className="rounded-xl bg-ink-3 p-2">
                    <p className="text-sm font-bold text-bone">
                      {author.stats.followers.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-bone-faint">followers</p>
                  </div>
                </div>
              </div>
            )}

            {/* Quick facts */}
            <div className="rounded-2xl border border-ink-3 bg-ink-2 p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-bone-faint">
                Spot info
              </p>
              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-bone-dim">Best timing</dt>
                  <dd className="font-medium text-bone">
                    {TIMING_LABELS[pin.timing]}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-bone-dim">Photos</dt>
                  <dd className="font-medium text-bone">
                    {galleryPhotos.length}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-bone-dim">Total likes</dt>
                  <dd className="font-medium text-bone">
                    {galleryPhotos
                      .reduce((s, p) => s + p.likes, 0)
                      .toLocaleString()}
                  </dd>
                </div>
              </dl>
            </div>

            {/* CTA — add photo */}
            <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-coral py-3.5 text-sm font-semibold text-white transition hover:bg-coral-soft">
              Upload your photo here
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

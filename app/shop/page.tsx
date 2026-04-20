import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart, ExternalLink } from "lucide-react";
import { photosForSale, getUser, getPin } from "@/lib/data";
import Avatar from "@/components/Avatar";

export default function ShopPage() {
  const forSale = photosForSale();

  return (
    <div className="min-h-screen bg-ink">
      {/* Header */}
      <div className="border-b border-ink-3 bg-grid px-5 py-14 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-coral">
          Support the community
        </p>
        <h1 className="font-display text-5xl leading-tight text-bone md:text-7xl">
          Photo <span className="italic">Marketplace</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-bone-dim">
          License stunning photography directly from the community — every purchase supports the photographer.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-12">
        {/* Filters */}
        <div className="mb-8 flex items-center gap-3 overflow-x-auto">
          {["All", "Personal license", "Commercial license"].map((f) => (
            <button key={f} className={`chip shrink-0 ${f === "All" ? "chip-active" : ""}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Masonry-ish grid */}
        <div className="columns-2 gap-5 sm:columns-3 lg:columns-4">
          {forSale.map((photo) => {
            const author = getUser(photo.authorId);
            const pin = getPin(photo.pinId);
            return (
              <div
                key={photo.id}
                className="group mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-ink-3 bg-ink-2 transition hover:border-ink-4"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src={photo.url}
                    alt={photo.caption}
                    width={500}
                    height={400}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {/* Quick like overlay */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-ink/70 px-2 py-1 text-xs text-bone backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart size={10} className="fill-coral text-coral" />
                    {photo.likes.toLocaleString()}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <p className="text-sm font-medium text-bone line-clamp-1">
                    {photo.caption}
                  </p>
                  {pin && (
                    <p className="mt-0.5 text-xs text-bone-faint">{pin.city}, {pin.country}</p>
                  )}

                  {/* Author */}
                  {author && (
                    <Link
                      href={`/profile/${author.id}`}
                      className="mt-3 flex items-center gap-2 transition hover:opacity-80"
                    >
                      <Avatar src={author.avatar} name={author.name} size={22} />
                      <span className="text-xs text-bone-dim">@{author.handle}</span>
                    </Link>
                  )}

                  {/* License */}
                  <div className="mt-2 text-xs text-bone-faint capitalize">
                    {photo.forSale?.license} license
                  </div>

                  {/* Price + Buy */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-coral">
                      ${photo.forSale?.price}
                    </span>
                    <button className="flex items-center gap-1.5 rounded-full bg-coral px-4 py-2 text-xs font-semibold text-white transition hover:bg-coral-soft">
                      <ShoppingBag size={12} />
                      License
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sell CTA */}
        <div className="mt-12 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-ink-4 bg-ink-2 p-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-coral/10">
            <ExternalLink size={24} className="text-coral" />
          </div>
          <h3 className="text-lg font-bold text-bone">Sell your photos</h3>
          <p className="max-w-xs text-sm text-bone-dim">
            Photographers can list high-res prints and digital licenses directly on View Finder.
          </p>
          <Link
            href="/signup"
            className="mt-2 rounded-full bg-coral px-6 py-2.5 text-sm font-semibold text-white hover:bg-coral-soft transition"
          >
            Sign up as a photographer
          </Link>
        </div>
      </div>
    </div>
  );
}

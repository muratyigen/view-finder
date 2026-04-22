"use client";

import dynamic from "next/dynamic";
import type { Pin, Photo } from "@/lib/types";

// ssr:false so Leaflet (which touches `window`) only runs in the browser
const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-ink-2">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-coral border-t-transparent" />
    </div>
  ),
});

export default function MapLoader({
  pins,
  photos,
  activePin,
  onPinClick,
}: {
  pins: Pin[];
  photos: Photo[];
  activePin?: string | null;
  onPinClick: (pinId: string) => void;
}) {
  return (
    <MapView
      pins={pins}
      photos={photos}
      activePin={activePin}
      onPinClick={onPinClick}
    />
  );
}

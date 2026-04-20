"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { Pin, Photo } from "@/lib/types";

const MapView = dynamic(() => import("./MapView"), { ssr: false });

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
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Leaflet needs to be loaded before MapView mounts
    if (typeof window !== "undefined" && !window.L) {
      const script = document.createElement("script");
      script.src =
        "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.integrity =
        "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV/XN2GNnk=";
      script.crossOrigin = "";
      script.onload = () => setReady(true);
      document.head.appendChild(script);
    } else {
      setReady(true);
    }
  }, []);

  if (!ready)
    return (
      <div className="flex h-full items-center justify-center bg-ink-2">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-coral border-t-transparent" />
      </div>
    );

  return (
    <MapView
      pins={pins}
      photos={photos}
      activePin={activePin}
      onPinClick={onPinClick}
    />
  );
}

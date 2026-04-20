"use client";

import { useEffect, useRef } from "react";
import type { Pin } from "@/lib/types";
import type { Photo } from "@/lib/types";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    L: any;
  }
}

export default function MapView({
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
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersRef = useRef<Record<string, any>>({});

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const L = window.L;
    if (!L) return;

    const map = L.map(containerRef.current, {
      center: [35, 20],
      zoom: 3,
      zoomControl: false,
      attributionControl: true,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Dark tile layer — CartoDB Dark Matter
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }
    ).addTo(map);

    const photoMap = new Map(photos.map((p) => [p.pinId, p]));

    pins.forEach((pin) => {
      const photo = photoMap.get(pin.id);

      const el = document.createElement("div");
      el.className = "vf-pin";
      el.style.cssText = "width:48px;height:56px;cursor:pointer;";

      const imgHtml = photo
        ? `<img src="${photo.url}&w=60&h=60&fit=crop" style="width:40px;height:40px;object-fit:cover;border-radius:50%;border:2.5px solid #ff385c;"/>`
        : `<div style="width:40px;height:40px;border-radius:50%;background:#1c1c20;border:2.5px solid #ff385c;display:flex;align-items:center;justify-content:center;"><svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='#ff385c' stroke-width='2'><circle cx='8' cy='8' r='6'/></svg></div>`;

      el.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;gap:2px;">
          <div class="vf-pin-dot" style="border-radius:50%;padding:2px;background:#0a0a0b;">${imgHtml}</div>
          <div style="width:2px;height:10px;background:#ff385c;border-radius:2px;"></div>
        </div>`;

      const marker = L.marker([pin.lat, pin.lng], {
        icon: L.divIcon({
          html: el,
          iconSize: [48, 56],
          iconAnchor: [24, 56],
          className: "vf-pin",
        }),
      });

      marker.on("click", () => onPinClick(pin.id));
      marker.addTo(map);
      markersRef.current[pin.id] = marker;
    });

    mapRef.current = map;
  }, []); // eslint-disable-line

  // Fly to active pin
  useEffect(() => {
    if (!mapRef.current || !activePin) return;
    const pin = pins.find((p) => p.id === activePin);
    if (pin) mapRef.current.flyTo([pin.lat, pin.lng], 13, { duration: 1 });
  }, [activePin, pins]);

  return <div ref={containerRef} className="h-full w-full" />;
}

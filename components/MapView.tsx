"use client";

import { useEffect, useRef } from "react";
import type { Pin, Photo } from "@/lib/types";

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

    // Dynamically import leaflet so it only runs client-side
    import("leaflet").then((L) => {
      if (!containerRef.current || mapRef.current) return;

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

      const photoMap = new globalThis.Map<string, Photo>(
        photos.map((p) => [p.pinId, p])
      );

      pins.forEach((pin) => {
        const photo = photoMap.get(pin.id);

        const imgHtml = photo
          ? `<img src="${photo.url}&w=60&h=60&fit=crop" style="width:40px;height:40px;object-fit:cover;border-radius:50%;border:2.5px solid #ff385c;display:block;"/>`
          : `<div style="width:40px;height:40px;border-radius:50%;background:#1c1c20;border:2.5px solid #ff385c;display:flex;align-items:center;justify-content:center;"><svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='#ff385c' stroke-width='2'><circle cx='8' cy='8' r='6'/></svg></div>`;

        const html = `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;">
          <div style="border-radius:50%;padding:2px;background:#0a0a0b;box-shadow:0 0 0 0 rgba(255,56,92,0.6);animation:pulse-coral 2.2s ease-out infinite;">${imgHtml}</div>
          <div style="width:2px;height:10px;background:#ff385c;border-radius:2px;"></div>
        </div>`;

        const marker = L.marker([pin.lat, pin.lng], {
          icon: L.divIcon({
            html,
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
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Fly to active pin
  useEffect(() => {
    if (!mapRef.current || !activePin) return;
    const pin = pins.find((p) => p.id === activePin);
    if (pin) mapRef.current.flyTo([pin.lat, pin.lng], 13, { duration: 1 });
  }, [activePin, pins]);

  return <div ref={containerRef} className="h-full w-full" />;
}

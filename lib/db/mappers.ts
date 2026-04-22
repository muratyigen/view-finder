import type { User, Pin, Photo, Route, Event } from "@/lib/types";
import type { Json } from "@/lib/supabase/types";

type PinLike = {
  id: string; title: string; city: string; country: string;
  lat: number; lng: number; description: string; timing: string;
  tags: string[]; author_id: string; cover_url: string | null;
};

type PhotoLike = {
  id: string; pin_id: string; author_id: string; url: string;
  caption: string; ratio: string; likes_count: number;
  for_sale: boolean; price: number | null; license: string | null;
};

type RouteLike = {
  id: string; title: string; description: string; city: string;
  duration: string; difficulty: string; timing: string;
  author_id: string; cover_url: string | null; likes_count: number;
};

type EventLike = {
  id: string; title: string; description: string; theme: string | null;
  city: string; lat: number | null; lng: number | null; pin_id: string | null;
  date: string; max_attendees: number; host_id: string;
  cover_url: string | null; visibility: string;
};

function parseLinks(links: Json): { label: string; href: string }[] {
  if (!Array.isArray(links)) return [];
  return links.filter((l): l is { label: string; href: string } =>
    typeof l === "object" && l !== null && "label" in l && "href" in l
  );
}

export function mapProfile(
  row: { id: string; handle: string; name: string; role: string; avatar_url: string | null; bio: string | null; location: string | null; links: Json },
  stats?: { pins: number; likes: number; followers: number }
): User {
  return {
    id: row.id,
    handle: row.handle,
    name: row.name,
    role: row.role as User["role"],
    avatar: row.avatar_url ?? "",
    bio: row.bio ?? "",
    location: row.location ?? "",
    links: parseLinks(row.links),
    stats: stats ?? { pins: 0, likes: 0, followers: 0 },
  };
}

export function mapPin(row: PinLike): Pin {
  return {
    id: row.id,
    title: row.title,
    city: row.city,
    country: row.country,
    lat: row.lat,
    lng: row.lng,
    description: row.description,
    timing: row.timing as Pin["timing"],
    tags: row.tags,
    authorId: row.author_id,
    coverPhotoId: row.id,
  };
}

export function coverPhotoFromPin(row: PinLike): Photo | null {
  if (!row.cover_url) return null;
  return {
    id: row.id,
    pinId: row.id,
    authorId: row.author_id,
    url: row.cover_url,
    caption: "",
    ratio: "4:3",
    likes: 0,
    comments: [],
  };
}

export function mapPhoto(row: PhotoLike): Photo {
  return {
    id: row.id,
    pinId: row.pin_id,
    authorId: row.author_id,
    url: row.url,
    caption: row.caption,
    ratio: row.ratio as Photo["ratio"],
    likes: row.likes_count,
    comments: [],
    forSale:
      row.for_sale && row.price != null
        ? { price: row.price, license: row.license as "personal" | "commercial" }
        : undefined,
  };
}

export function mapRoute(row: RouteLike, pinIds: string[] = []): Route {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    city: row.city,
    duration: row.duration,
    difficulty: row.difficulty as Route["difficulty"],
    timing: row.timing as Route["timing"],
    authorId: row.author_id,
    pinIds,
    cover: row.cover_url ?? "",
    likes: row.likes_count,
  };
}

export function mapEvent(row: EventLike, attendeeIds: string[] = []): Event {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    theme: row.theme ?? "",
    city: row.city,
    lat: row.lat ?? 0,
    lng: row.lng ?? 0,
    pinId: row.pin_id ?? undefined,
    date: row.date,
    maxAttendees: row.max_attendees,
    attendeeIds,
    hostId: row.host_id,
    cover: row.cover_url ?? "",
    visibility: row.visibility as Event["visibility"],
  };
}

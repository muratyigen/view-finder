export type Role = "photographer" | "lover";

export type Timing =
  | "sunrise"
  | "golden"
  | "midday"
  | "sunset"
  | "blue"
  | "night"
  | "any";

export type User = {
  id: string;
  handle: string;
  name: string;
  role: Role;
  avatar: string;
  bio: string;
  location: string;
  links: { label: string; href: string }[];
  stats: { pins: number; likes: number; followers: number };
};

export type Photo = {
  id: string;
  pinId: string;
  authorId: string;
  url: string;
  caption: string;
  ratio: "1:1" | "4:3" | "16:9" | "9:16" | "pano";
  likes: number;
  comments: Comment[];
  forSale?: { price: number; license: "personal" | "commercial" };
};

export type Comment = {
  id: string;
  authorId: string;
  body: string;
  at: string;
  replies?: Comment[];
};

export type Pin = {
  id: string;
  title: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  description: string;
  timing: Timing;
  tags: string[];
  authorId: string;
  coverPhotoId: string;
};

export type Route = {
  id: string;
  title: string;
  description: string;
  city: string;
  duration: string;
  difficulty: "easy" | "moderate" | "hard";
  timing: Timing;
  authorId: string;
  pinIds: string[];
  cover: string;
  likes: number;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  theme: string;
  city: string;
  lat: number;
  lng: number;
  pinId?: string;
  date: string;
  maxAttendees: number;
  attendeeIds: string[];
  hostId: string;
  cover: string;
  visibility: "public" | "invite";
};

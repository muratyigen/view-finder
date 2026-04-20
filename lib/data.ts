import type { User, Pin, Photo, Route, Event, Comment } from "./types";

// Unsplash URLs — using their CDN directly. All royalty-free.
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const users: User[] = [
  {
    id: "u1",
    handle: "ayla.frames",
    name: "Ayla Demir",
    role: "photographer",
    avatar: u("1494790108377-be9c29b29330", 400),
    bio: "Street photographer based in Istanbul. Obsessed with fog and mirrors.",
    location: "Istanbul, TR",
    links: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Behance", href: "https://behance.net" },
      { label: "500px", href: "https://500px.com" },
    ],
    stats: { pins: 24, likes: 3890, followers: 1240 },
  },
  {
    id: "u2",
    handle: "kenji.otsu",
    name: "Kenji Otsu",
    role: "photographer",
    avatar: u("1500648767791-00dcc994a43e", 400),
    bio: "Architecture, lines, light. Tokyo → everywhere.",
    location: "Tokyo, JP",
    links: [
      { label: "Website", href: "https://example.com" },
      { label: "Instagram", href: "https://instagram.com" },
    ],
    stats: { pins: 41, likes: 9210, followers: 5680 },
  },
  {
    id: "u3",
    handle: "mara.wild",
    name: "Mara Lindqvist",
    role: "photographer",
    avatar: u("1438761681033-6461ffad8d80", 400),
    bio: "Landscape & long exposure. Northern Europe. Slow photography.",
    location: "Stockholm, SE",
    links: [
      { label: "500px", href: "https://500px.com" },
      { label: "Personal site", href: "https://example.com" },
    ],
    stats: { pins: 32, likes: 6430, followers: 3110 },
  },
  {
    id: "u4",
    handle: "june.roams",
    name: "June Park",
    role: "lover",
    avatar: u("1544005313-94ddf0286df2", 400),
    bio: "Weekend photo walker. Always looking for the next good view.",
    location: "Seoul, KR",
    links: [{ label: "Instagram", href: "https://instagram.com" }],
    stats: { pins: 7, likes: 340, followers: 82 },
  },
  {
    id: "u5",
    handle: "diego.noir",
    name: "Diego Alvaro",
    role: "photographer",
    avatar: u("1507003211169-0a1dd7228f2d", 400),
    bio: "Cinematic street. Mostly Lisbon, sometimes Porto.",
    location: "Lisbon, PT",
    links: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Behance", href: "https://behance.net" },
    ],
    stats: { pins: 18, likes: 2110, followers: 780 },
  },
];

const mkComments = (seed: string): Comment[] => [
  {
    id: `${seed}-c1`,
    authorId: "u4",
    body: "Insane light here. What time did you shoot?",
    at: "2 days ago",
    replies: [
      {
        id: `${seed}-c1r1`,
        authorId: "u1",
        body: "Right before sunrise — maybe 5:40am. Worth it.",
        at: "1 day ago",
      },
    ],
  },
  {
    id: `${seed}-c2`,
    authorId: "u5",
    body: "Adding to my list. Tripod needed?",
    at: "4 days ago",
  },
];

export const pins: Pin[] = [
  {
    id: "p1",
    title: "Galata Rooftop at Dusk",
    city: "Istanbul",
    country: "Türkiye",
    lat: 41.0256,
    lng: 28.974,
    description:
      "The best rooftop to catch the minarets lit up across the horn. Arrive 45 minutes before sunset — the haze lifts and you get clean silhouettes against a pink sky.",
    timing: "sunset",
    tags: ["cityscape", "architecture", "skyline"],
    authorId: "u1",
    coverPhotoId: "ph1",
  },
  {
    id: "p2",
    title: "Shibuya Scramble from Above",
    city: "Tokyo",
    country: "Japan",
    lat: 35.6595,
    lng: 139.7005,
    description:
      "Shoot from the Mag's Park rooftop on the 8th floor. Long exposure at night turns the crowd into trails of light. Bring an ND filter.",
    timing: "night",
    tags: ["street", "long-exposure", "urban"],
    authorId: "u2",
    coverPhotoId: "ph3",
  },
  {
    id: "p3",
    title: "Lofoten Fjord, Hamnøy Bridge",
    city: "Lofoten",
    country: "Norway",
    lat: 67.9327,
    lng: 13.1142,
    description:
      "The red fishing cabins with the jagged peaks behind — the classic Lofoten shot, but go at blue hour in winter. Fewer people, softer snow.",
    timing: "blue",
    tags: ["landscape", "winter", "nature"],
    authorId: "u3",
    coverPhotoId: "ph5",
  },
  {
    id: "p4",
    title: "Miradouro da Senhora do Monte",
    city: "Lisbon",
    country: "Portugal",
    lat: 38.7196,
    lng: -9.1321,
    description:
      "The highest viewpoint in Lisbon. Best at sunrise — you'll have it to yourself and the river catches a soft gold. Watch for pickpockets at dusk.",
    timing: "sunrise",
    tags: ["cityscape", "skyline", "golden"],
    authorId: "u5",
    coverPhotoId: "ph7",
  },
  {
    id: "p5",
    title: "Brooklyn Bridge from DUMBO",
    city: "New York",
    country: "USA",
    lat: 40.7033,
    lng: -73.9881,
    description:
      "Washington Street framed by brick. Get there before 6am to avoid the crowds. Works any time but golden hour is unreal.",
    timing: "golden",
    tags: ["architecture", "street", "urban"],
    authorId: "u2",
    coverPhotoId: "ph9",
  },
  {
    id: "p6",
    title: "Reine Overlook Trail",
    city: "Reine",
    country: "Norway",
    lat: 67.9308,
    lng: 13.0899,
    description:
      "30 minute hike up steep steps. The view at the top is the one on every Norway postcard — except better because you earned it.",
    timing: "golden",
    tags: ["landscape", "hike", "nature"],
    authorId: "u3",
    coverPhotoId: "ph10",
  },
  {
    id: "p7",
    title: "Süleymaniye Mosque Courtyard",
    city: "Istanbul",
    country: "Türkiye",
    lat: 41.0162,
    lng: 28.9639,
    description:
      "Mimar Sinan's masterpiece. The courtyard at golden hour is a study in symmetry and warm stone. Go after afternoon prayer.",
    timing: "golden",
    tags: ["architecture", "religion", "symmetry"],
    authorId: "u1",
    coverPhotoId: "ph11",
  },
  {
    id: "p8",
    title: "Meiji Shrine Torii Path",
    city: "Tokyo",
    country: "Japan",
    lat: 35.6764,
    lng: 139.6993,
    description:
      "Arrive at opening (6am). The forest swallows the city sound and the light comes through the cedars in beams. Monochrome heaven.",
    timing: "sunrise",
    tags: ["nature", "religion", "quiet"],
    authorId: "u2",
    coverPhotoId: "ph12",
  },
  {
    id: "p9",
    title: "Alfama Staircase Morning",
    city: "Lisbon",
    country: "Portugal",
    lat: 38.7128,
    lng: -9.13,
    description:
      "Narrow stairs, laundry lines, tiles. Weekdays early, before the tram crowds. Shoot wide then tight.",
    timing: "sunrise",
    tags: ["street", "architecture", "detail"],
    authorId: "u5",
    coverPhotoId: "ph13",
  },
  {
    id: "p10",
    title: "Central Park Bow Bridge",
    city: "New York",
    country: "USA",
    lat: 40.7764,
    lng: -73.972,
    description:
      "In fall, this is the single most photographed bridge in the city — for a reason. Sunrise is the only way to get it empty.",
    timing: "sunrise",
    tags: ["landscape", "autumn", "bridge"],
    authorId: "u2",
    coverPhotoId: "ph14",
  },
];

export const photos: Photo[] = [
  // Pin 1 — Galata
  {
    id: "ph1",
    pinId: "p1",
    authorId: "u1",
    url: u("1541432901042-2d8bd64b4a9b"),
    caption: "Evening haze, the way I remember the city",
    ratio: "16:9",
    likes: 842,
    comments: mkComments("ph1"),
    forSale: { price: 45, license: "personal" },
  },
  {
    id: "ph2",
    pinId: "p1",
    authorId: "u4",
    url: u("1524231757912-21f4fe3a7200"),
    caption: "First time here, breathless",
    ratio: "4:3",
    likes: 312,
    comments: mkComments("ph2"),
  },
  {
    id: "ph1b",
    pinId: "p1",
    authorId: "u1",
    url: u("1602940659805-770d1b3b9911"),
    caption: "Bosphorus from above, blue hour",
    ratio: "9:16",
    likes: 501,
    comments: mkComments("ph1b"),
  },
  // Pin 2 — Shibuya
  {
    id: "ph3",
    pinId: "p2",
    authorId: "u2",
    url: u("1542051841857-5f90071e7989"),
    caption: "13 second exposure — the scramble becomes a river",
    ratio: "16:9",
    likes: 2104,
    comments: mkComments("ph3"),
    forSale: { price: 80, license: "commercial" },
  },
  {
    id: "ph4",
    pinId: "p2",
    authorId: "u2",
    url: u("1480796927426-f609979314bd"),
    caption: "Rainy night, neon reflections",
    ratio: "4:3",
    likes: 1550,
    comments: mkComments("ph4"),
  },
  // Pin 3 — Lofoten
  {
    id: "ph5",
    pinId: "p3",
    authorId: "u3",
    url: u("1518562180175-34a163b1a9a6"),
    caption: "–12°C, no wind, no one around",
    ratio: "16:9",
    likes: 3421,
    comments: mkComments("ph5"),
    forSale: { price: 120, license: "commercial" },
  },
  {
    id: "ph6",
    pinId: "p3",
    authorId: "u3",
    url: u("1531366936337-7c912a4589a7"),
    caption: "Northern lights over Hamnøy",
    ratio: "pano",
    likes: 4890,
    comments: mkComments("ph6"),
  },
  // Pin 4 — Lisbon
  {
    id: "ph7",
    pinId: "p4",
    authorId: "u5",
    url: u("1555881400-74d7acaacd8b"),
    caption: "Rooftop gold",
    ratio: "4:3",
    likes: 902,
    comments: mkComments("ph7"),
  },
  {
    id: "ph8",
    pinId: "p4",
    authorId: "u5",
    url: u("1513735492246-483525079686"),
    caption: "Tram 28 rolls past",
    ratio: "1:1",
    likes: 610,
    comments: mkComments("ph8"),
    forSale: { price: 35, license: "personal" },
  },
  // Pin 5 — Brooklyn
  {
    id: "ph9",
    pinId: "p5",
    authorId: "u2",
    url: u("1496442226666-8d4d0e62e6e9"),
    caption: "Manhattan framed",
    ratio: "4:3",
    likes: 1820,
    comments: mkComments("ph9"),
    forSale: { price: 65, license: "commercial" },
  },
  // Pin 6 — Reine
  {
    id: "ph10",
    pinId: "p6",
    authorId: "u3",
    url: u("1520769945061-0a448c463865"),
    caption: "Earned every pixel of this",
    ratio: "16:9",
    likes: 2670,
    comments: mkComments("ph10"),
  },
  // Pin 7 — Suleymaniye
  {
    id: "ph11",
    pinId: "p7",
    authorId: "u1",
    url: u("1527838832700-5059252407fa"),
    caption: "Courtyard symmetry",
    ratio: "1:1",
    likes: 720,
    comments: mkComments("ph11"),
  },
  // Pin 8 — Meiji
  {
    id: "ph12",
    pinId: "p8",
    authorId: "u2",
    url: u("1528360983277-13d401cdc186"),
    caption: "Beams of morning through cedar",
    ratio: "9:16",
    likes: 1340,
    comments: mkComments("ph12"),
  },
  // Pin 9 — Alfama
  {
    id: "ph13",
    pinId: "p9",
    authorId: "u5",
    url: u("1528702748617-c64d49f918af"),
    caption: "Alfama waking up",
    ratio: "4:3",
    likes: 430,
    comments: mkComments("ph13"),
  },
  // Pin 10 — Bow Bridge
  {
    id: "ph14",
    pinId: "p10",
    authorId: "u2",
    url: u("1507941097613-9f2157b69235"),
    caption: "October in the park",
    ratio: "16:9",
    likes: 2230,
    comments: mkComments("ph14"),
    forSale: { price: 55, license: "commercial" },
  },
];

export const routes: Route[] = [
  {
    id: "r1",
    title: "Istanbul Old City Photo Walk",
    description:
      "From Eminönü across the bridge, up through Galata, finishing on the rooftop for sunset. Three hours, all the classics.",
    city: "Istanbul",
    duration: "3h",
    difficulty: "moderate",
    timing: "sunset",
    authorId: "u1",
    pinIds: ["p7", "p1"],
    cover: u("1541432901042-2d8bd64b4a9b"),
    likes: 412,
  },
  {
    id: "r2",
    title: "Tokyo Neon Night Loop",
    description:
      "Shibuya → Shinjuku → Golden Gai. Long lens, fast legs, tripod in the bag.",
    city: "Tokyo",
    duration: "4h",
    difficulty: "moderate",
    timing: "night",
    authorId: "u2",
    pinIds: ["p2", "p8"],
    cover: u("1542051841857-5f90071e7989"),
    likes: 890,
  },
  {
    id: "r3",
    title: "Lofoten Winter Loop",
    description:
      "Two-day drive from Reine to Hamnøy with three stops. Snow chains, layers, patience.",
    city: "Lofoten",
    duration: "2 days",
    difficulty: "hard",
    timing: "blue",
    authorId: "u3",
    pinIds: ["p3", "p6"],
    cover: u("1518562180175-34a163b1a9a6"),
    likes: 1240,
  },
  {
    id: "r4",
    title: "Lisbon at First Light",
    description:
      "Miradouros and tiled alleys before the city wakes. Easy pace, coffee stops.",
    city: "Lisbon",
    duration: "2h",
    difficulty: "easy",
    timing: "sunrise",
    authorId: "u5",
    pinIds: ["p4", "p9"],
    cover: u("1555881400-74d7acaacd8b"),
    likes: 330,
  },
];

export const events: Event[] = [
  {
    id: "e1",
    title: "Golden Hour at the Horn",
    description:
      "Meet at the ferry terminal, walk up to Galata for sunset. All levels welcome. Tripods optional.",
    theme: "Cityscape · Golden hour",
    city: "Istanbul",
    lat: 41.0256,
    lng: 28.974,
    pinId: "p1",
    date: "2026-05-14T17:30:00Z",
    maxAttendees: 20,
    attendeeIds: ["u1", "u4", "u5"],
    hostId: "u1",
    cover: u("1541432901042-2d8bd64b4a9b"),
    visibility: "public",
  },
  {
    id: "e2",
    title: "Shibuya Long Exposure Night",
    description:
      "Technical walk covering neutral density, manual exposure, and crowd composition. Beginners welcome; we'll share tripods.",
    theme: "Street · Night",
    city: "Tokyo",
    lat: 35.6595,
    lng: 139.7005,
    pinId: "p2",
    date: "2026-05-22T20:00:00Z",
    maxAttendees: 12,
    attendeeIds: ["u2", "u4"],
    hostId: "u2",
    cover: u("1480796927426-f609979314bd"),
    visibility: "public",
  },
  {
    id: "e3",
    title: "Alfama at 6am",
    description:
      "Quiet walk through Alfama before anyone's up. End with pastel de nata. Limited spots.",
    theme: "Street · Sunrise",
    city: "Lisbon",
    lat: 38.7128,
    lng: -9.13,
    pinId: "p9",
    date: "2026-06-01T05:30:00Z",
    maxAttendees: 8,
    attendeeIds: ["u5", "u4"],
    hostId: "u5",
    cover: u("1528702748617-c64d49f918af"),
    visibility: "invite",
  },
  {
    id: "e4",
    title: "Lofoten Aurora Workshop",
    description:
      "Full weekend: aurora forecasting, field shooting, processing. Transport from Bodø included.",
    theme: "Landscape · Aurora",
    city: "Lofoten",
    lat: 67.9327,
    lng: 13.1142,
    pinId: "p3",
    date: "2026-07-12T22:00:00Z",
    maxAttendees: 6,
    attendeeIds: ["u3"],
    hostId: "u3",
    cover: u("1531366936337-7c912a4589a7"),
    visibility: "public",
  },
];

// lookups
export const getUser = (id: string) => users.find((u) => u.id === id);
export const getPin = (id: string) => pins.find((p) => p.id === id);
export const getPhoto = (id: string) => photos.find((p) => p.id === id);
export const photosByPin = (pinId: string) =>
  photos.filter((p) => p.pinId === pinId).sort((a, b) => b.likes - a.likes);
export const photosByAuthor = (authorId: string) =>
  photos.filter((p) => p.authorId === authorId);
export const pinsByAuthor = (authorId: string) =>
  pins.filter((p) => p.authorId === authorId);
export const photosForSale = () => photos.filter((p) => !!p.forSale);

export const TIMING_LABELS: Record<string, string> = {
  sunrise: "Sunrise",
  golden: "Golden hour",
  midday: "Midday",
  sunset: "Sunset",
  blue: "Blue hour",
  night: "Night",
  any: "Any time",
};

export const ALL_TAGS = Array.from(new Set(pins.flatMap((p) => p.tags))).sort();

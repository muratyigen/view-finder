"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function requireProfile() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, profile: null };
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("auth_id", user.id)
    .single();
  return { supabase, profile };
}

// ── Photo likes ───────────────────────────────────────────────
export async function togglePhotoLike(photoId: string, liked: boolean) {
  const { supabase, profile } = await requireProfile();
  if (!profile) return;
  if (liked) {
    await supabase.from("photo_likes").insert({ photo_id: photoId, user_id: profile.id });
  } else {
    await supabase.from("photo_likes").delete()
      .eq("photo_id", photoId).eq("user_id", profile.id);
  }
  revalidatePath("/pin/[id]", "page");
}

export async function getPhotoLikeStatus(photoId: string): Promise<boolean> {
  const { supabase, profile } = await requireProfile();
  if (!profile) return false;
  const { data } = await supabase
    .from("photo_likes")
    .select("photo_id")
    .eq("photo_id", photoId)
    .eq("user_id", profile.id)
    .maybeSingle();
  return !!data;
}

// ── Route likes ───────────────────────────────────────────────
export async function toggleRouteLike(routeId: string, liked: boolean) {
  const { supabase, profile } = await requireProfile();
  if (!profile) return;
  if (liked) {
    await supabase.from("route_likes").insert({ route_id: routeId, user_id: profile.id });
  } else {
    await supabase.from("route_likes").delete()
      .eq("route_id", routeId).eq("user_id", profile.id);
  }
  revalidatePath("/routes/[id]", "page");
}

// ── Comments ──────────────────────────────────────────────────
export async function addComment(photoId: string, body: string, parentId?: string) {
  const { supabase, profile } = await requireProfile();
  if (!profile || !body.trim()) return;
  await supabase.from("comments").insert({
    photo_id: photoId,
    author_id: profile.id,
    body: body.trim(),
    parent_id: parentId ?? null,
  });
  revalidatePath("/pin/[id]", "page");
}

// ── RSVP ─────────────────────────────────────────────────────
export async function toggleRsvp(eventId: string, attending: boolean) {
  const { supabase, profile } = await requireProfile();
  if (!profile) return;
  if (attending) {
    await supabase.from("event_attendees").insert({ event_id: eventId, user_id: profile.id });
  } else {
    await supabase.from("event_attendees").delete()
      .eq("event_id", eventId).eq("user_id", profile.id);
  }
  revalidatePath("/events/[id]", "page");
}

// ── Create pin ────────────────────────────────────────────────
export async function createPin(formData: FormData) {
  const { supabase, profile } = await requireProfile();
  if (!profile) return { error: "Not authenticated" };

  const tagsRaw = formData.get("tags") as string;
  const { data, error } = await supabase.from("pins").insert({
    title: formData.get("title") as string,
    city: formData.get("city") as string,
    country: formData.get("country") as string,
    lat: parseFloat(formData.get("lat") as string),
    lng: parseFloat(formData.get("lng") as string),
    description: formData.get("description") as string,
    timing: formData.get("timing") as string,
    tags: tagsRaw ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean) : [],
    author_id: profile.id,
    cover_url: formData.get("cover_url") as string || null,
  }).select("id").single();

  if (error) return { error: error.message };
  revalidatePath("/");
  return { id: data.id };
}

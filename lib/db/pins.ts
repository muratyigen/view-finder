import { createClient } from "@/lib/supabase/server";

type PinAuthor = { id: string; handle: string; name: string; avatar_url: string | null };

export type PinRow = {
  id: string; title: string; city: string; country: string;
  lat: number; lng: number; description: string; timing: string;
  tags: string[]; author_id: string; cover_url: string | null; created_at: string;
};

export type PinWithAuthor = PinRow & { author: PinAuthor | null };

export async function getAllPins(): Promise<PinWithAuthor[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pins")
    .select("id,title,city,country,lat,lng,description,timing,tags,author_id,cover_url,created_at,author:profiles!pins_author_id_fkey(id,handle,name,avatar_url)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as PinWithAuthor[];
}

export async function getPin(id: string): Promise<PinWithAuthor> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pins")
    .select("id,title,city,country,lat,lng,description,timing,tags,author_id,cover_url,created_at,author:profiles!pins_author_id_fkey(id,handle,name,avatar_url)")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as unknown as PinWithAuthor;
}

export async function getPinsByAuthor(authorId: string): Promise<PinRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pins")
    .select("id,title,city,country,lat,lng,description,timing,tags,author_id,cover_url,created_at")
    .eq("author_id", authorId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as PinRow[];
}

import { createClient } from "@/lib/supabase/server";

type Author = { id: string; handle: string; name: string; avatar_url: string | null };

export type RouteRow = {
  id: string; title: string; description: string; city: string;
  duration: string; difficulty: "easy" | "moderate" | "hard"; timing: string;
  author_id: string; cover_url: string | null; likes_count: number; created_at: string;
};

export type RouteListItem = RouteRow & { author: Author | null };

export type RouteDetail = RouteRow & {
  author: Author | null;
  route_pins: { position: number; pin: {
    id: string; title: string; timing: string;
    cover_url: string | null; city: string; country: string;
  } | null }[];
};

export async function getAllRoutes(): Promise<RouteListItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("routes")
    .select(`id,title,description,city,duration,difficulty,timing,author_id,cover_url,likes_count,created_at,author:profiles!routes_author_id_fkey(id,handle,name,avatar_url)`)
    .order("likes_count", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as RouteListItem[];
}

export async function getRoute(id: string): Promise<RouteDetail> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("routes")
    .select(`id,title,description,city,duration,difficulty,timing,author_id,cover_url,likes_count,created_at,author:profiles!routes_author_id_fkey(id,handle,name,avatar_url),route_pins(position,pin:pins(id,title,timing,cover_url,city,country))`)
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as unknown as RouteDetail;
}

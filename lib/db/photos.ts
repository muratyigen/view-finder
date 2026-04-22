import { createClient } from "@/lib/supabase/server";

type PhotoAuthor = { id: string; handle: string; name: string; avatar_url: string | null };

export type PhotoRow = {
  id: string; pin_id: string; author_id: string; url: string; caption: string;
  ratio: string; likes_count: number; for_sale: boolean;
  price: number | null; license: string | null; created_at: string;
};

export type PhotoWithAuthor = PhotoRow & { author: PhotoAuthor | null };

export type PhotoWithComments = PhotoRow & {
  author: PhotoAuthor | null;
  comments: {
    id: string; body: string; created_at: string; parent_id: string | null;
    author: PhotoAuthor | null;
  }[];
};

export type PhotoForSale = PhotoRow & {
  author: PhotoAuthor | null;
  pin: { id: string; title: string; city: string } | null;
};

export type PhotoByAuthor = PhotoRow & {
  pin: { id: string; title: string; city: string } | null;
};

export type TopPhoto = PhotoRow & {
  author: PhotoAuthor | null;
  pin: { id: string; title: string; city: string } | null;
};

export async function getPhotosByPin(pinId: string): Promise<PhotoWithComments[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("photos")
    .select(`id,pin_id,author_id,url,caption,ratio,likes_count,for_sale,price,license,created_at,author:profiles!photos_author_id_fkey(id,handle,name,avatar_url),comments(id,body,created_at,parent_id,author:profiles!comments_author_id_fkey(id,handle,name,avatar_url))`)
    .eq("pin_id", pinId)
    .order("likes_count", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as PhotoWithComments[];
}

export async function getPhotosByAuthor(authorId: string): Promise<PhotoByAuthor[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("photos")
    .select("id,pin_id,author_id,url,caption,ratio,likes_count,for_sale,price,license,created_at,pin:pins!photos_pin_id_fkey(id,title,city)")
    .eq("author_id", authorId)
    .order("likes_count", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as PhotoByAuthor[];
}

export async function getPhotosForSale(): Promise<PhotoForSale[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("photos")
    .select("id,pin_id,author_id,url,caption,ratio,likes_count,for_sale,price,license,created_at,author:profiles!photos_author_id_fkey(id,handle,name,avatar_url),pin:pins!photos_pin_id_fkey(id,title,city)")
    .eq("for_sale", true)
    .order("likes_count", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as PhotoForSale[];
}

export async function getTopPhotos(limit = 8): Promise<TopPhoto[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("photos")
    .select("id,pin_id,author_id,url,caption,ratio,likes_count,for_sale,price,license,created_at,author:profiles!photos_author_id_fkey(id,handle,name,avatar_url),pin:pins!photos_pin_id_fkey(id,title,city)")
    .order("likes_count", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as unknown as TopPhoto[];
}

export async function getPhoto(id: string): Promise<PhotoWithAuthor> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("photos")
    .select("id,pin_id,author_id,url,caption,ratio,likes_count,for_sale,price,license,created_at,author:profiles!photos_author_id_fkey(id,handle,name,avatar_url)")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as unknown as PhotoWithAuthor;
}

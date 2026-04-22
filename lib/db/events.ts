import { createClient } from "@/lib/supabase/server";

type AttendeeUser = { id: string; handle: string; name: string; avatar_url: string | null };
type EventHost = { id: string; handle: string; name: string; avatar_url: string | null };

export type EventRow = {
  id: string; title: string; description: string; theme: string | null;
  city: string; lat: number | null; lng: number | null; pin_id: string | null;
  date: string; max_attendees: number; host_id: string; cover_url: string | null;
  visibility: "public" | "invite"; created_at: string;
};

export type EventListItem = EventRow & {
  host: EventHost | null;
  event_attendees: { user_id: string }[];
};

export type EventDetail = EventRow & {
  host: EventHost | null;
  event_attendees: { user_id: string; user: AttendeeUser | null }[];
  pin: { id: string; title: string; city: string; lat: number | null; lng: number | null } | null;
};

export async function getAllEvents(): Promise<EventListItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("events")
    .select(`id,title,description,theme,city,lat,lng,pin_id,date,max_attendees,host_id,cover_url,visibility,created_at,host:profiles!events_host_id_fkey(id,handle,name,avatar_url),event_attendees(user_id)`)
    .eq("visibility", "public")
    .order("date", { ascending: true });
  if (error) throw error;
  return (data ?? []) as unknown as EventListItem[];
}

export async function getEvent(id: string): Promise<EventDetail> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("events")
    .select(`id,title,description,theme,city,lat,lng,pin_id,date,max_attendees,host_id,cover_url,visibility,created_at,host:profiles!events_host_id_fkey(id,handle,name,avatar_url),event_attendees(user_id,user:profiles!event_attendees_user_id_fkey(id,handle,name,avatar_url)),pin:pins(id,title,city,lat,lng)`)
    .eq("id", id)
    .single();
  if (error) throw error;
  return data as unknown as EventDetail;
}

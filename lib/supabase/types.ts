export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          auth_id: string | null;
          handle: string;
          name: string;
          role: "photographer" | "lover";
          avatar_url: string | null;
          bio: string | null;
          location: string | null;
          links: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          auth_id?: string | null;
          handle: string;
          name: string;
          role: "photographer" | "lover";
          avatar_url?: string | null;
          bio?: string | null;
          location?: string | null;
          links?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          auth_id?: string | null;
          handle?: string;
          name?: string;
          role?: "photographer" | "lover";
          avatar_url?: string | null;
          bio?: string | null;
          location?: string | null;
          links?: Json;
          created_at?: string;
        };
        Relationships: [];
      };
      pins: {
        Row: {
          id: string;
          title: string;
          city: string;
          country: string;
          lat: number;
          lng: number;
          description: string;
          timing: string;
          tags: string[];
          author_id: string;
          cover_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          city: string;
          country: string;
          lat: number;
          lng: number;
          description: string;
          timing: string;
          tags?: string[];
          author_id: string;
          cover_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          city?: string;
          country?: string;
          lat?: number;
          lng?: number;
          description?: string;
          timing?: string;
          tags?: string[];
          author_id?: string;
          cover_url?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "pins_author_id_fkey";
            columns: ["author_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      photos: {
        Row: {
          id: string;
          pin_id: string;
          author_id: string;
          url: string;
          caption: string;
          ratio: string;
          likes_count: number;
          for_sale: boolean;
          price: number | null;
          license: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          pin_id: string;
          author_id: string;
          url: string;
          caption?: string;
          ratio?: string;
          likes_count?: number;
          for_sale?: boolean;
          price?: number | null;
          license?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          pin_id?: string;
          author_id?: string;
          url?: string;
          caption?: string;
          ratio?: string;
          likes_count?: number;
          for_sale?: boolean;
          price?: number | null;
          license?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "photos_pin_id_fkey";
            columns: ["pin_id"];
            isOneToOne: false;
            referencedRelation: "pins";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "photos_author_id_fkey";
            columns: ["author_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      photo_likes: {
        Row: { photo_id: string; user_id: string; created_at: string };
        Insert: { photo_id: string; user_id: string; created_at?: string };
        Update: { photo_id?: string; user_id?: string; created_at?: string };
        Relationships: [
          {
            foreignKeyName: "photo_likes_photo_id_fkey";
            columns: ["photo_id"];
            isOneToOne: false;
            referencedRelation: "photos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "photo_likes_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      comments: {
        Row: {
          id: string;
          photo_id: string;
          author_id: string;
          body: string;
          parent_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          photo_id: string;
          author_id: string;
          body: string;
          parent_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          photo_id?: string;
          author_id?: string;
          body?: string;
          parent_id?: string | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "comments_photo_id_fkey";
            columns: ["photo_id"];
            isOneToOne: false;
            referencedRelation: "photos";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "comments_author_id_fkey";
            columns: ["author_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      routes: {
        Row: {
          id: string;
          title: string;
          description: string;
          city: string;
          duration: string;
          difficulty: "easy" | "moderate" | "hard";
          timing: string;
          author_id: string;
          cover_url: string | null;
          likes_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          city: string;
          duration: string;
          difficulty: "easy" | "moderate" | "hard";
          timing: string;
          author_id: string;
          cover_url?: string | null;
          likes_count?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          city?: string;
          duration?: string;
          difficulty?: "easy" | "moderate" | "hard";
          timing?: string;
          author_id?: string;
          cover_url?: string | null;
          likes_count?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "routes_author_id_fkey";
            columns: ["author_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      route_pins: {
        Row: { route_id: string; pin_id: string; position: number };
        Insert: { route_id: string; pin_id: string; position?: number };
        Update: { route_id?: string; pin_id?: string; position?: number };
        Relationships: [
          {
            foreignKeyName: "route_pins_route_id_fkey";
            columns: ["route_id"];
            isOneToOne: false;
            referencedRelation: "routes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "route_pins_pin_id_fkey";
            columns: ["pin_id"];
            isOneToOne: false;
            referencedRelation: "pins";
            referencedColumns: ["id"];
          }
        ];
      };
      route_likes: {
        Row: { route_id: string; user_id: string; created_at: string };
        Insert: { route_id: string; user_id: string; created_at?: string };
        Update: { route_id?: string; user_id?: string; created_at?: string };
        Relationships: [
          {
            foreignKeyName: "route_likes_route_id_fkey";
            columns: ["route_id"];
            isOneToOne: false;
            referencedRelation: "routes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "route_likes_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      events: {
        Row: {
          id: string;
          title: string;
          description: string;
          theme: string | null;
          city: string;
          lat: number | null;
          lng: number | null;
          pin_id: string | null;
          date: string;
          max_attendees: number;
          host_id: string;
          cover_url: string | null;
          visibility: "public" | "invite";
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          theme?: string | null;
          city: string;
          lat?: number | null;
          lng?: number | null;
          pin_id?: string | null;
          date: string;
          max_attendees: number;
          host_id: string;
          cover_url?: string | null;
          visibility?: "public" | "invite";
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          theme?: string | null;
          city?: string;
          lat?: number | null;
          lng?: number | null;
          pin_id?: string | null;
          date?: string;
          max_attendees?: number;
          host_id?: string;
          cover_url?: string | null;
          visibility?: "public" | "invite";
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "events_host_id_fkey";
            columns: ["host_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      event_attendees: {
        Row: { event_id: string; user_id: string; created_at: string };
        Insert: { event_id: string; user_id: string; created_at?: string };
        Update: { event_id?: string; user_id?: string; created_at?: string };
        Relationships: [
          {
            foreignKeyName: "event_attendees_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "event_attendees_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

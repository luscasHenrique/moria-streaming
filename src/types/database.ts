// src/types/database.ts

export type Role = "user" | "admin" | "creator";

export interface Profile {
  id: string; // UUID do Supabase
  full_name: string | null;
  avatar_url: string | null;
  role: Role;
  created_at: string;
}

export interface VideoContent {
  id: string;
  drive_folder_id: string;
  title: string;
  type: "movie" | "series";
  // ... outros campos que definiremos depois
}

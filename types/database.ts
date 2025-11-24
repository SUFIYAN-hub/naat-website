export interface NaatKhawan {
  id: string;
  name: string;
  name_urdu?: string;
  bio?: string;
  profile_image_url?: string;
  country?: string;
  birth_year?: number;
  total_naats: number;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  name_urdu?: string;
  description?: string;
  icon?: string;
  slug: string;
  display_order: number;
  created_at: string;
}

export interface Naat {
  id: string;
  title: string;
  title_urdu?: string;
  naat_khawan_id: string;
  category_id: string;
  audio_url: string;
  duration: number;
  file_size?: number;
  lyrics?: string;
  lyrics_urdu?: string;
  description?: string;
  year_released?: number;
  language: string;
  play_count: number;
  download_count: number;
  is_featured: boolean;
  thumbnail_url?: string;
  slug: string;
  tags?: string[];
  created_at: string;
  updated_at: string;
  // Relations
  naat_khawan?: NaatKhawan;
  category?: Category;
}
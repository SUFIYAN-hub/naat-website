import { supabase } from '@/lib/supabase/client';
import { Naat } from '@/types/database';

// -------------------------------
// Fetch all featured naats
// -------------------------------
export async function getFeaturedNaats(): Promise<Naat[]> {
  const { data, error } = await supabase
    .from('naats')
    .select(`
      *,
      naat_khawan:naat_khawan_id(*),
      category:category_id(*)
    `)
    .eq('is_featured', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching featured naats:', error);
    return [];
  }

  return data as Naat[];
}

// -------------------------------
// Fetch ALL naats
// -------------------------------
export async function getAllNaats(): Promise<Naat[]> {
  const { data, error } = await supabase
    .from('naats')
    .select(`
      *,
      naat_khawan:naat_khawan_id(*),
      category:category_id(*)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching naats:', error);
    return [];
  }

  return data as Naat[];
}

// -------------------------------
// Fetch single naat by slug
// -------------------------------
export async function getNaatBySlug(slug: string): Promise<Naat | null> {
  const { data, error } = await supabase
    .from('naats')
    .select(`
      *,
      naat_khawan:naat_khawan_id(*),
      category:category_id(*)
    `)
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching naat:', error);
    return null;
  }

  return data as Naat;
}

// -------------------------------
// Increment play count
// -------------------------------
export async function incrementPlayCount(naatId: string) {
  const { error } = await supabase.rpc('increment_play_count', {
    naat_id: naatId
  });

  if (error) {
    console.error('Error incrementing play count:', error);
  }
}

// ******************************************************************
// ⭐ NEW FUNCTION 1 — Get Naats by Category Slug
// ******************************************************************
export async function getNaatsByCategory(categorySlug: string): Promise<Naat[]> {
  const { data, error } = await supabase
    .from('naats')
    .select(`
      *,
      naat_khawan:naat_khawan_id(*),
      category:category_id(*)
    `)
    .eq('category.slug', categorySlug)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching naats by category:', error);
    return [];
  }

  return data as Naat[];
}

// ******************************************************************
// ⭐ NEW FUNCTION 2 — Search Naats
// ******************************************************************
export async function searchNaats(query: string): Promise<Naat[]> {
  const { data, error } = await supabase
    .from('naats')
    .select(`
      *,
      naat_khawan:naat_khawan_id(*),
      category:category_id(*)
    `)
    .or(`title.ilike.%${query}%,title_urdu.ilike.%${query}%`)
    .order('play_count', { ascending: false })
    .limit(20);

  if (error) {
    console.error('Error searching naats:', error);
    return [];
  }

  return data as Naat[];
}

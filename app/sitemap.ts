import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase/client';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://your-domain.com'; // Change this to your actual domain

  // Fetch all naats
  const { data: naats } = await supabase
    .from('naats')
    .select('slug, updated_at');

  // Fetch all categories
  const { data: categories } = await supabase
    .from('categories')
    .select('slug');

  // Fetch all artists
  const { data: artists } = await supabase
    .from('naat_khawan')
    .select('slug');

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/naats`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/artists`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
  ];

  // Naat pages
  const naatPages = (naats || []).map((naat) => ({
    url: `${baseUrl}/naats/${naat.slug}`,
    lastModified: new Date(naat.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Category pages
  const categoryPages = (categories || []).map((category) => ({
    url: `${baseUrl}/categories/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Artist pages
  const artistPages = (artists || []).map((artist) => ({
    url: `${baseUrl}/artists/${artist.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...naatPages, ...categoryPages, ...artistPages];
}
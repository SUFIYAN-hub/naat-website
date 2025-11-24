import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CategoryPageClient from '@/components/categories/CategoryPageClient';
import { supabase } from '@/lib/supabase/client';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// ⭐ Step 3 — Add Metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!category) {
    return {
      title: "Category Not Found",
      description: "This category does not exist.",
    };
  }

  return {
    title: `${category.name} - Islamic Naats Collection`,
    description:
      category.description ||
      `Browse Islamic Naats under the ${category.name} category.`,
    openGraph: {
      title: `${category.name} - Islamic Naats Collection`,
      description:
        category.description ||
        `Explore beautiful Islamic Naats in ${category.name}.`,
    },
  };
}

// ⭐ Your existing page UI (unchanged)
export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  // Fetch category details
  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryPageClient category={category} />
      <Footer />
    </div>
  );
}

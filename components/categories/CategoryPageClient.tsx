'use client';

import React, { useState, useEffect } from 'react';
import { Loader2, Sparkles, Heart, Users, BookOpen } from 'lucide-react';
import NaatCard from '@/components/naats/NaatCard';
import { supabase } from '@/lib/supabase/client';
import { Naat } from '@/types/database';

interface Category {
  id: string;
  name: string;
  name_urdu?: string;
  description?: string;
  icon?: string;
  slug: string;
}

interface CategoryPageClientProps {
  category: Category;
}

const iconMap: any = {
  'Sparkles': Sparkles,
  'Heart': Heart,
  'Users': Users,
  'BookOpen': BookOpen,
};

export default function CategoryPageClient({ category }: CategoryPageClientProps) {
  const [naats, setNaats] = useState<Naat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNaats();
  }, [category.id]);

  const loadNaats = async () => {
    setLoading(true);
    
    const { data, error } = await supabase
      .from('naats')
      .select(`
        *,
        naat_khawan:naat_khawan_id(*),
        category:category_id(*)
      `)
      .eq('category_id', category.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setNaats(data as Naat[]);
    }
    
    setLoading(false);
  };

  const IconComponent = category.icon ? iconMap[category.icon] : Heart;

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Category Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-islamic-green/10 rounded-full mb-6">
            <IconComponent className="w-10 h-10 text-islamic-green" />
          </div>
          
          {/* Urdu Name */}
          {category.name_urdu && (
            <h2 className="text-3xl md:text-4xl font-urdu text-islamic-gold mb-2">
              {category.name_urdu}
            </h2>
          )}
          
          {/* English Name */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            {category.name}
          </h1>
          
          {/* Description */}
          {category.description && (
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {category.description}
            </p>
          )}

          {/* Count */}
          <div className="mt-6">
            <span className="inline-block px-6 py-2 bg-islamic-green/10 text-islamic-green rounded-full font-semibold">
              {loading ? '...' : naats.length} Naat{naats.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-islamic-green mx-auto mb-4" />
            <p className="text-gray-600">Loading naats...</p>
          </div>
        )}

        {/* Naats Grid */}
        {!loading && naats.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {naats.map((naat) => (
              <NaatCard key={naat.id} naat={naat} />
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && naats.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎵</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              No naats in this category yet
            </h3>
            <p className="text-gray-600">
              Check back soon for new additions
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
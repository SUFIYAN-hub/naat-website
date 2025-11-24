'use client';

import React, { useState, useEffect } from 'react';
import { Loader2, SlidersHorizontal } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import NaatCard from '@/components/naats/NaatCard';
import { Button } from '@/components/ui/button';
import { getAllNaats } from '@/lib/api/naats';
import { Naat } from '@/types/database';

export default function AllNaatsPage() {
  const [naats, setNaats] = useState<Naat[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'title'>('recent');
  const [filterLanguage, setFilterLanguage] = useState<string>('all');

  useEffect(() => {
    loadNaats();
  }, []);

  const loadNaats = async () => {
    setLoading(true);
    const data = await getAllNaats();
    setNaats(data);
    setLoading(false);
  };

  // Sort and filter naats
  const filteredAndSortedNaats = React.useMemo(() => {
    let result = [...naats];

    // Filter by language
    if (filterLanguage !== 'all') {
      result = result.filter(naat => naat.language === filterLanguage);
    }

    // Sort
    switch (sortBy) {
      case 'popular':
        result.sort((a, b) => b.play_count - a.play_count);
        break;
      case 'title':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'recent':
      default:
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
    }

    return result;
  }, [naats, sortBy, filterLanguage]);

  const languages = ['all', 'Urdu', 'Arabic', 'English', 'Punjabi'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-islamic-green mb-4">
              All Naats Collection
            </h1>
            <p className="text-gray-600 text-lg">
              Browse our complete collection of Islamic Naats and Kalams
            </p>
          </div>

          {/* Filters & Sort */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Sort Options */}
              <div className="flex items-center space-x-4">
                <SlidersHorizontal className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-700">Sort by:</span>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant={sortBy === 'recent' ? 'default' : 'outline'}
                    onClick={() => setSortBy('recent')}
                    className={sortBy === 'recent' ? 'bg-islamic-green hover:bg-islamic-green-dark' : ''}
                  >
                    Recent
                  </Button>
                  <Button
                    size="sm"
                    variant={sortBy === 'popular' ? 'default' : 'outline'}
                    onClick={() => setSortBy('popular')}
                    className={sortBy === 'popular' ? 'bg-islamic-green hover:bg-islamic-green-dark' : ''}
                  >
                    Popular
                  </Button>
                  <Button
                    size="sm"
                    variant={sortBy === 'title' ? 'default' : 'outline'}
                    onClick={() => setSortBy('title')}
                    className={sortBy === 'title' ? 'bg-islamic-green hover:bg-islamic-green-dark' : ''}
                  >
                    A-Z
                  </Button>
                </div>
              </div>

              {/* Language Filter */}
              <div className="flex items-center space-x-4">
                <span className="font-semibold text-gray-700">Language:</span>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <Button
                      key={lang}
                      size="sm"
                      variant={filterLanguage === lang ? 'default' : 'outline'}
                      onClick={() => setFilterLanguage(lang)}
                      className={filterLanguage === lang ? 'bg-islamic-gold hover:bg-islamic-gold-dark text-black' : ''}
                    >
                      {lang === 'all' ? 'All' : lang}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Count */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-gray-600">
                Showing <span className="font-bold text-islamic-green">{filteredAndSortedNaats.length}</span> naats
              </p>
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
          {!loading && filteredAndSortedNaats.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredAndSortedNaats.map((naat) => (
                <NaatCard key={naat.id} naat={naat} />
              ))}
            </div>
          )}

          {/* No Results */}
          {!loading && filteredAndSortedNaats.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎵</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                No naats found
              </h3>
              <p className="text-gray-600">
                Try adjusting your filters
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { searchNaats } from '@/lib/api/naats';
import { Naat } from '@/types/database';
import NaatCard from '@/components/naats/NaatCard';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Naat[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
  }, [initialQuery]);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setSearched(true);
    const data = await searchNaats(searchQuery);
    setResults(data);
    setLoading(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Search Header */}
          <div className="max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl font-bold text-islamic-green mb-6 text-center">
              Search Naats
            </h1>
            
            {/* Search Form */}
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, artist, or keywords..."
                className="w-full pl-12 pr-4 py-6 text-lg rounded-full border-2 border-gray-200 focus:border-islamic-gold"
              />
            </form>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <Loader2 className="w-12 h-12 animate-spin text-islamic-green mx-auto mb-4" />
              <p className="text-gray-600">Searching...</p>
            </div>
          )}

          {/* No Results */}
          {!loading && searched && results.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                No results found
              </h3>
              <p className="text-gray-600">
                Try searching with different keywords
              </p>
            </div>
          )}

          {/* Results */}
          {!loading && results.length > 0 && (
            <>
              <div className="mb-6">
                <p className="text-gray-600">
                  Found <span className="font-bold text-islamic-green">{results.length}</span> result{results.length !== 1 ? 's' : ''} for "{query}"
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {results.map((naat) => (
                  <NaatCard key={naat.id} naat={naat} />
                ))}
              </div>
            </>
          )}

          {/* Suggestions when no search performed */}
          {!searched && !loading && (
            <div className="max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Popular Searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Owais Raza Qadri', 'Madina', 'Durood', 'Hamd', 'Manqabat', 'Ala Hazrat'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQuery(term);
                      performSearch(term);
                    }}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-full hover:border-islamic-gold hover:text-islamic-gold transition"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
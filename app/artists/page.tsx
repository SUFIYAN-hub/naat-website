'use client';

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { supabase } from '@/lib/supabase/client';

interface Artist {
  id: string;
  name: string;
  name_urdu?: string;
  country?: string;
  total_naats: number;
  profile_image_url?: string;
  slug: string;
}

export default function ArtistsPage() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArtists();
  }, []);

  const loadArtists = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('naat_khawan')
      .select('*')
      .order('total_naats', { ascending: false });

    if (data) {
      setArtists(data);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-islamic-green mb-4">
              Naat Khawan
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore naats from renowned Islamic artists and scholars
            </p>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <Loader2 className="w-12 h-12 animate-spin text-islamic-green mx-auto mb-4" />
              <p className="text-gray-600">Loading artists...</p>
            </div>
          )}

          {/* Artists Grid */}
          {!loading && artists.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {artists.map((artist) => (
                <Link key={artist.id} href={`/artists/${artist.slug}`}>
                  <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-0">
                    {/* Artist Image */}
                    <div className="relative h-64 overflow-hidden bg-linear-to-br from-islamic-green to-islamic-green-dark">
                      <Image
                        src={artist.profile_image_url || '/images/backgrounds/madina.jpg'}
                        alt={artist.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-80"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
                      
                      {/* Country Badge */}
                      {artist.country && (
                        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
                          <span className="text-white text-sm">📍 {artist.country}</span>
                        </div>
                      )}

                      {/* Naats Count */}
                      <div className="absolute bottom-3 left-3 bg-islamic-gold/90 backdrop-blur-sm px-4 py-2 rounded-full">
                        <span className="text-black font-bold text-sm">
                          🎵 {artist.total_naats} Naats
                        </span>
                      </div>
                    </div>

                    {/* Artist Info */}
                    <div className="p-6 bg-white">
                      {/* Urdu Name */}
                      {artist.name_urdu && (
                        <h3 className="text-xl font-urdu text-islamic-gold mb-1 text-right">
                          {artist.name_urdu}
                        </h3>
                      )}
                      
                      {/* English Name */}
                      <h4 className="text-xl font-bold text-gray-900 mb-2">
                        {artist.name}
                      </h4>

                      {/* View Profile Link */}
                      <p className="text-islamic-green text-sm font-semibold group-hover:underline">
                        View Profile →
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
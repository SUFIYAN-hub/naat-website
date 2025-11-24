'use client';

import React from 'react';
import { Play, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function HeroSection() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/backgrounds/madina.jpg"
          alt="Kaaba - Makkah"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0 bg-repeat"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' ... %3C/svg%3E")`,
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">

        {/* Bismillah */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-urdu text-islamic-gold mb-2 drop-shadow-lg">
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </h1>
        </div>

        {/* Main Heading */}
        <div className="mb-6 space-y-4">
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight drop-shadow-2xl">
            Experience the Beauty
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-islamic-gold drop-shadow-lg">
            of Naats & Kalams
          </h3>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto mt-4 drop-shadow-lg">
            Listen to authentic Islamic poetry following Ahle Sunnat Wal Jamaat tradition
          </p>
        </div>

        {/* Search Bar */}
<div className="w-full max-w-2xl mb-8">
  <form onSubmit={handleSearch} className="relative">
    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
    <Input
      type="text"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Search for Naats, Artists, Kalams..."
      className="w-full pl-12 pr-4 py-6 text-lg rounded-full bg-white/10 backdrop-blur-md border-white/20 text-white placeholder:text-gray-400 focus:bg-white/20 focus:border-islamic-gold transition-all"
    />
  </form>
</div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            size="lg"
            className="bg-islamic-gold hover:bg-islamic-gold-dark text-black font-semibold px-8 py-6 rounded-full text-lg transition-all transform hover:scale-105 shadow-2xl"
          >
            <Play className="w-5 h-5 mr-2" />
            Play Featured Naat
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-islamic-green 
            font-semibold px-8 py-6 rounded-full text-lg transition-all shadow-xl backdrop-blur-sm"
          >
            Browse Collection
          </Button>
        </div>
      </div>
    </section>
  );
}

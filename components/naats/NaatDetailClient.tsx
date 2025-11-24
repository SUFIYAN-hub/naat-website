'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { Play, Heart, Share2, Download, Clock, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAudioStore } from '@/lib/store/audioStore';
import { Naat } from '@/types/database';
import StructuredData from '@/components/shared/StructuredData';

interface NaatDetailClientProps {
  naat: Naat;
}

export default function NaatDetailClient({ naat }: NaatDetailClientProps) {
  const { setCurrentNaat, addToQueue } = useAudioStore();

  const handlePlay = () => {
    const naatForPlayer = {
      id: parseInt(naat.id),
      title: naat.title,
      titleUrdu: naat.title_urdu,
      artist: naat.naat_khawan?.name || 'Unknown',
      audioUrl: naat.audio_url,
      duration: formatDuration(naat.duration),
      thumbnail: naat.thumbnail_url || '/images/backgrounds/kaaba.jpg',
    };
    
    setCurrentNaat(naatForPlayer);
    addToQueue(naatForPlayer);
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatPlayCount = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const structuredData = {
  "@context": "https://schema.org",
  "@type": "MusicRecording",
  "name": naat.title,
  "alternateName": naat.title_urdu,
  "description": naat.description,
  "duration": `PT${Math.floor(naat.duration / 60)}M${naat.duration % 60}S`,
  "genre": "Islamic Naat",
  "inLanguage": naat.language,
  "byArtist": {
    "@type": "MusicGroup",
    "name": naat.naat_khawan?.name,
  },
  "image": naat.thumbnail_url,
  "audio": {
    "@type": "AudioObject",
    "contentUrl": naat.audio_url,
  }
};


  return (
    <>
    <StructuredData data={structuredData} />
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <Card className="overflow-hidden mb-8 border-0 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left: Image */}
              <div className="relative h-96 md:h-auto">
                <Image
                  src={naat.thumbnail_url || '/images/backgrounds/kaaba.jpg'}
                  alt={naat.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
              </div>

              {/* Right: Details */}
              <div className="p-8 flex flex-col justify-center">
                {/* Category Badge */}
                <div className="mb-4">
                  <span className="inline-block px-4 py-1 bg-islamic-green/10 text-islamic-green rounded-full text-sm font-semibold">
                    {naat.category?.name || 'Naat'}
                  </span>
                </div>

                {/* Urdu Title */}
                {naat.title_urdu && (
                  <h2 className="text-3xl md:text-4xl font-urdu text-islamic-gold mb-2 text-right">
                    {naat.title_urdu}
                  </h2>
                )}

                {/* English Title */}
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                  {naat.title}
                </h1>

                {/* Artist */}
                <p className="text-xl text-gray-600 mb-6">
                  By <span className="font-semibold text-islamic-green">{naat.naat_khawan?.name || 'Unknown'}</span>
                </p>

                {/* Stats */}
                <div className="flex items-center space-x-6 mb-8 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5" />
                    <span>{formatDuration(naat.duration)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Eye className="w-5 h-5" />
                    <span>{formatPlayCount(naat.play_count)} plays</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    onClick={handlePlay}
                    className="bg-islamic-gold hover:bg-islamic-gold-dark text-black font-semibold px-8"
                  >
                    <Play className="w-5 h-5 mr-2" fill="currentColor" />
                    Play Now
                  </Button>
                  
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-islamic-green text-islamic-green hover:bg-islamic-green hover:text-white"
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    Save
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                  >
                    <Share2 className="w-5 h-5 mr-2" />
                    Share
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Description Section */}
          {naat.description && (
            <Card className="p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">About This Naat</h3>
              <p className="text-gray-700 leading-relaxed">{naat.description}</p>
            </Card>
          )}

          {/* Lyrics Section */}
          {(naat.lyrics || naat.lyrics_urdu) && (
            <Card className="p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Lyrics</h3>
              
              {naat.lyrics_urdu && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-islamic-gold mb-3 text-right">اردو</h4>
                  <div className="bg-gray-50 p-6 rounded-lg font-urdu text-right text-xl leading-loose whitespace-pre-line">
                    {naat.lyrics_urdu}
                  </div>
                </div>
              )}

              {naat.lyrics && (
                <div>
                  <h4 className="text-lg font-semibold text-islamic-green mb-3">English Translation</h4>
                  <div className="bg-gray-50 p-6 rounded-lg text-gray-700 leading-relaxed whitespace-pre-line">
                    {naat.lyrics}
                  </div>
                </div>
              )}
            </Card>
          )}

          {/* Artist Info */}
          {naat.naat_khawan && (
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">About the Artist</h3>
              <div className="flex items-start space-x-6">
                <div className="relative w-24 h-24 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={naat.naat_khawan.profile_image_url || '/images/backgrounds/madina.jpg'}
                    alt={naat.naat_khawan.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    {naat.naat_khawan.name}
                  </h4>
                  {naat.naat_khawan.name_urdu && (
                    <p className="text-lg font-urdu text-islamic-gold mb-2 text-right">
                      {naat.naat_khawan.name_urdu}
                    </p>
                  )}
                  {naat.naat_khawan.bio && (
                    <p className="text-gray-700 mb-4">{naat.naat_khawan.bio}</p>
                  )}
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    {naat.naat_khawan.country && (
                      <span>📍 {naat.naat_khawan.country}</span>
                    )}
                    <span>🎵 {naat.naat_khawan.total_naats} Naats</span>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
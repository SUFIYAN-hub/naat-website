'use client';

import React from 'react';
import { Play, Heart, Share2, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { useAudioStore } from '@/lib/store/audioStore';
import { Naat } from '@/types/database';

interface NaatCardProps {
  naat: Naat;
}

export default function NaatCard({ naat }: NaatCardProps) {
  const { setCurrentNaat, addToQueue } = useAudioStore();

  const handlePlayNaat = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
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

  return (
    <Link href={`/naats/${naat.slug}`}>
      <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-0">
        {/* Thumbnail with Play Overlay */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={naat.thumbnail_url || '/images/backgrounds/kaaba.jpg'}
            alt={naat.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button 
              size="lg"
              onClick={handlePlayNaat}
              className="rounded-full w-16 h-16 bg-islamic-gold hover:bg-islamic-gold-dark text-black shadow-2xl"
            >
              <Play className="w-6 h-6 ml-1" fill="currentColor" />
            </Button>
          </div>

          {/* Duration Badge */}
          <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
            <Clock className="w-3 h-3 text-white" />
            <span className="text-white text-sm font-medium">
              {formatDuration(naat.duration)}
            </span>
          </div>

          {/* Plays Count */}
          <div className="absolute bottom-3 left-3 bg-islamic-green/80 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-white text-sm font-medium">
              🎵 {formatPlayCount(naat.play_count)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 bg-white">
          {/* Urdu Title */}
          {naat.title_urdu && (
            <h3 className="text-xl font-urdu text-islamic-gold mb-1 text-right">
              {naat.title_urdu}
            </h3>
          )}
          
          {/* English Title */}
          <h4 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
            {naat.title}
          </h4>
          
          {/* Artist */}
          <p className="text-gray-600 text-sm mb-4">
            By {naat.naat_khawan?.name || 'Unknown'}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="text-gray-600 hover:text-red-500"
            >
              <Heart className="w-4 h-4" />
            </Button>
            <Button 
              size="sm"
              onClick={handlePlayNaat}
              className="bg-islamic-green hover:bg-islamic-green-dark text-white flex-1 mx-2"
            >
              <Play className="w-4 h-4 mr-1" />
              Play
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="text-gray-600 hover:text-islamic-gold"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
}
"use client";

import React, { useEffect, useState } from "react";
import { Play, Heart, Share2, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useAudioStore } from "@/lib/store/audioStore";
import { getFeaturedNaats } from "@/lib/api/naats";
import { Naat } from "@/types/database";
import NaatCard from "@/components/naats/NaatCard";
import Link from "next/link";

export default function FeaturedNaatsSection() {
  const [naats, setNaats] = useState<Naat[]>([]);
  const [loading, setLoading] = useState(true);
  const { setCurrentNaat, addToQueue } = useAudioStore();

  useEffect(() => {
    loadNaats();
  }, []);

  const loadNaats = async () => {
    setLoading(true);
    const data = await getFeaturedNaats();
    setNaats(data);
    setLoading(false);
  };

  const handlePlayNaat = (naat: Naat) => {
    const naatForPlayer = {
      id: parseInt(naat.id),
      title: naat.title,
      titleUrdu: naat.title_urdu,
      artist: naat.naat_khawan?.name || "Unknown",
      audioUrl: naat.audio_url,
      duration: formatDuration(naat.duration),
      thumbnail: naat.thumbnail_url || "/images/backgrounds/kaaba.jpg",
    };

    setCurrentNaat(naatForPlayer);
    addToQueue(naatForPlayer);
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const formatPlayCount = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  if (loading) {
    return (
      <section className="py-16 bg-linear-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-600">Loading featured naats...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-linear-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-islamic-green mb-4">
            Featured Naats
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Listen to the most beloved Naats from renowned Naat Khawan
          </p>
        </div>

        {/* Naats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {naats.map((naat) => (
            <NaatCard key={naat.id} naat={naat} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/naats">
            <Button
              size="lg"
              className="bg-islamic-green hover:bg-islamic-green-dark text-white px-10 py-6 text-lg rounded-full"
            >
              View All Naats
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
// 'use client';

// import React, { useEffect, useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { useAudioStore } from '@/lib/store/audioStore';
// import { getFeaturedNaats } from '@/lib/api/naats';
// import { Naat } from '@/types/database';
// import NaatCard from '@/components/naats/NaatCard';

// export default function FeaturedNaatsSection() {
//   const [naats, setNaats] = useState<Naat[]>([]);
//   const [loading, setLoading] = useState(true);
//   const { setCurrentNaat, addToQueue } = useAudioStore();

//   useEffect(() => {
//     loadNaats();
//   }, []);

//   const loadNaats = async () => {
//     setLoading(true);
//     const data = await getFeaturedNaats();
//     setNaats(data);
//     setLoading(false);
//   };

//   if (loading) {
//     return (
//       <section className="py-16 bg-linear-to-b from-white to-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center">
//             <p className="text-gray-600">Loading featured naats...</p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="py-16 bg-linear-to-b from-white to-gray-50">
//       <div className="container mx-auto px-4">
//         {/* Section Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold text-islamic-green mb-4">
//             Featured Naats
//           </h2>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//             Listen to the most beloved Naats from renowned Naat Khawan
//           </p>
//         </div>

//         {/* ⭐ Replaced Grid With NaatCard Component */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {naats.map((naat) => (
//             <NaatCard key={naat.id} naat={naat} />
//           ))}
//         </div>

//         {/* View All Button */}
//         <div className="text-center mt-12">
//           <Button
//             size="lg"
//             className="bg-islamic-green hover:bg-islamic-green-dark text-white px-10 py-6 text-lg rounded-full"
//           >
//             View All Naats
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// }

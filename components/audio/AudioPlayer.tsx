'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useAudioStore } from '@/lib/store/audioStore';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Repeat,
  Shuffle,
  Heart,
  ListMusic,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import Image from 'next/image';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [showQueue, setShowQueue] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const {
    currentNaat,
    isPlaying,
    volume,
    currentTime,
    duration,
    shuffle,
    repeat,
    queue,
    setIsPlaying,
    setVolume,
    setCurrentTime,
    setDuration,
    playNext,
    playPrevious,
    toggleShuffle,
    toggleRepeat,
  } = useAudioStore();

  // Play/Pause control
  useEffect(() => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Volume control
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Update current time
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  // Update duration when loaded
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  // Handle song end
  const handleEnded = () => {
    if (repeat === 'one') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      playNext();
    }
  };

  // Seek to position
  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  // Format time
  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Don't render if no naat is playing
  if (!currentNaat) return null;

  return (
    <>
      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={currentNaat.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      {/* Player Container - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-linear-to-r from-islamic-green via-islamic-green-dark to-islamic-green shadow-2xl border-t border-islamic-gold/30">
        <div className="container mx-auto px-4">
          {/* Progress Bar */}
          <div className="py-2">
            <Slider
              value={[currentTime]}
              max={duration || 100}
              step={0.1}
              onValueChange={handleSeek}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-300 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Main Player Controls */}
          <div className="grid grid-cols-3 gap-4 items-center pb-4">
            {/* Left: Current Naat Info */}
            <div className="flex items-center space-x-4">
              {/* Thumbnail */}
              <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 shadow-lg">
                <Image
                  src={currentNaat.thumbnail}
                  alt={currentNaat.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="hidden md:block">
                <h4 className="text-white font-semibold text-sm line-clamp-1">
                  {currentNaat.title}
                </h4>
                <p className="text-gray-300 text-xs line-clamp-1">
                  {currentNaat.artist}
                </p>
              </div>

              {/* Favorite Button */}
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-300 hover:text-red-400 hidden md:flex"
              >
                <Heart className="w-4 h-4" />
              </Button>
            </div>

            {/* Center: Playback Controls */}
            <div className="flex flex-col items-center">
              {/* Control Buttons */}
              <div className="flex items-center space-x-4">
                {/* Shuffle */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleShuffle}
                  className={`text-gray-300 hover:text-white ${
                    shuffle ? 'text-islamic-gold' : ''
                  }`}
                >
                  <Shuffle className="w-4 h-4" />
                </Button>

                {/* Previous */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={playPrevious}
                  disabled={queue.length === 0}
                  className="text-gray-300 hover:text-white disabled:opacity-30"
                >
                  <SkipBack className="w-5 h-5" />
                </Button>

                {/* Play/Pause */}
                <Button
                  size="lg"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-white text-islamic-green hover:bg-gray-100 rounded-full w-12 h-12 shadow-xl"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" fill="currentColor" />
                  ) : (
                    <Play className="w-5 h-5 ml-1" fill="currentColor" />
                  )}
                </Button>

                {/* Next */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={playNext}
                  disabled={queue.length === 0}
                  className="text-gray-300 hover:text-white disabled:opacity-30"
                >
                  <SkipForward className="w-5 h-5" />
                </Button>

                {/* Repeat */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleRepeat}
                  className={`text-gray-300 hover:text-white ${
                    repeat !== 'none' ? 'text-islamic-gold' : ''
                  }`}
                >
                  <Repeat className="w-4 h-4" />
                  {repeat === 'one' && (
                    <span className="text-xs ml-1">1</span>
                  )}
                </Button>
              </div>
            </div>

            {/* Right: Volume & Queue */}
            <div className="flex items-center justify-end space-x-4">
              {/* Volume Control */}
              <div className="hidden md:flex items-center space-x-2 w-32">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-gray-300 hover:text-white"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </Button>
                <Slider
                  value={[isMuted ? 0 : volume * 100]}
                  max={100}
                  step={1}
                  onValueChange={(value) => {
                    setVolume(value[0] / 100);
                    setIsMuted(false);
                  }}
                  className="cursor-pointer"
                />
              </div>

              {/* Queue Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowQueue(!showQueue)}
                className="text-gray-300 hover:text-white"
              >
                <ListMusic className="w-5 h-5" />
                {queue.length > 0 && (
                  <span className="ml-1 text-xs">{queue.length}</span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Queue Sidebar */}
      {showQueue && (
        <div className="fixed right-0 bottom-0 top-0 w-80 bg-slate-900 shadow-2xl z-50 overflow-y-auto">
          <div className="p-4 border-b border-gray-700 flex justify-between items-center">
            <h3 className="text-white font-bold text-lg">Queue ({queue.length})</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowQueue(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="p-4 space-y-2">
            {queue.length === 0 ? (
              <p className="text-gray-400 text-center py-8">Queue is empty</p>
            ) : (
              queue.map((naat, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer hover:bg-slate-800 transition ${
                    naat.id === currentNaat.id ? 'bg-islamic-green/20' : ''
                  }`}
                >
                  <div className="relative w-12 h-12 rounded overflow-hidden shrink-0">
                    <Image
                      src={naat.thumbnail}
                      alt={naat.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">
                      {naat.title}
                    </p>
                    <p className="text-gray-400 text-xs truncate">
                      {naat.artist}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
}
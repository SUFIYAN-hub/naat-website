import { create } from 'zustand';

export interface Naat {
  id: number;
  title: string;
  titleUrdu?: string;
  artist: string;
  audioUrl: string;
  duration: string;
  thumbnail: string;
}

interface AudioPlayerState {
  // Current playback state
  currentNaat: Naat | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  
  // Queue management
  queue: Naat[];
  currentIndex: number;
  
  // Player controls
  shuffle: boolean;
  repeat: 'none' | 'one' | 'all';
  
  // Actions
  setCurrentNaat: (naat: Naat) => void;
  setIsPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  playNext: () => void;
  playPrevious: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  addToQueue: (naat: Naat) => void;
  clearQueue: () => void;
}

export const useAudioStore = create<AudioPlayerState>((set, get) => ({
  // Initial state
  currentNaat: null,
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  queue: [],
  currentIndex: 0,
  shuffle: false,
  repeat: 'none',

  // Actions
  setCurrentNaat: (naat) => set({ currentNaat: naat, isPlaying: true }),
  
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  
  setVolume: (volume) => set({ volume }),
  
  setCurrentTime: (time) => set({ currentTime: time }),
  
  setDuration: (duration) => set({ duration }),
  
  playNext: () => {
    const { queue, currentIndex, repeat, shuffle } = get();
    if (queue.length === 0) return;
    
    let nextIndex = currentIndex + 1;
    
    if (shuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else if (nextIndex >= queue.length) {
      nextIndex = repeat === 'all' ? 0 : currentIndex;
    }
    
    set({ 
      currentNaat: queue[nextIndex],
      currentIndex: nextIndex,
      isPlaying: true 
    });
  },
  
  playPrevious: () => {
    const { queue, currentIndex } = get();
    if (queue.length === 0) return;
    
    const prevIndex = currentIndex - 1 < 0 ? queue.length - 1 : currentIndex - 1;
    
    set({ 
      currentNaat: queue[prevIndex],
      currentIndex: prevIndex,
      isPlaying: true 
    });
  },
  
  toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle })),
  
  toggleRepeat: () => set((state) => ({ 
    repeat: state.repeat === 'none' ? 'all' : state.repeat === 'all' ? 'one' : 'none' 
  })),
  
  addToQueue: (naat) => {
    const { queue } = get();
    const newQueue = [...queue, naat];
    set({ 
      queue: newQueue,
      currentNaat: queue.length === 0 ? naat : get().currentNaat,
      currentIndex: queue.length === 0 ? 0 : get().currentIndex
    });
  },
  
  clearQueue: () => set({ queue: [], currentIndex: 0 }),
}));
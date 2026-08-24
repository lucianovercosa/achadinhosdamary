import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { Music, VolumeX } from 'lucide-react';
import Home from './Home';
import Geral from './Geral';

function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.1;
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {isPlaying && (
        <div className="flex flex-col items-end gap-1">
          <span className="text-pink-400 text-[10px] font-black uppercase tracking-widest animate-pulse bg-black/80 px-3 py-1.5 rounded-full border border-pink-500/50 backdrop-blur-md shadow-[0_0_15px_rgba(236,72,153,0.4)]">
            🎵 Rihanna - S&M (Original)
          </span>
        </div>
      )}
      {/* Nota: Este é um link de áudio de demonstração, já que hotlinks diretos para mp3s com direitos autorais não ficam disponíveis publicamente. Você pode substituir este src pelo link do seu mp3 original depois! */}
      <audio ref={audioRef} loop src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />
      <button 
        onClick={togglePlay}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white transition-all duration-300 backdrop-blur-md shadow-2xl ${
          isPlaying 
            ? 'bg-pink-600/20 border-2 border-pink-400 shadow-[0_0_25px_rgba(236,72,153,0.6)]' 
            : 'bg-black/80 border border-pink-900 hover:border-pink-500/50'
        }`}
      >
        {isPlaying ? <Music className="w-6 h-6 text-pink-400 animate-bounce" /> : <VolumeX className="w-6 h-6 text-pink-700" />}
      </button>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MusicPlayer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/geral" element={<Geral />} />
      </Routes>
    </BrowserRouter>
  );
}

'use client';

import { useState, useRef } from 'react';
import { Persona } from '../lib/types';

interface PersonaCardProps {
  persona: Persona;
  isGlowing?: boolean;
}

export default function PersonaCard({ persona, isGlowing = false }: PersonaCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handlePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Audio play failed:', error);
      }
    }
  };

  const handleAudioEnd = () => {
    setIsPlaying(false);
  };

  return (
    <div className={`relative bg-gray-900 rounded-xl overflow-hidden transition-all duration-300 ${
      isGlowing ? 'ring-2 ring-cyan-400 shadow-lg shadow-cyan-400/25' : 'hover:scale-105'
    }`}>
      {/* AI Generated Watermark */}
      <div className="absolute top-2 right-2 z-10">
        <div className="bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-xs text-gray-300">
          AI-generated
        </div>
      </div>

      {/* Portrait */}
      <div className="relative aspect-[3/4] bg-gray-800">
        <img 
          src={persona.imageUrl} 
          alt={persona.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback for broken images
            const target = e.target as HTMLImageElement;
            target.src = `data:image/svg+xml,${encodeURIComponent(`
              <svg width="300" height="400" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#374151"/>
                <text x="50%" y="50%" text-anchor="middle" fill="#9CA3AF" font-family="Arial" font-size="16">
                  ${persona.title}
                </text>
              </svg>
            `)}`;
          }}
        />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/30">
          <button
            onClick={handlePlay}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
              isPlaying 
                ? 'bg-red-600 hover:bg-red-700' 
                : 'bg-white/90 hover:bg-white text-gray-900'
            }`}
          >
            {isPlaying ? (
              <div className="w-4 h-4 bg-white rounded-sm" />
            ) : (
              <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-2">{persona.title}</h3>
        <p className="text-sm text-gray-300 leading-relaxed">{persona.bio}</p>
        
        {/* Audio Controls */}
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={handlePlay}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isPlaying 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-700 hover:to-violet-700 text-white'
            }`}
          >
            {isPlaying ? (
              <>
                <div className="w-3 h-3 bg-white rounded-sm" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                <span>Play</span>
              </>
            )}
          </button>
          
          <div className="text-xs text-gray-500">
            {persona.style.split(' ').slice(0, 3).join(' ')}...
          </div>
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={persona.audioUrl}
        onEnded={handleAudioEnd}
        onError={() => {
          console.error('Audio failed to load:', persona.audioUrl);
          setIsPlaying(false);
        }}
      />
    </div>
  );
} 
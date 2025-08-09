'use client';

import { useState } from 'react';
import { Persona } from '../lib/types';
import PersonaCard from './PersonaCard';

interface PersonaGridProps {
  personas: Persona[];
}

export default function PersonaGrid({ personas }: PersonaGridProps) {
  const [playingPersonaId, setPlayingPersonaId] = useState<string | null>(null);

  // Track which persona is currently playing audio for glow effect
  const handleAudioPlay = (personaId: string) => {
    setPlayingPersonaId(personaId);
  };

  const handleAudioStop = () => {
    setPlayingPersonaId(null);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Your Alternate Selves</h2>
        <p className="text-gray-400">Meet the you that could have been</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {personas.map((persona, index) => (
          <div key={persona.id} className="animate-fade-in" style={{ animationDelay: `${index * 200}ms` }}>
            <PersonaCard 
              persona={persona} 
              isGlowing={playingPersonaId === persona.id}
            />
          </div>
        ))}
      </div>

      {personas.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg">No personas generated yet</div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
} 
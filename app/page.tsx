'use client';

import Link from 'next/link';
import Logo from '../components/Logo';

export default function Home() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      {/* Particle Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => {
          // Use deterministic positions based on index to avoid hydration mismatch
          const positions = [
            { left: 20, top: 15, delay: 0 },
            { left: 80, top: 25, delay: 1 },
            { left: 15, top: 75, delay: 2 },
            { left: 90, top: 60, delay: 3 },
            { left: 45, top: 35, delay: 4 },
            { left: 70, top: 85, delay: 5 },
            { left: 25, top: 50, delay: 1.5 },
            { left: 85, top: 20, delay: 2.5 },
            { left: 10, top: 90, delay: 3.5 },
            { left: 60, top: 10, delay: 4.5 },
            { left: 35, top: 70, delay: 0.5 },
            { left: 75, top: 45, delay: 5.5 },
            { left: 50, top: 80, delay: 1.2 },
            { left: 95, top: 30, delay: 3.8 },
            { left: 5, top: 55, delay: 2.2 }
          ];
          const pos = positions[i] || { left: 50, top: 50, delay: 0 };
          
          return (
            <div
              key={i}
              className="particle absolute w-1 h-1 bg-cyan-400 rounded-full opacity-30"
              style={{
                left: `${pos.left}%`,
                top: `${pos.top}%`,
                animationDelay: `${pos.delay}s`
              }}
            />
          );
        })}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Logo */}
        <div className="mb-8">
          <Logo size="lg" className="mx-auto" />
        </div>

        {/* Tagline */}
        <h1 className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 leading-relaxed font-light">
          Enter the <span className="gradient-text-cyan-violet font-medium">Othr | Verse</span>
          <br />
          <span className="text-lg md:text-xl lg:text-2xl">
            meet the you that could have been.
          </span>
        </h1>

        {/* CTA Button */}
        <Link href="/studio">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-violet-600 text-white rounded-lg text-lg font-semibold hover:from-cyan-700 hover:to-violet-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            <span className="relative z-10">Launch Studio</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-violet-400 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </button>
        </Link>

        {/* Subtle Description */}
        <p className="mt-8 text-gray-500 text-sm max-w-md mx-auto">
          Discover alternate versions of yourself through AI-powered persona generation. 
          Experience the paths not taken.
        </p>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black pointer-events-none" />
    </div>
  );
}

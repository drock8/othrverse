'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { Persona } from '../lib/types';
import Logo from './Logo';
import PersonaCard from './PersonaCard';

interface RevealProps {
  personas: Persona[];
  onComplete: () => void;
}

const systemLogs = [
  'Initializing quantum consciousness matrix...',
  'Scanning multiverse for alternate timelines...',
  'Calculating probability divergence points...',
  'Extracting persona data from parallel dimensions...',
  'Synthesizing alternate identity profiles...',
  'Preparing dimensional gateway...',
  'Establishing connection to OthrVerse...'
];

export default function Reveal({ personas, onComplete }: RevealProps) {
  const [currentPhase, setCurrentPhase] = useState<'logo' | 'logs' | 'expand' | 'personas'>('logo');
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setCurrentPhase('logs');
    }, 2000);

    return () => clearTimeout(timer1);
  }, []);

  useEffect(() => {
    if (currentPhase === 'logs') {
      const logTimer = setInterval(() => {
        setCurrentLogIndex(prev => {
          if (prev >= systemLogs.length - 1) {
            clearInterval(logTimer);
            setTimeout(() => setCurrentPhase('expand'), 1000);
            return prev;
          }
          return prev + 1;
        });
      }, 800);

      return () => clearInterval(logTimer);
    }
  }, [currentPhase]);

  useEffect(() => {
    if (currentPhase === 'expand') {
      const expandTimer = setTimeout(() => {
        setCurrentPhase('personas');
      }, 1500);

      return () => clearTimeout(expandTimer);
    }
  }, [currentPhase]);

  useEffect(() => {
    if (currentPhase === 'personas') {
      const completeTimer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onComplete, 500);
      }, 3000);

      return () => clearTimeout(completeTimer);
    }
  }, [currentPhase, onComplete]);

  if (typeof window === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        >
          {/* Phase 1: Pulsing Logo */}
          {currentPhase === 'logo' && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: [0.8, 1, 0.95, 1],
                opacity: 1 
              }}
              transition={{ 
                duration: 2,
                times: [0, 0.3, 0.7, 1],
                repeat: Infinity,
                repeatDelay: 0.5
              }}
              className="text-center"
            >
              <Logo size="lg" />
            </motion.div>
          )}

          {/* Phase 2: System Logs */}
          {currentPhase === 'logs' && (
            <div className="max-w-2xl mx-auto px-8">
              <div className="mb-8 text-center">
                <Logo size="md" />
              </div>
              
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 border border-cyan-500/30">
                <div className="font-mono text-sm space-y-2">
                  {systemLogs.slice(0, currentLogIndex + 1).map((log, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      className="flex items-center space-x-2"
                    >
                      <span className="text-cyan-400">{'>'}</span>
                      <span className="text-green-400">{log}</span>
                      {index === currentLogIndex && (
                        <motion.span
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                          className="text-cyan-400"
                        >
                          _
                        </motion.span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Phase 3: Vertical Line Expansion */}
          {currentPhase === 'expand' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: '100vh', opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-1 bg-gradient-to-b from-cyan-400 via-purple-500 to-violet-600"
            />
          )}

          {/* Phase 4: Persona Cards Portal In */}
          {currentPhase === 'personas' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full flex items-center justify-center p-8"
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl">
                {personas.map((persona, index) => (
                  <motion.div
                    key={persona.id}
                    initial={{ 
                      scale: 0,
                      rotateY: 180,
                      opacity: 0 
                    }}
                    animate={{ 
                      scale: 1,
                      rotateY: 0,
                      opacity: 1 
                    }}
                    transition={{ 
                      duration: 0.8,
                      delay: index * 0.2,
                      type: "spring",
                      stiffness: 100
                    }}
                    className="transform-gpu"
                  >
                    <PersonaCard persona={persona} isGlowing={true} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Particle Background Effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => {
              // Use deterministic positions to avoid hydration issues
              const positions = [
                { x: 100, y: 200, delay: 0 },
                { x: 300, y: 150, delay: 0.2 },
                { x: 500, y: 300, delay: 0.4 },
                { x: 200, y: 400, delay: 0.6 },
                { x: 700, y: 100, delay: 0.8 },
                { x: 150, y: 500, delay: 1.0 },
                { x: 800, y: 250, delay: 1.2 },
                { x: 400, y: 50, delay: 1.4 },
                { x: 600, y: 450, delay: 1.6 },
                { x: 50, y: 350, delay: 1.8 },
                { x: 750, y: 400, delay: 0.1 },
                { x: 250, y: 100, delay: 0.3 },
                { x: 450, y: 350, delay: 0.5 },
                { x: 650, y: 200, delay: 0.7 },
                { x: 350, y: 500, delay: 0.9 },
                { x: 550, y: 150, delay: 1.1 },
                { x: 850, y: 300, delay: 1.3 },
                { x: 125, y: 250, delay: 1.5 },
                { x: 725, y: 50, delay: 1.7 },
                { x: 475, y: 400, delay: 1.9 }
              ];
              const pos = positions[i] || { x: 400, y: 300, delay: 0 };
              
              return (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                  initial={{
                    x: pos.x,
                    y: pos.y,
                    opacity: 0
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: pos.delay
                  }}
                />
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
} 
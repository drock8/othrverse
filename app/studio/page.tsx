'use client';

import { useState, useCallback } from 'react';
import { useUiStore } from '../../lib/uiStore';
import { createSession, addPersona } from '../../lib/data.index';
import { storeImage, storeAudio } from '../../lib/media.index';
import { Persona } from '../../lib/types';
import Logo from '../../components/Logo';
import SelfieCapture from '../../components/SelfieCapture';
import VoiceCapture from '../../components/VoiceCapture';
import WildcardToggle from '../../components/WildcardToggle';
import Reveal from '../../components/Reveal';
import PersonaGrid from '../../components/PersonaGrid';

type Step = 'selfie' | 'voice' | 'generate' | 'reveal' | 'results';

export default function Studio() {
  const [currentStep, setCurrentStep] = useState<Step>('selfie');
  const [selfieDataUrl, setSelfieDataUrl] = useState<string | null>(null);
  const [voiceFile, setVoiceFile] = useState<Blob | null>(null);
  const [voiceId, setVoiceId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [consentGiven, setConsentGiven] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { forcedWildcardId } = useUiStore();

  const handleSelfieCapture = useCallback((dataUrl: string) => {
    setSelfieDataUrl(dataUrl);
    setCurrentStep('voice');
  }, []);

  const handleVoiceRecorded = useCallback((file: Blob) => {
    setVoiceFile(file);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!selfieDataUrl || !voiceFile || !consentGiven) {
      setError('Please complete all steps and provide consent');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      // Create session
      const session = await createSession();
      setSessionId(session.id);

      // Clone voice
      const formData = new FormData();
      formData.append('audio', voiceFile);
      
      const voiceResponse = await fetch('/api/voice/clone', {
        method: 'POST',
        body: formData
      });

      if (!voiceResponse.ok) {
        throw new Error('Failed to clone voice');
      }

      const { voiceId: clonedVoiceId } = await voiceResponse.json();
      setVoiceId(clonedVoiceId);

      // Generate personas
      const personasResponse = await fetch('/api/personas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ forcedWildcardId })
      });

      if (!personasResponse.ok) {
        throw new Error('Failed to generate personas');
      }

      const personaData = await personasResponse.json();

      // Generate portraits and audio for each persona
      const generatedPersonas: Persona[] = [];

      for (const persona of personaData) {
        try {
          // Generate portrait
          const portraitResponse = await fetch('/api/portrait', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              referenceImageDataUrl: selfieDataUrl,
              stylePrompt: persona.style
            })
          });

          const { imageUrl } = await portraitResponse.json();

          // Generate voice
          const voiceSpeakResponse = await fetch('/api/voice/speak', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              voiceId: clonedVoiceId,
              text: persona.intro_script
            })
          });

          const { audioUrl } = await voiceSpeakResponse.json();

          // Store media
          const storedImageUrl = await storeImage(imageUrl);
          
          // Convert data URL to blob for storage
          let audioBlob: Blob;
          if (audioUrl.startsWith('data:')) {
            const response = await fetch(audioUrl);
            audioBlob = await response.blob();
          } else {
            // Fallback for non-data URLs
            audioBlob = new Blob([audioUrl], { type: 'audio/wav' });
          }
          const storedAudioUrl = await storeAudio(audioBlob);

          // Save persona to data layer
          const savedPersona = await addPersona(session.id, {
            title: persona.title,
            style: persona.style,
            bio: persona.bio,
            imageUrl: storedImageUrl,
            audioUrl: storedAudioUrl
          });

          generatedPersonas.push(savedPersona);
        } catch (error) {
          console.error('Error generating persona:', error);
          // Continue with other personas even if one fails
        }
      }

      setPersonas(generatedPersonas);
      setCurrentStep('reveal');

    } catch (error) {
      console.error('Generation error:', error);
      setError('Failed to generate personas. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [selfieDataUrl, voiceFile, consentGiven, forcedWildcardId]);

  const handleRevealComplete = useCallback(() => {
    setCurrentStep('results');
  }, []);

  const renderStep = () => {
    switch (currentStep) {
      case 'selfie':
        return (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Step 1: Capture Your Selfie</h2>
              <p className="text-gray-400">We'll use this as the foundation for your alternate selves</p>
            </div>
            <SelfieCapture onCapture={handleSelfieCapture} />
          </div>
        );

      case 'voice':
        return (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Step 2: Record Your Voice</h2>
              <p className="text-gray-400">Your personas will speak with your voice</p>
            </div>
            
            <VoiceCapture onRecorded={handleVoiceRecorded} />
            
            {voiceFile && (
              <div className="mt-8 space-y-6">
                {/* Consent Checkbox */}
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentGiven}
                      onChange={(e) => setConsentGiven(e.target.checked)}
                      className="mt-1 h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-600 rounded bg-gray-800"
                    />
                    <span className="text-sm text-gray-300">
                      I consent to cloning my voice for this demo. This is for demonstration purposes only.
                    </span>
                  </label>
                </div>

                {/* Wildcard Selection */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Wildcard Style (Optional)
                  </label>
                  <WildcardToggle />
                  <p className="text-xs text-gray-500">
                    Force a specific style for your wildcard persona, or leave random
                  </p>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!consentGiven || isGenerating}
                  className="w-full px-6 py-3 bg-gradient-to-r from-cyan-600 to-violet-600 text-white rounded-lg font-semibold hover:from-cyan-700 hover:to-violet-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? 'Generating Personas...' : 'Generate My Personas'}
                </button>
              </div>
            )}
          </div>
        );

      case 'generate':
        return (
          <div className="text-center">
            <div className="max-w-md mx-auto">
              <div className="animate-spin w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-white mb-2">Generating Your Personas</h2>
              <p className="text-gray-400">Creating alternate versions of you...</p>
            </div>
          </div>
        );

      case 'reveal':
        return <Reveal personas={personas} onComplete={handleRevealComplete} />;

      case 'results':
        return <PersonaGrid personas={personas} />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo size="sm" />
          <div className="flex items-center space-x-4">
            {currentStep !== 'reveal' && currentStep !== 'results' && (
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span className={currentStep === 'selfie' ? 'text-cyan-400' : ''}>Selfie</span>
                <span>→</span>
                <span className={currentStep === 'voice' ? 'text-cyan-400' : ''}>Voice</span>
                <span>→</span>
                <span className={currentStep === 'generate' ? 'text-cyan-400' : ''}>Generate</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-8 px-6">
        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-900/50 border border-red-500 rounded-lg">
            <p className="text-red-200">{error}</p>
          </div>
        )}
        
        {renderStep()}
      </div>
    </div>
  );
} 
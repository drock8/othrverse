"use client";
import { useState } from "react";
import SelfieCapture from "@/components/SelfieCapture";
import VoiceCapture from "@/components/VoiceCapture";
import WildcardToggle from "@/components/WildcardToggle";
import { useUIStore } from "@/lib/uiStore";
import { createSession, addPersona } from "@/lib/data";
import { storeImage, storeAudio } from "@/lib/media";
import Reveal from "@/components/Reveal";
import PersonaGrid from "@/components/PersonaGrid";

type Step = "selfie" | "voice" | "generating" | "reveal" | "complete";

export default function Studio() {
  const [step, setStep] = useState<Step>("selfie");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [selfieDataUrl, setSelfieDataUrl] = useState<string | null>(null);
  const [voiceId, setVoiceId] = useState<string | null>(null);
  const [personas, setPersonas] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  
  const { forcedWildcardId } = useUIStore();

  const handleSelfieCapture = async (dataUrl: string) => {
    setSelfieDataUrl(dataUrl);
    const session = await createSession();
    setSessionId(session.id);
    setStep("voice");
  };

  const handleVoiceRecorded = async (audioBlob: Blob) => {
    if (!consent) {
      setError("Please consent to voice cloning first");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      // Store audio and get voice ID (stub for now)
      const audioUrl = await storeAudio(audioBlob);
      setVoiceId("stub-voice-id");
      
      // Generate personas
      const personasResponse = await fetch('/api/personas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ forcedWildcardId })
      });
      
      if (!personasResponse.ok) throw new Error('Persona generation failed');
      
      const personasData = await personasResponse.json();
      
      // Generate portraits and audio for each persona
      setStep("generating");
      
      const generatedPersonas = await Promise.all(
        personasData.map(async (persona: any) => {
          // Generate portrait
          const portraitResponse = await fetch('/api/portrait', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              referenceImageDataUrl: selfieDataUrl,
              stylePrompt: persona.style
            })
          });
          
          if (!portraitResponse.ok) throw new Error('Portrait generation failed');
          
          const { imageUrl } = await portraitResponse.json();
          
          // Generate audio (stub for now)
          const audioUrl = await storeAudio(new Blob([], { type: 'audio/wav' }));
          
          // Store in database
          const savedPersona = await addPersona(sessionId!, {
            title: persona.title,
            style: persona.style,
            bio: persona.bio,
            imageUrl,
            audioUrl
          });
          
          return savedPersona;
        })
      );
      
      setPersonas(generatedPersonas);
      setStep("reveal");
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRevealComplete = () => {
    setStep("complete");
  };

  const renderStep = () => {
    switch (step) {
      case "selfie":
        return (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Step 1: Capture Your Selfie
            </h2>
            <p className="text-gray-300 mb-6 max-w-md mx-auto">
              Take a clear photo of yourself. This will be used to generate your alternate personas.
            </p>
            <SelfieCapture onCapture={handleSelfieCapture} />
          </div>
        );
        
      case "voice":
        return (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Step 2: Record Your Voice
            </h2>
            <p className="text-gray-300 mb-6 max-w-md mx-auto">
              Record a 5-10 second sample of your voice. This will be used to create audio for your personas.
            </p>
            
            <div className="mb-6">
              <label className="flex items-center justify-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="w-4 h-4 text-cyan-400"
                />
                <span className="text-sm text-gray-300">
                  I consent to cloning my voice for this demo.
                </span>
              </label>
            </div>
            
            <VoiceCapture onRecorded={handleVoiceRecorded} />
            
            <div className="mt-6">
              <WildcardToggle />
            </div>
          </div>
        );
        
      case "generating":
        return (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Generating Your OthrVerses...
            </h2>
            <div className="animate-pulse">
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full mx-auto mb-6"></div>
              <p className="text-lg text-gray-300">Creating portraits and voices...</p>
              <p className="text-sm text-gray-500 mt-2">This may take a few minutes</p>
            </div>
          </div>
        );
        
      case "reveal":
        return (
          <Reveal personas={personas} onComplete={handleRevealComplete} />
        );
        
      case "complete":
        return (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Your OthrVerses Are Ready!
            </h2>
            <PersonaGrid personas={personas} />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
          OthrVerse Studio
        </h1>
        
        {error && (
          <div className="bg-red-900/30 border border-red-500 text-red-200 px-6 py-4 rounded-lg mb-8 max-w-2xl mx-auto">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}
        
        {renderStep()}
      </div>
    </div>
  );
} 
"use client";
import { useState, useEffect } from "react";
import SelfieCapture from "@/components/SelfieCapture";
import VoiceCapture from "@/components/VoiceCapture";
import WildcardToggle from "@/components/WildcardToggle";
import { createSession, addPersona } from "@/lib/data";
import { storeImage, storeAudio } from "@/lib/media";
import Reveal from "@/components/Reveal";
import PersonaGrid from "@/components/PersonaGrid";

type Step = "selfie" | "voice" | "personaSelection" | "generating" | "watching" | "reveal" | "complete";

export default function Studio() {
  const [step, setStep] = useState<Step>("selfie");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [selfieDataUrl, setSelfieDataUrl] = useState<string | null>(null);
  const [voiceId, setVoiceId] = useState<string | null>(null);
  const [personas, setPersonas] = useState<any[]>([]);
  const [availablePersonas, setAvailablePersonas] = useState<any[]>([]);
  const [selectedPersona, setSelectedPersona] = useState<any>(null);
  const [generatedPersona, setGeneratedPersona] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [forcedWildcardId, setForcedWildcardId] = useState<string | null>(null);
  const [generationProgress, setGenerationProgress] = useState<string[]>([]);
  const [currentTypingIndex, setCurrentTypingIndex] = useState(0);
  const [currentTypingText, setCurrentTypingText] = useState("");
  const [wildcardReady, setWildcardReady] = useState(false);
  const [cinematicPlaying, setCinematicPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const matrixStatuses = [
    "Tapping into the matrix...",
    "Decoding quantum possibilities...",
    "Rendering alternate realities...",
    "Synthesizing dimensional shifts...",
    "Crystallizing temporal echoes...",
    "Weaving probability threads...",
    "Manifesting othrselves...",
    "Finalizing reality convergence..."
  ];

  // Typing animation effect
  useEffect(() => {
    if (step === "generating" && generationProgress.length > 0) {
      const currentStatus = generationProgress[currentTypingIndex];
      if (currentStatus && currentTypingText.length < currentStatus.length) {
        const timer = setTimeout(() => {
          setCurrentTypingText(currentStatus.slice(0, currentTypingText.length + 1));
        }, 50);
        return () => clearTimeout(timer);
      } else if (currentStatus && currentTypingText === currentStatus) {
        const timer = setTimeout(() => {
          if (currentTypingIndex < generationProgress.length - 1) {
            setCurrentTypingIndex(currentTypingIndex + 1);
            setCurrentTypingText("");
          }
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [step, generationProgress, currentTypingIndex, currentTypingText]);

  const addStatus = (status: string) => {
    setGenerationProgress(prev => [...prev, status]);
  };

  const handleSelfieCapture = async (dataUrl: string) => {
    console.log('Selfie captured:', {
      hasData: !!dataUrl,
      length: dataUrl?.length,
      startsWith: dataUrl?.substring(0, 50)
    });
    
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
      
      // Generate persona options (just the text, no images yet)
      const personasResponse = await fetch('/api/personas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ forcedWildcardId })
      });
      
      if (!personasResponse.ok) throw new Error('Persona generation failed');
      
      const personasData = await personasResponse.json();
      setAvailablePersonas(personasData);
      setStep("personaSelection");
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePersonaSelected = async (persona: any) => {
    // Add validation at the start
    if (!selfieDataUrl) {
      console.error('No selfie data URL found');
      setError("No selfie captured. Please take a selfie first.");
      return;
    }

    if (!sessionId) {
      console.error('No session ID found');
      setError("No session found. Please start over.");
      return;
    }

    console.log('Starting persona generation:', {
      hasSelfie: !!selfieDataUrl,
      selfieLength: selfieDataUrl?.length,
      selfieStart: selfieDataUrl?.substring(0, 100),
      stylePrompt: persona.style,
      personaTitle: persona.title
    });

    setSelectedPersona(persona);
    setStep("generating");
    setGenerationProgress([]);
    setCurrentTypingIndex(0);
    setCurrentTypingText("");
    
    try {
      // Start Matrix status sequence
      addStatus("Tapping into the matrix...");
      await new Promise(resolve => setTimeout(resolve, 800));
      
      addStatus("Decoding quantum possibilities...");
      await new Promise(resolve => setTimeout(resolve, 800));
      
      addStatus(`Manifesting: ${persona.title}...`);
      
      // Log what we're sending to debug
      console.log('Sending to portrait API:', {
        hasSelfie: !!selfieDataUrl,
        selfieLength: selfieDataUrl?.length,
        stylePrompt: persona.style,
        personaTitle: persona.title
      });
      
      // Generate portrait for selected persona
      const portraitResponse = await fetch('/api/portrait', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          referenceImageDataUrl: selfieDataUrl,
          stylePrompt: persona.style
        })
      });
      
      console.log('🎨 Portrait API response status:', portraitResponse.status);
      
      if (!portraitResponse.ok) {
        const errorData = await portraitResponse.json().catch(() => ({ error: 'Failed to parse error response' }));
        console.error('❌ Portrait API error:', {
          status: portraitResponse.status,
          statusText: portraitResponse.statusText,
          error: errorData
        });
        throw new Error(`Portrait generation failed: ${errorData.error || `HTTP ${portraitResponse.status}`}`);
      }
      
      const { imageUrl } = await portraitResponse.json();
      console.log('✅ Portrait generated successfully:', imageUrl);
      
      addStatus(`✓ ${persona.title} manifested successfully!`);
      
      // Generate audio (stub for now)
      addStatus("Synthesizing voice...");
      const audioUrl = await storeAudio(new Blob([], { type: 'audio/wav' }));
      
      // Store selected persona
      const savedPersona = await addPersona(sessionId!, {
        title: persona.title,
        style: persona.style,
        bio: persona.bio,
        imageUrl,
        audioUrl
      });
      
      console.log('💾 Persona saved:', savedPersona);
      
      setGeneratedPersona(savedPersona);
      addStatus("Ready to experience your alternate reality!");
      
      // Move to watching step
      console.log('✅ Moving to watching step');
      setStep("watching");
      
    } catch (err: any) {
      console.error('❌ Error in handlePersonaSelected:', err);
      setError(err.message);
      addStatus(`❌ Matrix disruption: ${err.message}`);
    }
  };

  // Move createCinematicScript function outside of handleStartWatching so it can be used in renderStep
  const createCinematicScript = (persona: any) => {
    // Create a dramatic, cinematic version of the persona intro
    const baseScript = persona.intro_script || persona.bio;
    
    // Add cinematic flair
    const cinematicScript = `In a world where reality bends and possibilities multiply, I am ${persona.title}. ${baseScript} This is my story, and now it becomes yours.`;
    
    return cinematicScript;
  };

  // Add a simple test function to verify button clicks work
  const testButtonClick = () => {
    console.log('🔘 Test button clicked!');
    alert('Button click detected!');
  };

  // Add a simple test audio function
  const playTestAudio = () => {
    console.log('🔊 Playing test audio...');
    
    // Create a simple test tone using Web Audio API
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 1);
      
      console.log('✅ Test audio played successfully');
    } catch (error) {
      console.error('❌ Test audio failed:', error);
    }
  };

  // Add a function to generate audio directly in the browser
  const generateBrowserAudio = (text: string) => {
    console.log('🎤 Generating browser audio for:', text);
    
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      // Create a more interesting tone sequence
      const now = audioContext.currentTime;
      oscillator.frequency.setValueAtTime(400, now);
      oscillator.frequency.setValueAtTime(600, now + 0.5);
      oscillator.frequency.setValueAtTime(800, now + 1);
      oscillator.frequency.setValueAtTime(600, now + 1.5);
      
      gainNode.gain.setValueAtTime(0.3, now);
      gainNode.gain.setValueAtTime(0.5, now + 0.5);
      gainNode.gain.setValueAtTime(0.7, now + 1);
      gainNode.gain.setValueAtTime(0.5, now + 1.5);
      
      oscillator.start(now);
      oscillator.stop(now + 2);
      
      console.log('✅ Browser audio generated successfully');
      return true;
    } catch (error) {
      console.error('❌ Browser audio generation failed:', error);
      return false;
    }
  };

  // Update playAudio to be more robust
  const playAudio = async () => {
    console.log('🎵 playAudio called with audioUrl:', audioUrl);
    console.log('🎵 audioUrl length:', audioUrl?.length);
    
    if (!audioUrl) {
      console.log('❌ No audio URL available');
      alert('No audio available. Please generate voice first.');
      return;
    }
    
    console.log('🎵 Starting audio playback...');
    setIsPlaying(true);
    
    try {
      const audio = new Audio();
      
      // Add event listeners for debugging
      audio.onloadstart = () => console.log('🎵 Audio loading started');
      audio.oncanplay = () => console.log('🎵 Audio can play');
      audio.oncanplaythrough = () => console.log('🎵 Audio can play through');
      audio.onplay = () => console.log('🎵 Audio playing');
      audio.onended = () => {
        console.log('🎵 Audio playback completed');
        setIsPlaying(false);
      };
      audio.onerror = (e) => {
        console.error('🎵 Audio playback error:', e);
        console.error('🎵 Audio error details:', audio.error);
        setIsPlaying(false);
        alert('Audio playback failed. Please try again.');
      };
      
      // Set the source
      audio.src = audioUrl;
      console.log('🎵 Audio source set to:', audioUrl.substring(0, 100) + '...');
      
      // Wait for audio to be ready before playing
      audio.addEventListener('canplaythrough', () => {
        console.log('🎵 Audio ready to play, starting playback...');
        audio.play().catch(error => {
          console.error('🎵 Failed to play audio:', error);
          setIsPlaying(false);
        });
      }, { once: true });
      
      // Fallback: if canplaythrough doesn't fire, try to play anyway after a delay
      setTimeout(() => {
        if (!isPlaying) {
          console.log('🎵 Fallback: attempting to play audio...');
          audio.play().catch(error => {
            console.error('🎵 Fallback play failed:', error);
            setIsPlaying(false);
          });
        }
      }, 1000);
      
    } catch (error) {
      console.error('🎵 Error creating audio element:', error);
      setIsPlaying(false);
      alert('Audio playback failed. Please try again.');
    }
  };

  // Add a function to reset audio state
  const resetAudioState = () => {
    setIsPlaying(false);
    setAudioUrl(null);
  };

  // Add a simple debug function
  const debugVoiceGeneration = () => {
    console.log('🔍 Debug Info:', {
      hasGeneratedPersona: !!generatedPersona,
      generatedPersona: generatedPersona,
      hasVoiceId: !!voiceId,
      voiceId: voiceId,
      currentAudioUrl: audioUrl,
      cinematicPlaying: cinematicPlaying
    });
  };

  // Update handleStartWatching to auto-play
  const handleStartWatching = async () => {
    console.log(' Starting cinematic narration...');
    debugVoiceGeneration();
    
    if (!generatedPersona) {
      console.error('❌ Missing generated persona');
      return;
    }
    
    // Reset audio state when starting
    resetAudioState();
    setCinematicPlaying(true);
    
    try {
      const script = createCinematicScript(generatedPersona);
      console.log('📝 Script:', script);
      
      console.log('🌐 Calling voice API...');
      const voiceResponse = await fetch('/api/voice/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          voiceId: voiceId || 'default-voice',
          text: script
        })
      });
      
      console.log(' Voice API response status:', voiceResponse.status);
      
      if (!voiceResponse.ok) {
        const errorText = await voiceResponse.text();
        console.error('❌ Voice API error:', errorText);
        throw new Error(`Voice API failed: ${voiceResponse.status}`);
      }
      
      const voiceData = await voiceResponse.json();
      console.log('✅ Voice API response:', voiceData);
      
      if (!voiceData.audioUrl) {
        console.error('❌ No audioUrl in response:', voiceData);
        throw new Error('No audio URL returned');
      }
      
      console.log('🎵 Setting audioUrl:', voiceData.audioUrl.substring(0, 100) + '...');
      setAudioUrl(voiceData.audioUrl);
      
      // Start wildcard generation in background
      generateWildcardInBackground();
      console.log(' Ready!');
      
      // Auto-play the audio after a short delay to ensure state is updated
      setTimeout(() => {
        console.log(' Auto-playing audio...');
        playAudio();
      }, 100);
      
    } catch (error) {
      console.error('❌ Failed:', error);
      setCinematicPlaying(false);
      alert(`Voice generation failed: ${error.message}`);
    }
  };

  const generateWildcardInBackground = async () => {
    console.log('🔄 Starting wildcard generation in background...');
    
    try {
      // Add validation here too
      if (!selfieDataUrl || !sessionId) {
        console.error('Missing selfie or session for wildcard generation');
        return;
      }

      // Find the wildcard persona (it's the 4th one in the array)
      const wildcardPersona = availablePersonas[3]; // Wildcard is always the 4th persona
      console.log('Found wildcard persona:', wildcardPersona);
      
      if (wildcardPersona) {
        console.log('🎭 Generating wildcard portrait for:', wildcardPersona.title);
        
        // Generate wildcard in background
        const wildcardPortraitResponse = await fetch('/api/portrait', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            referenceImageDataUrl: selfieDataUrl,
            stylePrompt: wildcardPersona.style
          })
        });
        
        console.log('Wildcard portrait response status:', wildcardPortraitResponse.status);
        
        if (wildcardPortraitResponse.ok) {
          const { imageUrl: wildcardImageUrl } = await wildcardPortraitResponse.json();
          console.log('✅ Wildcard portrait generated:', wildcardImageUrl);
          
          // Generate wildcard voice narration
          const wildcardScript = createCinematicScript(wildcardPersona);
          console.log('🎤 Generating wildcard voice for:', wildcardScript);
          
          const wildcardVoiceResponse = await fetch('/api/voice/speak', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              voiceId: voiceId || 'default-voice',
              text: wildcardScript
            })
          });
          
          if (wildcardVoiceResponse.ok) {
            const wildcardVoiceData = await wildcardVoiceResponse.json();
            console.log('✅ Wildcard voice generated:', wildcardVoiceData.audioUrl?.substring(0, 100) + '...');
            
            // Store wildcard persona with both image and audio
            const savedWildcard = await addPersona(sessionId!, {
              title: wildcardPersona.title,
              style: wildcardPersona.style,
              bio: wildcardPersona.bio,
              imageUrl: wildcardImageUrl,
              audioUrl: wildcardVoiceData.audioUrl
            });
            
            console.log('💾 Wildcard persona saved:', savedWildcard);
            
            setPersonas([generatedPersona, savedWildcard]);
            setWildcardReady(true);
            console.log('✅ Wildcard is ready!');
          } else {
            console.error('❌ Wildcard voice generation failed');
          }
        } else {
          const errorData = await wildcardPortraitResponse.json().catch(() => ({ error: 'Failed to parse error' }));
          console.error('❌ Wildcard portrait generation failed:', errorData);
        }
      } else {
        console.log('⚠️ No wildcard persona found in availablePersonas');
      }
    } catch (error) {
      console.error("❌ Wildcard generation failed:", error);
      // Continue with just the selected persona
      setPersonas([generatedPersona]);
    }
  };

  const handleWatchingComplete = () => {
    if (wildcardReady) {
      setStep("reveal");
    } else {
      // If wildcard isn't ready yet, wait a bit more
      setTimeout(() => {
        if (wildcardReady) {
          setStep("reveal");
        } else {
          // Force continue with just selected persona
          setPersonas([generatedPersona]);
          setStep("reveal");
        }
      }, 2000);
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

      case "personaSelection":
        return (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Choose Your Persona
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Select one persona to experience first. The wildcard surprise will be prepared while you watch.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {availablePersonas.map((persona, index) => (
                <div
                  key={index}
                  className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 hover:border-cyan-400/50 transition-all cursor-pointer hover:scale-105"
                  onClick={() => handlePersonaSelected(persona)}
                >
                  <h3 className="text-xl font-bold text-cyan-400 mb-3">{persona.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{persona.bio}</p>
                  <div className="text-xs text-gray-500 bg-gray-800/50 p-2 rounded">
                    Style: {persona.style}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        
      case "generating":
        return (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Generating Your OthrVerse...
            </h2>
            
            {selectedPersona && (
              <div className="mb-6 p-4 bg-cyan-900/20 border border-cyan-400/30 rounded-lg">
                <p className="text-cyan-300 font-semibold">Selected: {selectedPersona.title}</p>
                <p className="text-cyan-200/70 text-sm">{selectedPersona.bio}</p>
              </div>
            )}
            
            {/* Matrix-style status updates with typing animation */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="bg-black/50 border border-green-400/30 rounded-lg p-6 font-mono text-sm">
                <div className="text-green-400 mb-4 text-center">MATRIX STATUS</div>
                {generationProgress.length === 0 ? (
                  <div className="text-green-400/70 text-center animate-pulse">
                    Initializing generation matrix...
                  </div>
                ) : (
                  <div className="space-y-2">
                    {generationProgress.map((status, index) => (
                      <div key={index} className="text-green-400/90">
                        <span className="text-green-300">&gt;</span> {
                          index === currentTypingIndex 
                            ? currentTypingText + (currentTypingText.length < status.length ? "█" : "")
                            : index < currentTypingIndex 
                              ? status 
                              : ""
                        }
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            <div className="animate-pulse">
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full mx-auto mb-6"></div>
              <p className="text-lg text-gray-300">Manifesting alternate reality...</p>
              <p className="text-sm text-gray-500 mt-2">This may take 1-2 minutes</p>
            </div>
          </div>
        );

      case "watching":
        return (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Experience Your Alternate Reality
            </h2>
            
            {/* Debug info */}
            <div className="mb-4 p-2 bg-gray-800/50 rounded text-xs text-gray-400">
              Debug: cinematicPlaying={String(cinematicPlaying)}, audioUrl={audioUrl ? 'set' : 'null'}, isPlaying={String(isPlaying)}
            </div>
            
            {/* Debug button */}
            <button
              onClick={debugVoiceGeneration}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-all text-sm mb-4"
            >
              Debug Voice State
            </button>
            
            {cinematicPlaying ? (
              // Cinematic narration experience
              <div className="mb-8">
                <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-8 max-w-4xl mx-auto relative">
                  {/* Animated background - reduced z-index */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-violet-900/20 animate-pulse z-0"></div>
                  
                  {/* Portrait with dramatic lighting */}
                  <div className="relative z-10 mb-6">
                    <img 
                      src={generatedPersona?.imageUrl} 
                      alt={generatedPersona?.title}
                      className="w-80 h-80 object-cover rounded-lg mx-auto transform transition-all duration-1000 hover:scale-105"
                    />
                    
                    {/* Dramatic overlay */}
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  </div>
                  
                  {/* Character title */}
                  <h3 className="text-4xl font-bold text-cyan-400 mb-4 animate-pulse relative z-20">
                    {generatedPersona?.title}
                  </h3>
                  
                  {/* Cinematic script */}
                  <div className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto leading-relaxed relative z-20">
                    {createCinematicScript(generatedPersona)}
                  </div>
                  
                  {/* Audio controls - updated */}
                  <div className="space-y-4 relative z-30">
                    {/* Test button to verify clicks work */}
                    <button
                      onClick={testButtonClick}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-all text-sm mb-2"
                      style={{ position: 'relative', zIndex: 50 }}
                    >
                      🔘 Test Button Click
                    </button>
                    
                    {/* Main audio button - now disabled until audio is ready */}
                    <button
                      onClick={() => {
                        console.log('🎭 Play button clicked directly!');
                        playAudio();
                      }}
                      disabled={!audioUrl || isPlaying}
                      className={`font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 cursor-pointer ${
                        !audioUrl 
                          ? 'bg-gray-500 cursor-not-allowed' 
                          : isPlaying 
                            ? 'bg-gray-600 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-600 hover:to-violet-700'
                      } text-white`}
                      style={{ position: 'relative', zIndex: 50 }}
                    >
                      {!audioUrl 
                        ? '🎵 Generating Voice...' 
                        : isPlaying 
                          ? '🎭 Playing...' 
                          : ' Play Cinematic Narration'
                      }
                    </button>
                    
                    {/* Add reset button if audio gets stuck */}
                    {isPlaying && (
                      <button
                        onClick={() => {
                          console.log('🔄 Reset button clicked!');
                          resetAudioState();
                        }}
                        className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-all text-sm"
                        style={{ position: 'relative', zIndex: 50 }}
                      >
                        🔄 Reset Audio
                      </button>
                    )}
                    
                    <p className="text-sm text-cyan-300">
                      🎬 Experience your alternate reality through voice...
                    </p>
                    
                    {/* Show audio URL status */}
                    <p className="text-xs text-gray-500">
                      Audio URL: {audioUrl ? 'Set' : 'Not set'}
                    </p>
                  </div>
                  
                  {/* Background generation status */}
                  <div className="mt-6 text-sm text-gray-400 relative z-20">
                    <p>✨ Preparing your wildcard surprise in the background...</p>
                  </div>
                </div>
              </div>
            ) : (
              // Normal view (same as before)
              generatedPersona && (
                <div className="mb-8">
                  <div className="bg-gray-900/50 border border-cyan-400/30 rounded-lg p-6 max-w-2xl mx-auto">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-4">{generatedPersona.title}</h3>
                    <p className="text-gray-300 mb-4">{generatedPersona.bio}</p>
                    <img 
                      src={generatedPersona.imageUrl} 
                      alt={generatedPersona.title}
                      className="w-48 h-48 object-cover rounded-lg mx-auto mb-4"
                    />
                    <p className="text-sm text-gray-400">
                      Ready to experience your alternate reality through cinematic narration...
                    </p>
                  </div>
                </div>
              )
            )}
            
            {/* Action buttons */}
            <div className="space-y-4">
              {!cinematicPlaying && (
                <button
                  onClick={handleStartWatching}
                  className="bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-600 hover:to-violet-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105"
                >
                  🎭 Start Cinematic Narration
                </button>
              )}
              
              <button
                onClick={handleWatchingComplete}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-lg transition-all"
              >
                Continue to Wildcard
              </button>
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
            <p className="font-semibold">Matrix Disruption:</p>
            <p>{error}</p>
          </div>
        )}
        
        {renderStep()}
      </div>
    </div>
  );
}
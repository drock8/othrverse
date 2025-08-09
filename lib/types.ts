export type Session = { 
  id: string; 
  createdAt: number; 
  voiceId?: string; 
  provider?: 'openai' | 'elevenlabs'; 
};

export type Persona = { 
  id: string; 
  sessionId: string; 
  title: string; 
  style: string; 
  bio: string; 
  imageUrl: string; 
  audioUrl: string; 
  videoUrl?: string; 
  createdAt: number; 
}; 
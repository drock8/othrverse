import { Session, Persona } from './types';

/*
TODO: Supabase Schema

-- Sessions table
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  voice_id TEXT,
  provider TEXT CHECK (provider IN ('openai', 'elevenlabs'))
);

-- Personas table  
CREATE TABLE personas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  style TEXT NOT NULL,
  bio TEXT NOT NULL,
  image_url TEXT NOT NULL,
  audio_url TEXT NOT NULL,
  video_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
*/

export async function createSession(): Promise<Session> {
  // TODO: Replace with Supabase client
  // const { data, error } = await supabase
  //   .from('sessions')
  //   .insert({})
  //   .select()
  //   .single();
  throw new Error('Supabase implementation not ready');
}

export async function setVoice(
  sessionId: string, 
  provider: Session['provider'], 
  voiceId: string
): Promise<void> {
  // TODO: Replace with Supabase client
  // const { error } = await supabase
  //   .from('sessions')
  //   .update({ voice_id: voiceId, provider })
  //   .eq('id', sessionId);
  throw new Error('Supabase implementation not ready');
}

export async function addPersona(
  sessionId: string, 
  p: Omit<Persona, 'id' | 'createdAt' | 'sessionId'>
): Promise<Persona> {
  // TODO: Replace with Supabase client
  // const { data, error } = await supabase
  //   .from('personas')
  //   .insert({
  //     session_id: sessionId,
  //     title: p.title,
  //     style: p.style,
  //     bio: p.bio,
  //     image_url: p.imageUrl,
  //     audio_url: p.audioUrl,
  //     video_url: p.videoUrl
  //   })
  //   .select()
  //   .single();
  throw new Error('Supabase implementation not ready');
}

export async function listPersonas(sessionId: string): Promise<Persona[]> {
  // TODO: Replace with Supabase client
  // const { data, error } = await supabase
  //   .from('personas')
  //   .select('*')
  //   .eq('session_id', sessionId)
  //   .order('created_at');
  throw new Error('Supabase implementation not ready');
} 
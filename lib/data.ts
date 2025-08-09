import { Session, Persona } from './types';

// Browser-compatible UUID generator
function generateUUID(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  
  // Fallback for browsers that don't support crypto.randomUUID
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// In-memory storage for hackathon
const sessions = new Map<string, Session>();
const personas = new Map<string, Persona>();

export async function createSession(): Promise<Session> {
  const session: Session = {
    id: generateUUID(),
    createdAt: Date.now()
  };
  
  sessions.set(session.id, session);
  return session;
}

export async function setVoice(
  sessionId: string, 
  provider: Session['provider'], 
  voiceId: string
): Promise<void> {
  const session = sessions.get(sessionId);
  if (!session) {
    throw new Error(`Session ${sessionId} not found`);
  }
  
  session.provider = provider;
  session.voiceId = voiceId;
  sessions.set(sessionId, session);
}

export async function addPersona(
  sessionId: string, 
  p: Omit<Persona, 'id' | 'createdAt' | 'sessionId'>
): Promise<Persona> {
  const session = sessions.get(sessionId);
  if (!session) {
    throw new Error(`Session ${sessionId} not found`);
  }
  
  const persona: Persona = {
    ...p,
    id: generateUUID(),
    sessionId,
    createdAt: Date.now()
  };
  
  personas.set(persona.id, persona);
  return persona;
}

export async function listPersonas(sessionId: string): Promise<Persona[]> {
  const sessionPersonas = Array.from(personas.values())
    .filter(p => p.sessionId === sessionId)
    .sort((a, b) => a.createdAt - b.createdAt);
  
  return sessionPersonas;
} 
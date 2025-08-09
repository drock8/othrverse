import { wildcards, randomWildcard, getWildcardById } from './wildcards';

export interface PersonaData {
  title: string;
  style: string;
  bio: string;
  intro_script: string;
}

export async function generatePersonas({ 
  forcedWildcardId 
}: { 
  forcedWildcardId?: string | null 
} = {}): Promise<PersonaData[]> {
  // TODO: Replace with GPT-5 API call
  // For now, return deterministic placeholder data
  
  const historicPersona: PersonaData = {
    title: "Renaissance Scholar",
    style: "Renaissance period scholar with period-accurate clothing and setting",
    bio: "A brilliant mind from the 15th century who discovered lost knowledge. You dedicated your life to preserving ancient wisdom and making groundbreaking discoveries in art and science.",
    intro_script: "Greetings! I am a scholar from the Renaissance, and I've spent my life uncovering the mysteries of the ancient world. What knowledge do you seek?"
  };
  
  const careerPersona: PersonaData = {
    title: "Tech Entrepreneur",
    style: "Modern successful tech entrepreneur in a sleek office environment",
    bio: "A visionary who built a revolutionary startup that changed how people connect. You took the path of innovation and risk, creating something that impacts millions of lives.",
    intro_script: "Hey there! I'm the you who took that crazy startup idea and ran with it. Want to hear about the journey to building something amazing?"
  };
  
  const scifiPersona: PersonaData = {
    title: "Space Explorer",
    style: "Futuristic space explorer with advanced technology and cosmic background",
    bio: "An intergalactic explorer who discovered new worlds beyond our solar system. You chose the path of discovery, pushing the boundaries of human exploration.",
    intro_script: "Greetings from the stars! I'm the you who joined the first deep space exploration mission. The universe is vast and full of wonders!"
  };
  
  // Get wildcard persona
  const wildcard = forcedWildcardId 
    ? getWildcardById(forcedWildcardId) 
    : randomWildcard();
  
  const wildcardPersona: PersonaData = wildcard ? {
    title: `${wildcard.label} Version`,
    style: wildcard.stylePrompt,
    bio: `A unique version of you reimagined in the ${wildcard.label.toLowerCase()} style. This alternate self embraced a completely different aesthetic and way of being.`,
    intro_script: `Hey! I'm the ${wildcard.label.toLowerCase()} version of you. ${wildcard.scriptHint}`
  } : {
    title: "Mysterious Alternate",
    style: "mysterious alternate reality version with unknown origins",
    bio: "An enigmatic version of yourself from an unknown timeline. The path this version took remains a mystery.",
    intro_script: "Hello... I'm not sure how I got here, but I represent the paths unknown. What reality do you come from?"
  };
  
  return [historicPersona, careerPersona, scifiPersona, wildcardPersona];
} 
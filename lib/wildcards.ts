export type Wildcard = {
  id: string;
  label: string;
  stylePrompt: string;
  scriptHint: string;
};

export const wildcards: Wildcard[] = [
  {
    id: 'pixar',
    label: 'Pixar Style',
    stylePrompt: 'Pixar 3D animated character style, colorful and expressive',
    scriptHint: 'Speak like a friendly animated character with wonder and enthusiasm'
  },
  {
    id: 'lego',
    label: 'LEGO Minifig',
    stylePrompt: 'LEGO minifigure style with blocky plastic appearance',
    scriptHint: 'Speak with playful energy like a LEGO character on an adventure'
  },
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    stylePrompt: 'Cyberpunk futuristic style with neon lights and tech augmentations',
    scriptHint: 'Speak like a tech-savvy hacker from a dystopian future'
  },
  {
    id: 'underwater',
    label: 'Underwater Explorer',
    stylePrompt: 'Underwater explorer with diving gear and aquatic environment',
    scriptHint: 'Speak like a marine biologist discovering new ocean depths'
  },
  {
    id: 'steampunk',
    label: 'Steampunk',
    stylePrompt: 'Victorian steampunk style with brass gears and steam-powered technology',
    scriptHint: 'Speak like a Victorian inventor with proper etiquette and curiosity'
  },
  {
    id: 'medieval',
    label: 'Medieval Knight',
    stylePrompt: 'Medieval knight in armor with castle and fantasy elements',
    scriptHint: 'Speak with honor and chivalry like a noble knight on a quest'
  },
  {
    id: 'retrohost',
    label: 'Retro TV Host',
    stylePrompt: '1980s TV host style with bright colors and vintage aesthetic',
    scriptHint: 'Speak like an energetic 80s TV show host with catchphrases'
  },
  {
    id: 'spacepirate',
    label: 'Space Pirate',
    stylePrompt: 'Space pirate with futuristic gear and cosmic background',
    scriptHint: 'Speak like a roguish space captain with swagger and adventure'
  },
  {
    id: 'anthro',
    label: 'Anthropomorphic',
    stylePrompt: 'Anthropomorphic animal character with human-like qualities',
    scriptHint: 'Speak with the personality traits of your animal counterpart'
  },
  {
    id: 'postapoc',
    label: 'Post-Apocalyptic',
    stylePrompt: 'Post-apocalyptic survivor with weathered gear and wasteland setting',
    scriptHint: 'Speak like a hardened survivor with grit and determination'
  }
];

export function randomWildcard(): Wildcard {
  return wildcards[Math.floor(Math.random() * wildcards.length)];
}

export function getWildcardById(id: string): Wildcard | undefined {
  return wildcards.find(w => w.id === id);
} 
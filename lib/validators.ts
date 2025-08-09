import { z } from 'zod';

export const portraitInputSchema = z.object({
  referenceImageDataUrl: z.string().min(1, 'Reference image is required'),
  stylePrompt: z.string().min(1, 'Style prompt is required')
});

export const voiceSpeakInputSchema = z.object({
  voiceId: z.string().min(1, 'Voice ID is required'),
  text: z.string().min(1, 'Text is required')
});

export type PortraitInput = z.infer<typeof portraitInputSchema>;
export type VoiceSpeakInput = z.infer<typeof voiceSpeakInputSchema>; 
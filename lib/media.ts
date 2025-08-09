// In-memory media layer for hackathon

export async function storeImage(dataUrl: string): Promise<string> {
  // For now, return the same data URL
  // TODO: In production, validate and potentially resize/compress
  return dataUrl;
}

export async function storeAudio(file: Blob): Promise<string> {
  // Create object URL for temporary storage
  // TODO: In production, validate audio format and duration
  return URL.createObjectURL(file);
} 
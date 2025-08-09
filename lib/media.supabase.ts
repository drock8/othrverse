// Supabase Storage media layer

export async function storeImage(dataUrl: string): Promise<string> {
  // TODO: Upload to Supabase Storage
  // 1. Convert dataUrl to file
  // 2. Upload to 'portraits' bucket
  // 3. Return public URL or signed URL
  // 
  // const response = await fetch(dataUrl);
  // const blob = await response.blob();
  // const fileName = `portrait_${Date.now()}.png`;
  // 
  // const { data, error } = await supabase.storage
  //   .from('portraits')
  //   .upload(fileName, blob);
  // 
  // if (error) throw error;
  // 
  // const { data: { publicUrl } } = supabase.storage
  //   .from('portraits')
  //   .getPublicUrl(fileName);
  // 
  // return publicUrl;
  
  throw new Error('Supabase media implementation not ready');
}

export async function storeAudio(file: Blob): Promise<string> {
  // TODO: Upload to Supabase Storage
  // 1. Upload audio blob to 'audio' bucket
  // 2. Return public URL or signed URL
  //
  // const fileName = `audio_${Date.now()}.webm`;
  // 
  // const { data, error } = await supabase.storage
  //   .from('audio')
  //   .upload(fileName, file);
  // 
  // if (error) throw error;
  // 
  // const { data: { publicUrl } } = supabase.storage
  //   .from('audio')
  //   .getPublicUrl(fileName);
  // 
  // return publicUrl;
  
  throw new Error('Supabase media implementation not ready');
} 
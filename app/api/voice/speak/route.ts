import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('🎤 Voice API called with:', body);
    
    const { voiceId, text } = body;
    
    if (!voiceId || !text) {
      return NextResponse.json(
        { error: 'Missing voiceId or text' },
        { status: 400 }
      );
    }

    console.log('🎤 Generating REAL speech for text:', text.substring(0, 50) + '...');

    // Check if we have OpenAI API key
    const openaiKey = process.env.OPENAI_API_KEY;
    if (!openaiKey) {
      console.error('❌ Missing OPENAI_API_KEY');
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    console.log('🔑 OpenAI key found, length:', openaiKey.length);

    // Use OpenAI TTS to generate actual speech
    try {
      console.log(' Calling OpenAI TTS API...');
      
      const ttsPayload = {
        model: 'tts-1',
        input: text,
        voice: 'alloy',
        response_format: 'mp3',
        speed: 1.0
      };
      
      console.log('📤 TTS payload:', JSON.stringify(ttsPayload, null, 2));
      
      const response = await fetch('https://api.openai.com/v1/audio/speech', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openaiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(ttsPayload),
      });

      console.log('📡 OpenAI response status:', response.status);
      console.log('📡 OpenAI response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ OpenAI TTS failed:', response.status, errorText);
        throw new Error(`OpenAI TTS failed: ${response.status} - ${errorText}`);
      }

      // Get the audio data
      const audioBuffer = await response.arrayBuffer();
      console.log('✅ OpenAI TTS successful, audio size:', audioBuffer.byteLength);

      // Convert to base64 data URL
      const base64 = Buffer.from(audioBuffer).toString('base64');
      const audioUrl = `data:audio/mp3;base64,${base64}`;

      console.log('✅ Real speech generated successfully, URL length:', audioUrl.length);

      return NextResponse.json({
        audioUrl,
        message: 'Real speech generated using OpenAI TTS',
        audioSize: audioBuffer.byteLength,
        success: true
      });

    } catch (openaiError) {
      console.error('❌ OpenAI TTS error:', openaiError);
      console.error('❌ Error details:', {
        name: openaiError.name,
        message: openaiError.message,
        stack: openaiError.stack
      });
      
      // Return error instead of fallback beep
      return NextResponse.json({
        error: 'OpenAI TTS failed: ' + openaiError.message,
        fallback: false
      }, { status: 500 });
    }

  } catch (error) {
    console.error('❌ Voice speak API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate speech: ' + (error as Error).message },
      { status: 500 }
    );
  }
} 
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const openaiKey = process.env.OPENAI_API_KEY;
    
    if (!openaiKey) {
      return NextResponse.json({
        error: 'Missing OPENAI_API_KEY',
        hasKey: false
      });
    }
    
    return NextResponse.json({
      message: 'Voice API is working',
      hasKey: true,
      keyLength: openaiKey.length,
      keyPreview: openaiKey.substring(0, 10) + '...'
    });
    
  } catch (error) {
    return NextResponse.json({
      error: 'Test failed: ' + (error as Error).message
    }, { status: 500 });
  }
} 
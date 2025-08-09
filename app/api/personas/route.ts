import { NextRequest, NextResponse } from 'next/server';
import { generatePersonas } from '../../../lib/personas';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { forcedWildcardId } = body;

    // Generate personas using the stub logic
    const personaData = await generatePersonas({ forcedWildcardId });

    return NextResponse.json(personaData);
  } catch (error) {
    console.error('Personas API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate personas' },
      { status: 500 }
    );
  }
} 
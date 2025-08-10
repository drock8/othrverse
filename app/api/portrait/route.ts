import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { referenceImageDataUrl, stylePrompt } = body;
    
    if (!referenceImageDataUrl || !stylePrompt) {
      return NextResponse.json(
        { error: 'Missing referenceImageDataUrl or stylePrompt' },
        { status: 400 }
      );
    }

    console.log('Processing request:', {
      hasImage: !!referenceImageDataUrl,
      imageLength: referenceImageDataUrl?.length,
      imageStart: referenceImageDataUrl?.substring(0, 100),
      stylePrompt
    });

    // Validate Replicate environment variables
    const replicateToken = process.env.REPLICATE_API_TOKEN;
    const modelVersion = process.env.REPLICATE_MODEL_VERSION;
    
    if (!replicateToken || !modelVersion) {
      return NextResponse.json(
        { error: 'Missing REPLICATE_API_TOKEN or REPLICATE_MODEL_VERSION' },
        { status: 500 }
      );
    }

    // Start prediction
    const predictionResponse = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${replicateToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: modelVersion,
        input: {
          image: referenceImageDataUrl,
          prompt: stylePrompt
        }
      })
    });

    if (!predictionResponse.ok) {
      const errorText = await predictionResponse.text();
      console.error('Replicate API error:', errorText);
      return NextResponse.json(
        { error: `Replicate API error: ${predictionResponse.status}` },
        { status: 500 }
      );
    }

    const prediction = await predictionResponse.json();
    console.log('Prediction started:', prediction.id);

    // Optimized polling with better status handling
    let attempts = 0;
    const maxAttempts = 30; // Reduced from 60 to 30 (2.5 minutes max)
    const pollInterval = 3000; // Check every 3 seconds instead of 5
    
    while (attempts < maxAttempts) {
      attempts++;
      
      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: {
          'Authorization': `Token ${replicateToken}`,
        }
      });
      
      if (!statusResponse.ok) {
        console.error(`Status check ${attempts} failed:`, statusResponse.status);
        continue;
      }
      
      const statusData = await statusResponse.json();
      const status = statusData.status;
      
      console.log(`Attempt ${attempts}: Status = ${status}`);
      
      if (status === 'succeeded') {
        const imageUrl = statusData.output?.[0];
        if (imageUrl) {
          console.log('✅ Portrait generated successfully:', imageUrl);
          return NextResponse.json({ imageUrl });
        } else {
          throw new Error('No image URL in successful response');
        }
      } else if (status === 'failed') {
        const error = statusData.error || 'Unknown error';
        console.error('❌ Portrait generation failed:', error);
        throw new Error(`Portrait generation failed: ${error}`);
      } else if (status === 'canceled') {
        throw new Error('Portrait generation was canceled');
      }
      
      // Add exponential backoff for long-running predictions
      if (attempts > 10) {
        const backoffDelay = Math.min(1000 * Math.pow(1.5, attempts - 10), 10000);
        console.log(`Backing off for ${backoffDelay}ms...`);
        await new Promise(resolve => setTimeout(resolve, backoffDelay));
      } else {
        await new Promise(resolve => setTimeout(resolve, pollInterval));
      }
    }
    
    throw new Error('Replicate timeout - generation took too long');
    
  } catch (error) {
    console.error('Portrait API error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
} 
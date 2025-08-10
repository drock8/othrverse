const REPLICATE_TOKEN = process.env.REPLICATE_API_TOKEN!;
const MODEL_VERSION = process.env.REPLICATE_MODEL_VERSION!;

// Add these debug lines
console.log("=== REPLICATE DEBUG ===");
console.log("REPLICATE_TOKEN exists:", !!REPLICATE_TOKEN);
console.log("REPLICATE_TOKEN length:", REPLICATE_TOKEN?.length || 0);
console.log("MODEL_VERSION exists:", !!MODEL_VERSION);
console.log("MODEL_VERSION value:", MODEL_VERSION);
console.log("All env vars:", Object.keys(process.env).filter(key => key.includes('REPLICATE')));

type Prediction = {
  id: string;
  status: "starting" | "processing" | "succeeded" | "failed" | "canceled";
  output?: string | string[];
  error?: string;
};

const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function generatePortrait(referenceImageDataUrl: string, stylePrompt: string): Promise<string> {
  if (!REPLICATE_TOKEN) throw new Error("Missing REPLICATE_API_TOKEN");
  if (!MODEL_VERSION) throw new Error("Missing REPLICATE_MODEL_VERSION");

  const prompt = `Portrait of the reference person. ${stylePrompt}. Preserve identity & facial structure, shoulders-up, photorealistic, cinematic lighting.`;

  // 1) Create prediction
  const create = await fetch("https://api.replicate.com/v1/predictions", {
    method: "POST",
    headers: {
      Authorization: `Token ${REPLICATE_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      version: MODEL_VERSION,
      input: {
        image: referenceImageDataUrl,
        prompt,
      },
    }),
  });

  if (!create.ok) throw new Error(`Replicate create failed: ${await create.text()}`);
  let pred = (await create.json()) as Prediction;

  // 2) Poll for completion (≤30s)
  const start = Date.now();
  while (Date.now() - start < 30000) {
    const r = await fetch(`https://api.replicate.com/v1/predictions/${pred.id}`, {
      headers: { Authorization: `Token ${REPLICATE_TOKEN}` },
      cache: "no-store",
    });
    const data = (await r.json()) as Prediction;
    
    if (data.status === "succeeded") {
      const out = Array.isArray(data.output) ? data.output[0] : data.output;
      if (!out) throw new Error("No output image from Replicate");
      return out;
    }
    
    if (data.status === "failed" || data.status === "canceled") {
      throw new Error(data.error || "Replicate job failed");
    }
    
    await sleep(1200);
  }
  throw new Error("Replicate timeout");
} 
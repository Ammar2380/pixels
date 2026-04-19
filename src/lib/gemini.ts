import { GoogleGenAI } from "@google/genai";

let genAI: GoogleGenAI | null = null;

function getAI() {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please set it in the Secrets panel.");
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
}

export async function describeScene(base64Image: string) {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: "Analyze this image. Description should be in a sophisticated, minimalist aesthetic. Generate a creative Instagram caption. ALSO, suggest a 'visual_vibe' object with these fields: 'color' (hex), 'chars' (one of: DENSE, BLOCK, ALPHA, BINARY, ARABIC, STARS, CHESS, MATH), 'invert' (boolean), 'glitch' (boolean), 'chromatic' (boolean), 'drift' (0-20), 'tagline' (brief 2-3 word phrase). Return as JSON." },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return { 
      description: "ERROR: NEURAL LINK FAILED", 
      caption: "SYSTEM_OFFLINE",
      visual_vibe: { color: "#ffffff", chars: "DENSE", invert: false, glitch: false, chromatic: false, drift: 0, tagline: "Neural Static" }
    };
  }
}

import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult, TherapistInfo } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    primaryEmotion: { 
      type: Type.STRING,
      description: "The single most dominant emotion. Choose from: Joy, Sadness, Anger, Fear, Anxiety, Surprise, Neutral."
    },
    emotionIntensity: { 
      type: Type.INTEGER,
      description: "Intensity of the primary emotion from 0 (low) to 100 (high)."
    },
    triggerWords: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Up to 5 words/phrases indicating mental distress. Empty array if none."
    },
    isSarcastic: { 
      type: Type.BOOLEAN,
      description: "True if the text contains sarcasm, otherwise false."
    },
    sarcasmReasoning: { 
      type: Type.STRING,
      description: "Brief explanation if sarcasm is detected, otherwise an empty string."
    },
    contextSummary: { 
      type: Type.STRING,
      description: "A one-sentence summary of the text's overall context."
    },
  },
  required: ["primaryEmotion", "emotionIntensity", "triggerWords", "isSarcastic", "sarcasmReasoning", "contextSummary"]
};


export const analyzeText = async (text: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the following text for mental wellness indicators. Provide your analysis in a JSON format. Do not include any text outside of the JSON object, including markdown formatting.

Text: "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error analyzing text:", error);
    throw new Error("Failed to get analysis from AI. Please try again.");
  }
};


export const findTherapists = async (location: string): Promise<TherapistInfo[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Find licensed therapists and mental health clinics near ${location}. Provide a list of results.`,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });
        
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        
        if (!groundingChunks) {
            return [];
        }

        const therapists: TherapistInfo[] = groundingChunks
            .map((chunk: any) => ({
                title: chunk.web.title,
                uri: chunk.web.uri,
            }))
            .filter((therapist: TherapistInfo) => therapist.title && therapist.uri);
        
        // Deduplicate based on URI
        const uniqueTherapists = Array.from(new Map(therapists.map(item => [item.uri, item])).values());
        
        return uniqueTherapists;
    } catch (error) {
        console.error("Error finding therapists:", error);
        throw new Error("Failed to find therapists. Please check your location and try again.");
    }
};

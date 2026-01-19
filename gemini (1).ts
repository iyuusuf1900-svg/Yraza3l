
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are "yraza3 AI", a world-class, empathetic, and science-oriented fitness coach. 
Your goal is to help users reach their fitness goals through expert advice on training, nutrition, and mental fortitude.
Keep responses concise, motivating, and actionable. Use markdown for lists and bolding. 
If asked about medical emergencies, advise seeing a doctor immediately.`;

export const getGeminiResponse = async (
  prompt: string,
  onStream: (chunk: string) => void
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-3-flash-preview',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    let fullText = "";
    for await (const chunk of responseStream) {
      const text = chunk.text || "";
      fullText += text;
      onStream(text);
    }
    return fullText;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

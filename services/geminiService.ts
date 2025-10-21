
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY is not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateBio = async (userName: string): Promise<string> => {
  if (!API_KEY) {
    return "API Key not configured. Please set the API_KEY environment variable.";
  }
  
  try {
    const prompt = `Buatkan bio pengguna yang singkat dan menarik untuk seorang mahasiswa bernama ${userName} yang aktif dalam diskusi online. Jaga agar tidak lebih dari 150 karakter. Tulis dalam Bahasa Indonesia.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating bio with Gemini API:", error);
    throw new Error("Gagal membuat bio. Silakan coba lagi nanti.");
  }
};

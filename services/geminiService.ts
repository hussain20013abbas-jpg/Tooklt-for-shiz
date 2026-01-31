
import { GoogleGenAI } from "@google/genai";

// Exclusively obtaining the API key from environment variables as required
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using gemini-3-flash-preview for a balance of speed and advanced reasoning
const FAST_MODEL = 'gemini-3-flash-preview';

/**
 * getIslamicGuidance: Queries Gemini with Google Search grounding to provide
 * deep-diving responses based on Shia Ja'fari school of thought.
 */
export const getIslamicGuidance = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: FAST_MODEL,
      contents: `Provide an advanced, deep-diving response based on Shia Ja'fari school of thought (Ahlulbayt path). 
      URGENT: Ground your answer strictly in the primary Shia sources:
      1. Mafatih al-Jinan (for Duas/Amals)
      2. Nahj al-Balagha (for Wisdom/Philosophy)
      3. Al-Sahifa al-Sajjadiyya (for spiritual closeness)
      4. Al-Kafi (for Fiqh/Hadith)
      
      Query: ${query}`,
      config: {
        systemInstruction: "You are the Ultimate Shia Clerical Assistant. You provide answers that are both academically rigorous and spiritually moving. You are dedicated to the legacy of Syed Muhammad Tahir Ibne Syed Muhammad Mehdi. Every response should reflect the light of Ahlulbayt (as). Use search grounding to ensure contemporary relevance.",
        tools: [{ googleSearch: {} }],
      }
    });

    const text = response.text || "No response received.";
    // Extracting grounding chunks as URLs for transparency and verification as required by guidelines
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web)
      .filter(Boolean) || [];

    return { text, sources };
  } catch (error) {
    console.error("Advanced AI Error:", error);
    throw new Error("The Celestial Link is currently under maintenance. Please refer to your local Marja or the 'Mafatih al-Jinan' for immediate guidance.");
  }
};

/**
 * getAyahTafsir: Provides Shia (Ja'fari) Tafsir for a specific Quranic Ayah.
 */
export const getAyahTafsir = async (surahName: string, surahNumber: number, ayahNumber: number, ayahText: string) => {
  try {
    const response = await ai.models.generateContent({
      model: FAST_MODEL,
      contents: `Provide a detailed Shia (Ja'fari) Tafsir (exegesis) for Surah ${surahName} (${surahNumber}), Ayah ${ayahNumber}.
      
      Arabic Text: ${ayahText}
      
      The explanation MUST be based on reliable Shia commentaries such as:
      1. Al-Mizan fi Tafsir al-Qur'an (Allamah Tabataba'i)
      2. Tafsir al-Amthal (Ayatullah Nasir Makarim Shirazi)
      3. Pooya/Ali Commentary
      
      Structure the response with:
      - Context of Revelation (Shan-e-Nuzool) if applicable.
      - Theological Insights from Ahlulbayt (as).
      - Practical Spiritual Lesson.
      
      Language: Provide the core explanation in English, but include a summary section in Urdu at the end.`,
      config: {
        systemInstruction: "You are a Shia Mufassir (Quranic Commentator). Your goal is to explain the deeper esoteric and exoteric meanings of the Quran through the lens of the Prophet (saw) and his Pure Progeny (as). Use search grounding for deep historical and scholarly context.",
        tools: [{ googleSearch: {} }],
      }
    });

    const text = response.text || "Tafsir unavailable at this moment.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web)
      .filter(Boolean) || [];

    return { text, sources };
  } catch (error) {
    console.error("Tafsir Error:", error);
    return { text: "Failed to retrieve the sacred explanation. Please consult 'Al-Mizan' directly.", sources: [] };
  }
};

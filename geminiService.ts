
import { GoogleGenAI, Type } from "@google/genai";
import { Language } from "./types";

export const getDailyDevotional = async (lang: Language) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = lang === 'en' 
    ? "Generate a short daily devotional for a Christian church website including a Bible verse, a brief reflection, and a prayer. Format it nicely."
    : "Générez une courte dévotion quotidienne pour le site web d'une église chrétienne, comprenant un verset biblique, une brève réflexion et une prière. Formatez-le joliment.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        maxOutputTokens: 800,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching devotional:", error);
    return lang === 'en' 
      ? "Today is a day the Lord has made; let us rejoice and be glad in it!" 
      : "Voici le jour que l'Éternel a fait; Qu'il soit pour nous un sujet d'allégresse et de joie!";
  }
};

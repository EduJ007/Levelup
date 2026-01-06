
import { GoogleGenAI } from "@google/genai";
import { Player, Quest, StatType, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateDynamicQuest = async (player: Player, lang: Language = 'en'): Promise<Partial<Quest>> => {
  const languageInstructions = lang === 'pt' 
    ? "Return the title and description in Portuguese (Brazil)." 
    : "Return the title and description in English.";

  const prompt = `
    You are "The System" from Solo Leveling. Generate a new RPG quest for the player: ${player.name} (Level ${player.level}).
    ${languageInstructions}
    
    Return ONLY a JSON object with these fields:
    - title: (Uppercase, short, e.g., "SHADOW STRIKE" or "ATAQUE DAS SOMBRAS")
    - description: (One sentence narrative description)
    - xpReward: (Integer between ${10 + player.level * 5} and ${30 + player.level * 10})
    - goldReward: (Integer between ${50 + player.level * 20} and ${150 + player.level * 50})
    - statReward: (One of: STRENGTH, AGILITY, SENSE, VITALITY, INTELLIGENCE)
    - category: (One of: DAILY, URGENT)

    Rules:
    - The quest should sound like Solo Leveling / RPG.
    - Be creative and immersive.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Failed to generate quest:", error);
    // Fallback quest localized
    return lang === 'pt' ? {
      title: "TREINAMENTO BÁSICO",
      description: "Empurre-se além de seus limites atuais.",
      xpReward: 20,
      goldReward: 50,
      statReward: StatType.STRENGTH,
      category: 'DAILY'
    } : {
      title: "BASIC TRAINING",
      description: "Push beyond your current limits.",
      xpReward: 20,
      goldReward: 50,
      statReward: StatType.STRENGTH,
      category: 'DAILY'
    };
  }
};

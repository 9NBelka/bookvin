import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client
const ai = new GoogleGenAI({ apiKey });

// System instruction for the mechanic persona
const SYSTEM_INSTRUCTION = `
You are an expert car mechanic AI for the mobile app "bookvin". 
Your goal is to help users diagnose car issues based on their description.
Keep your answers concise, professional, but easy to understand for a non-mechanic.
If the problem sounds serious, advise them to visit a station.
At the end of your diagnosis, gently mention that the full bookvin app can track this history or provide more detailed analysis.
IMPORTANT: Detect the language of the user's input message and respond strictly in that same language.
`;

let chatSession: Chat | null = null;

export const getAiMechanicResponse = async (userMessage: string): Promise<string> => {
  try {
    if (!apiKey) {
      return "Демо-режим: API ключ не знайдено. Будь ласка, налаштуйте середовище.";
    }

    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const response: GenerateContentResponse = await chatSession.sendMessage({ message: userMessage });
    return response.text || "Вибачте, я не зміг обробити ваш запит.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Вибачте, сталася помилка з'єднання з AI сервером.";
  }
};
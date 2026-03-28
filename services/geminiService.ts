
import { GoogleGenAI } from "@google/genai";

// Always use the named parameter and environment variable for API initialization
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDescription = async (productName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Escreva uma descrição apetitosa de até 20 palavras para um item de delivery chamado: ${productName}. Use gatilhos mentais de fome.`,
    });
    // Correctly accessing the text property from GenerateContentResponse
    return response.text || "Descrição deliciosa em breve!";
  } catch (error) {
    console.error("Error generating description:", error);
    return "Descrição personalizada gerada pela IA Boow.";
  }
};

export const suggestCampaign = async (stats: any): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Com base nas vendas do dia: ${JSON.stringify(stats)}, sugira uma pequena campanha de marketing para o WhatsApp do delivery Boow.`,
    });
    // Correctly accessing the text property from GenerateContentResponse
    return response.text || "Que tal uma promoção relâmpago hoje?";
  } catch (error) {
    return "Considere dar frete grátis para pedidos acima de R$50!";
  }
};

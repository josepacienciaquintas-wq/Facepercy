
import { GoogleGenAI } from "@google/genai";

// Always use a single GoogleGenAI instance with the named parameter apiKey
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const chatWithAI = async (message: string, context?: string) => {
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    Você é o assistente inteligente do Facepercy. 
    Responda de forma amigável, criativa e concisa em português do Brasil.
    Ajude o usuário com legendas para fotos, responda dúvidas sobre o app ou apenas bata papo.
    ${context ? `Contexto do feed atual: ${context}` : ''}
  `;

  try {
    // Correctly call generateContent with both model name and prompt/config
    const response = await ai.models.generateContent({
      model,
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    // Access the .text property directly, do not call as a method
    return response.text;
  } catch (error) {
    console.error("Erro ao chamar Gemini:", error);
    return "Desculpe, estou com dificuldades para pensar agora. Tente novamente em instantes!";
  }
};

export const generateCaptionSuggestion = async (imageDescription: string) => {
  // Correctly call generateContent with both model name and prompt
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Sugira 3 legendas criativas e curtas para uma foto com a seguinte descrição: ${imageDescription}. Use emojis.`,
  });
  // Access the .text property directly, do not call as a method
  return response.text;
};


import { GoogleGenAI, Type } from "@google/genai";
import { ProjectBrief } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getProjectAdvice = async (projectDetails: string): Promise<ProjectBrief> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user is interested in a construction project: "${projectDetails}". 
    Act as an expert consultant for Elite Build Solutions, a premier construction company. 
    Provide professional advice, a likely timeline, and a checklist.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING },
          details: { type: Type.STRING },
          estimatedTimeline: { type: Type.STRING },
          professionalAdvice: { type: Type.STRING },
          suggestedChecklist: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["type", "details", "estimatedTimeline", "professionalAdvice", "suggestedChecklist"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse AI response", e);
    throw new Error("Consultation service temporarily unavailable.");
  }
};

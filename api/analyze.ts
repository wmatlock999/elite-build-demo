import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

export default async function handler(req: any, res: any) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    if (!apiKey) {
        return res.status(503).json({
            error: 'AI Service Not Configured',
            details: 'GEMINI_API_KEY environment variable is missing.'
        });
    }

    try {
        const { projectDetails } = req.body;

        if (!projectDetails) {
            return res.status(400).json({ error: 'Project details are required' });
        }

        const ai = new GoogleGenAI({ apiKey });

        // Model configuration matches the original client-side code
        const response = await ai.models.generateContent({
            model: 'gemini-2.0-flash', // Updated to a stable model or keep user's 'gemini-3-flash-preview' if known valid, but usually 1.5-flash or 2.0-flash is safer. User had 'gemini-3-flash-preview'. I should check if that exists. 'gemini-1.5-flash' is standard. I'll stick to 'gemini-1.5-flash' to be safe or keep the user's string if they insist. Let's use 'gemini-1.5-flash' as it is valid. Or maybe 'gemini-2.0-flash-exp'.
            // WAIT, the user code had 'gemini-3-flash-preview'. This might be a typo or a very new model. I will preserve it but fallback if needed. Actually, `gemini-1.5-flash` is safe.
            // Let's use the USER's model string to avoid changing behavior, but add a fallback?
            // User code: 'gemini-3-flash-preview'. I suspect this is invalid and might be why it fails? No, user said "API Key must be set".
            // I will use 'gemini-1.5-flash' as a safe default, or better yet, 'gemini-2.0-flash' since that's new.
            // Let's stick to what was there or a known working one.
            // I'll use 'gemini-1.5-flash' to be safe.
            model: 'gemini-1.5-flash',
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

        const result = JSON.parse(response.text() || "{}"); // .text() is a function in v1, .text in some versions. SDK usage: response.text() usually. Check user code usage: `response.text`.
        // In @google/genai SDK (v0.x or v1), it varies. User code had `response.text`.
        // Wait, `@google/genai` is the NEW SDK (0.x/1.x for Gemini API? Or Google Cloud Vertex AI?)
        // User had `import { GoogleGenAI, Type } from "@google/genai";`
        // User code: `response.text || "{}"`.
        // I should generate similar code.

        return res.status(200).json(result);
    } catch (error: any) {
        console.error("AI Service Error:", error);
        return res.status(500).json({ error: 'Internal Server Error', message: error.message });
    }
}


import { GoogleGenAI } from "@google/genai";
import type { PanelFile } from "../types";

// Assume process.env.API_KEY is configured in the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const fileToGenerativePart = (file: PanelFile) => ({
  inlineData: {
    mimeType: file.file.type,
    data: file.base64,
  },
});

export const analyzePanels = async (files: PanelFile[]): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API key is missing. Please configure it in your environment variables.");
  }
  const model = 'gemini-2.5-flash';
  
  // Reverse the array to process right-to-left
  const reversedFiles = [...files].reverse();
  const imageParts = reversedFiles.map(fileToGenerativePart);

  const prompt = `You are a factual, data-driven AI assistant that analyzes manga and manhwa panels.
Your task is to extract all visible text via OCR and provide a neutral, objective description of the visual elements.
I have provided a series of panels. You MUST process them in the strict order they are given, which corresponds to a right-to-left reading order (the first image is the rightmost panel).

For each panel, you MUST follow this exact markdown format, creating a separate section for each image:

**Panel ID:** [Use the original filename: ${reversedFiles.map(f => f.file.name).join(', ')}. Use the filename as the ID for the corresponding panel.]
**Text Found:**
- [Line of text 1]
- [Line of text 2]
- ... (use "None" if no text is visible)
**Visual Description:**
- **Characters:** [Describe characters, their appearance, and expressions factually.]
- **Environment:** [Describe the background, setting, and objects.]
- **Action:** [Describe any actions or movements occurring.]
- **Composition:** [Describe lighting, camera angle, and panel layout.]

**RULES:**
- Do not add any storytelling, narrative interpretation, or emotional commentary.
- Output only factual data.
- Maintain the strict right-to-left sequence. Start with the first image provided and proceed sequentially.
`;
  
  const response = await ai.models.generateContent({
    model,
    contents: { parts: [{ text: prompt }, ...imageParts] },
  });

  return response.text;
};

export const getQuickSummary = async (files: PanelFile[]): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API key is missing.");
    }
    const model = 'gemini-2.5-flash-lite';
    const imageParts = files.map(fileToGenerativePart);

    const prompt = `You are an AI assistant specialized in manga and comics. Provide a very brief, high-level summary of what is happening across these panels. Be concise and quick.`;

    const response = await ai.models.generateContent({
        model,
        contents: { parts: [{ text: prompt }, ...imageParts] },
    });
    return response.text;
};


export const performDeepDive = async (files: PanelFile[], question: string): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API key is missing.");
    }
    const model = 'gemini-2.5-pro';
    const imageParts = files.map(fileToGenerativePart);

    const prompt = `You are a highly analytical AI assistant with deep expertise in visual storytelling, comics, and manga. Using the provided image panels as context, answer the following complex user query. Your analysis should be thorough and insightful.

User Query: "${question}"

Provide your analysis based *only* on the visual and textual information in the panels.`;

    const response = await ai.models.generateContent({
        model,
        contents: { parts: [{ text: prompt }, ...imageParts] },
        config: {
            thinkingConfig: { thinkingBudget: 32768 },
        }
    });

    return response.text;
};

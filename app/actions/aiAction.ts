"use server";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

//called inside page.tsx
export async function generateTextAction(prompt: string): Promise<string> {
  // console.log("prompt:",prompt)
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: prompt,
  });
  // console.log("interaction:",interaction)
  return interaction.output_text || "No output generated"
}

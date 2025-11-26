import { GoogleGenAI } from "@google/genai";
import { GeneratedContentResult } from "../types";

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Edits an image based on a text prompt using Gemini 2.5 Flash Image.
 * 
 * @param imageBase64 Raw base64 string of the image (without data URI prefix)
 * @param mimeType The MIME type of the image (e.g., 'image/jpeg')
 * @param prompt The user's text instruction
 * @returns Promise resolving to the generated content (image URL or text)
 */
export const editImageWithGemini = async (
  imageBase64: string,
  mimeType: string,
  prompt: string
): Promise<GeneratedContentResult> => {
  try {
    const model = 'gemini-2.5-flash-image';

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: imageBase64,
              mimeType: mimeType,
            },
          },
          {
            text: `Act as an expert car customizer and digital artist. Edit this image based on the following instruction: ${prompt}. Maintain the photorealism of the car.`,
          },
        ],
      },
    });

    let result: GeneratedContentResult = {};

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          // Construct a displayable data URL
          result.imageUrl = `data:image/png;base64,${base64EncodeString}`;
        } else if (part.text) {
          result.text = part.text;
        }
      }
    }

    return result;
  } catch (error) {
    console.error("Error generating content:", error);
    throw error;
  }
};

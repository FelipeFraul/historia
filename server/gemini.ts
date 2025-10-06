import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateStoryImagePrompt(story: string, theme: string): Promise<string> {
  const systemPrompt = `Você é um especialista em criar prompts para geração de imagens infantis.
Analise a história fornecida e crie um prompt detalhado para gerar uma imagem ilustrativa.
A imagem deve ser:
- Lúdica e colorida
- Apropriada para crianças de 8-12 anos
- Estilo cartoon/desenho animado
- Representar a cena ou momento principal da história
- Muito colorida e vibrante

Responda APENAS com o prompt em inglês, sem explicações adicionais.`;

  const prompt = `História: ${story}\n\nTema: ${theme}\n\nCrie um prompt detalhado para gerar uma imagem ilustrativa desta história.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    config: {
      systemInstruction: systemPrompt,
    },
    contents: prompt,
  });

  return response.text || "";
}

export async function generateStoryImage(
  imagePrompt: string,
  outputPath: string
): Promise<string> {
  try {
    const enhancedPrompt = `${imagePrompt}

Style: Colorful children's book illustration, playful cartoon style, vibrant colors, whimsical, educational, fun, engaging for kids aged 8-12`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-preview-image-generation",
      contents: [{ role: "user", parts: [{ text: enhancedPrompt }] }],
      config: {
        responseModalities: [Modality.TEXT, Modality.IMAGE],
      },
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No image generated");
    }

    const content = candidates[0].content;
    if (!content || !content.parts) {
      throw new Error("No content in response");
    }

    for (const part of content.parts) {
      if (part.inlineData && part.inlineData.data) {
        const imageData = Buffer.from(part.inlineData.data, "base64");
        
        const dir = path.dirname(outputPath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        
        fs.writeFileSync(outputPath, imageData);
        console.log(`✅ Image saved as ${outputPath}`);
        return outputPath;
      }
    }

    throw new Error("No image data in response");
  } catch (error) {
    console.error("❌ Failed to generate image:", error);
    throw new Error(`Failed to generate image: ${error}`);
  }
}

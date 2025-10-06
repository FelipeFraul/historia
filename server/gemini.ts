import * as fs from "fs";
import * as path from "path";
import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateStoryImagePrompt(story: string, theme: string): Promise<string> {
  const systemPrompt = `Você é um especialista em criar prompts para geração de imagens infantis educativas.
Analise a história fornecida e crie um prompt detalhado para gerar uma imagem ilustrativa.

IMPORTANTE: A imagem deve focar ESPECIFICAMENTE no momento/conceito relacionado ao TEMA PRINCIPAL.
Por exemplo:
- Se o tema é "crase", a imagem deve ilustrar a cena onde a crase está sendo explicada ou demonstrada
- Se o tema é "sistema solar", a imagem deve mostrar os planetas e o espaço
- Se o tema é "fotossíntese", a imagem deve mostrar plantas fazendo fotossíntese

A imagem deve ser:
- Lúdica e muito colorida
- Apropriada para crianças de 8-12 anos
- Estilo cartoon/desenho animado vibrante
- Representar o momento CHAVE onde o tema principal é abordado na história
- FOCAR visualmente no conceito do tema (${theme})

Responda APENAS com o prompt em inglês, sem explicações adicionais.`;

  const prompt = `História completa: ${story}\n\nTEMA PRINCIPAL (FOCO DA IMAGEM): ${theme}\n\nCrie um prompt detalhado para gerar uma imagem que ilustre ESPECIFICAMENTE o momento da história onde o tema "${theme}" é abordado. A imagem deve ser o ponto chave visual representando "${theme}".`;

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
      model: "gemini-2.5-flash-image",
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

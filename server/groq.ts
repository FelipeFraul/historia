import Groq from "groq-sdk";

if (!process.env.GROQ_API_KEY) {
  throw new Error("GROQ_API_KEY não está configurado");
}

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export interface StoryResult {
  story: string;
  learning: string;
  questions: string[];
}

export async function generateStory(
  theme: string,
  genre: string,
  childName: string,
  age: number,
  readingLevel: string
): Promise<StoryResult> {
  const genreDescriptions: Record<string, string> = {
    adventure: "aventura emocionante",
    fantasy: "fantasia mágica",
    scifi: "ficção científica futurista",
    mystery: "mistério intrigante",
    comedy: "comédia divertida",
    fable: "fábula com animais",
    realism: "realismo do dia a dia",
    fairytale: "conto de fadas encantador",
    manga: "estilo mangá japonês com ação e emoção",
  };

  const levelAdjust: Record<string, string> = {
    beginner: "Use frases curtas e vocabulário simples. A história deve ter cerca de 400 palavras.",
    intermediate: "Use um vocabulário equilibrado com algumas palavras desafiadoras. A história deve ter cerca de 500 palavras.",
    advanced: "Use vocabulário rico e estruturas narrativas mais complexas. A história deve ter cerca de 600 palavras.",
  };

  const prompt = `Você é um contador de histórias educativo especializado em criar narrativas para crianças de ${age} anos.

TEMA: ${theme}
GÊNERO: ${genreDescriptions[genre] || genre}
NÍVEL DE LEITURA: ${levelAdjust[readingLevel] || levelAdjust.intermediate}

INSTRUÇÕES:
1. Crie uma história com EXATAMENTE a seguinte estrutura:
   - INÍCIO: Apresente um personagem principal (criança, animal ou objeto com personalidade) e o contexto do tema
   - MEIO: Apresente um conflito, descoberta ou missão que envolva o conceito principal
   - FIM: Conclua com uma resolução que ensine o conteúdo naturalmente, sem explicar de forma técnica

2. A história deve:
   - Ensinar o tema INDIRETAMENTE através da vivência dos personagens
   - Incluir pequenos diálogos entre personagens (use aspas para falas)
   - Evitar linguagem robótica, usar frases emocionais e fáceis de visualizar
   - NUNCA usar termos técnicos sem contexto narrativo
   - Ser apropriada para uma criança de ${age} anos

3. Após a história, forneça:
   - Uma seção "O QUE APRENDEMOS" com 3-4 linhas resumindo o conceito central
   - 10 perguntas numeradas que misturem:
     * Compreensão literal (fatos, personagens, locais)
     * Interpretação (sentimentos, intenções, conclusões)
     * Aprendizado (o que o tema ensina de verdade)
     * Criatividade (convites para imaginar novas situações)

FORMATO DE RESPOSTA OBRIGATÓRIO (copie exatamente esta estrutura):
===HISTÓRIA===
[escreva aqui a história completa]

===APRENDIZADO===
[escreva aqui o resumo do aprendizado em 3-4 linhas]

===PERGUNTAS===
1. [primeira pergunta]
2. [segunda pergunta]
3. [terceira pergunta]
4. [quarta pergunta]
5. [quinta pergunta]
6. [sexta pergunta]
7. [sétima pergunta]
8. [oitava pergunta]
9. [nona pergunta]
10. [décima pergunta]

IMPORTANTE: Siga EXATAMENTE o formato acima com os marcadores ===HISTÓRIA===, ===APRENDIZADO=== e ===PERGUNTAS===.`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "Você é um contador de histórias educativo especializado em criar narrativas envolventes para crianças. Sempre responda no formato especificado."
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.8,
      max_tokens: 2500,
    });

    const response = completion.choices[0]?.message?.content || "";
    
    // Parse the response
    const storyMatch = response.match(/===HISTÓRIA===([\s\S]*?)===APRENDIZADO===/);
    const learningMatch = response.match(/===APRENDIZADO===([\s\S]*?)===PERGUNTAS===/);
    const questionsMatch = response.match(/===PERGUNTAS===([\s\S]*?)$/);

    if (!storyMatch || !learningMatch || !questionsMatch) {
      throw new Error("Resposta do Groq não está no formato esperado");
    }

    const story = storyMatch[1].trim();
    const learning = learningMatch[1].trim();
    const questionsText = questionsMatch[1].trim();
    
    // Parse questions
    const questions = questionsText
      .split(/\n/)
      .filter(line => /^\d+\./.test(line.trim()))
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
      .filter(q => q.length > 0)
      .slice(0, 10);

    if (questions.length < 10) {
      throw new Error(`Apenas ${questions.length} perguntas foram geradas, esperado 10`);
    }

    return {
      story,
      learning,
      questions,
    };
  } catch (error: any) {
    console.error("Erro ao gerar história com Groq:", error);
    throw new Error(`Falha ao gerar história: ${error.message}`);
  }
}

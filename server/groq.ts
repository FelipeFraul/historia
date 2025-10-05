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
    beginner: "Use frases curtas (máximo 10-12 palavras), vocabulário MUITO simples do dia a dia, e parágrafos curtos. A história deve ter cerca de 400 palavras. Evite palavras difíceis - se precisar usar uma palavra menos comum, explique ela na frase.",
    intermediate: "Use frases de tamanho médio (12-15 palavras), vocabulário equilibrado com POUCAS palavras desafiadoras (e explique-as no contexto). A história deve ter cerca de 500 palavras. Torne interessante mas não complexo demais.",
    advanced: "Use vocabulário mais rico e estruturas narrativas um pouco mais elaboradas, mas ainda APROPRIADO para crianças de ${age} anos. A história deve ter cerca de 600 palavras. Pode incluir algumas palavras desafiadoras mas sempre no contexto.",
  };

  const prompt = `Você é um professor contador de histórias especializado em ENSINAR conceitos para crianças de ${age} anos através de narrativas envolventes.

TÓPICO PARA ENSINAR: ${theme}
GÊNERO: ${genreDescriptions[genre] || genre}
NÍVEL DE LEITURA: ${levelAdjust[readingLevel] || levelAdjust.intermediate}

⚠️ OBJETIVO PRINCIPAL: A criança deve APRENDER e ENTENDER o tópico "${theme}" de forma clara e completa após ler sua história. O tópico é o PONTO CENTRAL de tudo.

INSTRUÇÕES OBRIGATÓRIAS:

1. ESTRUTURA DA HISTÓRIA:
   - INÍCIO: Apresente personagens curiosos que querem aprender sobre "${theme}"
   - MEIO: ENSINE O TÓPICO de forma clara através de:
     * Explicações diretas e simples dos personagens
     * Exemplos concretos e visualizáveis
     * Comparações com coisas do dia a dia da criança
     * Se for um conceito (ex: fração, fotossíntese), EXPLIQUE o que é, como funciona, e por que é importante
   - FIM: Reforce o aprendizado mostrando os personagens usando o conhecimento

2. COMO ENSINAR O TÓPICO:
   - Se for MATEMÁTICA: Explique o conceito, mostre como calcular, dê exemplos numéricos
   - Se for CIÊNCIAS: Explique o fenômeno, como acontece, e onde vemos na natureza
   - Se for HISTÓRIA/GEOGRAFIA: Conte os fatos importantes, datas, lugares, pessoas
   - Se for PORTUGUÊS: Explique a gramática, dê exemplos de uso correto
   - SEMPRE use exemplos práticos que a criança possa imaginar e entender
   - Use diálogos para os personagens ENSINAREM uns aos outros
   - Seja DIDÁTICO: explique termos importantes de forma simples

3. EXEMPLOS DE BOA EXPLICAÇÃO:
   ❌ RUIM: "Taro cortou a fruta em 4 pedaços" (não ensina o que é fração)
   ✅ BOM: "Taro explicou: 'Veja, quando eu corto essa fruta em 4 partes iguais, cada parte é uma FRAÇÃO. Podemos chamar de um quarto, e escrever assim: 1/4. O número de baixo (4) mostra em quantas partes dividimos, e o número de cima (1) mostra quantas partes estamos pegando!'"

4. SEÇÃO "O QUE APRENDEMOS":
   - Resuma em 4-6 linhas OS CONCEITOS PRINCIPAIS que foram ensinados
   - Use uma linguagem clara e direta
   - Certifique-se de que uma criança entenda exatamente o que aprendeu

5. PERGUNTAS - A criança vai RESPONDER essas perguntas por escrito:
   ⚠️ IMPORTANTE: Separe em 2 tipos DISTINTOS:
   
   📖 PRIMEIRAS 5 PERGUNTAS: Interpretação de texto (sobre a HISTÓRIA)
   - Quem são os personagens?
   - O que aconteceu na história?
   - Como os personagens se sentiram?
   - Qual foi o problema/conflito?
   - Como a história terminou?
   
   📚 ÚLTIMAS 5 PERGUNTAS: Sobre o CONCEITO ensinado
   - Explicar o que aprendeu sobre "${theme}"
   - Como funciona/o que significa "${theme}"?
   - Onde podemos ver/usar "${theme}" no dia a dia?
   - Dar exemplos práticos do conceito
   - Aplicar o conhecimento em situações novas

FORMATO DE RESPOSTA OBRIGATÓRIO:
===HISTÓRIA===
[escreva aqui a história educativa completa que ENSINA "${theme}"]

===APRENDIZADO===
[resuma em 4-6 linhas O QUE a criança aprendeu sobre "${theme}"]

===PERGUNTAS===
1. [INTERPRETAÇÃO] pergunta sobre personagem/evento da história
2. [INTERPRETAÇÃO] pergunta sobre o que aconteceu na história
3. [INTERPRETAÇÃO] pergunta sobre sentimentos/emoções dos personagens
4. [INTERPRETAÇÃO] pergunta sobre o problema ou conflito
5. [INTERPRETAÇÃO] pergunta sobre como a história terminou
6. [CONCEITO] pergunta pedindo para explicar o que é "${theme}"
7. [CONCEITO] pergunta sobre como "${theme}" funciona
8. [CONCEITO] pergunta sobre onde vemos "${theme}" no dia a dia
9. [CONCEITO] pergunta pedindo exemplo prático do conceito
10. [CONCEITO] pergunta de aplicação do conhecimento em nova situação

⚠️ LEMBRE-SE: 
- A criança de ${age} anos vai ESCREVER as respostas, então use linguagem clara e apropriada
- As 5 primeiras são sobre a HISTÓRIA, as 5 últimas sobre o CONCEITO
- Não deixe a história chata - torne-a envolvente e adequada à idade!`;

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

export async function generateWordDefinition(word: string, age: number): Promise<string> {
  const prompt = `Você é um dicionário infantil.

PALAVRA: "${word}"
IDADE DA CRIANÇA: ${age} anos

INSTRUÇÕES:
- Explique o significado da palavra "${word}" de forma MUITO SIMPLES e clara para uma criança de ${age} anos
- Use exemplos do dia a dia que a criança conheça
- Máximo 2-3 frases curtas
- Use linguagem apropriada para a idade

Responda APENAS com a definição, sem introduções ou formatação extra.`;

  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "Você é um dicionário educativo para crianças. Sempre explique palavras de forma simples e clara."
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      max_tokens: 200,
    });

    return completion.choices[0]?.message?.content?.trim() || "Definição não disponível";
  } catch (error: any) {
    console.error("Erro ao gerar definição:", error);
    throw new Error(`Falha ao gerar definição: ${error.message}`);
  }
}

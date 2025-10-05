import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { BookOpen, X, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { StoryWord, StoryAnswers } from "@shared/schema";

interface InteractiveStoryProps {
  storyId: string;
  story: string;
  learning: string;
  questions: string[];
}

export default function InteractiveStory({ storyId, story, learning, questions }: InteractiveStoryProps) {
  const { toast } = useToast();
  const [selectedWords, setSelectedWords] = useState<Set<string>>(new Set());
  const [answers, setAnswers] = useState<string[]>(Array(10).fill(""));
  const [showDictionary, setShowDictionary] = useState(false);

  // Fetch saved words
  const { data: savedWords = [] } = useQuery<StoryWord[]>({
    queryKey: [`/api/stories/${storyId}/words`],
  });

  // Fetch saved answers
  const { data: savedAnswers } = useQuery<StoryAnswers | null>({
    queryKey: [`/api/stories/${storyId}/answers`],
  });

  // Save word mutation
  const saveWordMutation = useMutation({
    mutationFn: async (word: string) => {
      return await apiRequest(`/api/stories/${storyId}/words`, "POST", { word });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/stories/${storyId}/words`] });
      toast({
        title: "Palavra adicionada!",
        description: "A definição foi salva no seu dicionário",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete word mutation
  const deleteWordMutation = useMutation({
    mutationFn: async (wordId: string) => {
      return await apiRequest(`/api/stories/${storyId}/words/${wordId}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/stories/${storyId}/words`] });
    },
  });

  // Save answers mutation
  const saveAnswersMutation = useMutation({
    mutationFn: async (answersData: string[]) => {
      return await apiRequest(`/api/stories/${storyId}/answers`, "POST", { answers: answersData });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/stories/${storyId}/answers`] });
      toast({
        title: "Respostas salvas!",
        description: "Suas respostas foram guardadas com sucesso",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao salvar",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleWordClick = (word: string) => {
    const cleanWord = word.toLowerCase().replace(/[^a-záàâãéèêíïóôõöúçñ]/g, "");
    if (cleanWord.length < 3) return;
    
    const newSelected = new Set(selectedWords);
    if (newSelected.has(cleanWord)) {
      newSelected.delete(cleanWord);
    } else {
      newSelected.add(cleanWord);
      saveWordMutation.mutate(cleanWord);
    }
    setSelectedWords(newSelected);
  };

  const renderClickableStory = () => {
    const words = story.split(/(\s+)/);
    return (
      <div className="text-lg md:text-xl leading-relaxed">
        {words.map((word, index) => {
          const cleanWord = word.toLowerCase().replace(/[^a-záàâãéèêíïóôõöúçñ]/g, "");
          const isSelected = savedWords.some(w => w.word === cleanWord);
          const isWord = cleanWord.length >= 3;
          
          if (!isWord) {
            return <span key={index}>{word}</span>;
          }
          
          return (
            <span
              key={index}
              onClick={() => handleWordClick(word)}
              className={`cursor-pointer hover:bg-primary/20 rounded px-1 transition-colors ${
                isSelected ? 'bg-primary/30 font-semibold' : ''
              }`}
              data-testid={`word-${cleanWord}`}
            >
              {word}
            </span>
          );
        })}
      </div>
    );
  };

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSaveAnswers = () => {
    saveAnswersMutation.mutate(answers);
  };

  // Load saved answers when component mounts
  if (savedAnswers && answers.every(a => a === "")) {
    setAnswers(savedAnswers.answers);
  }

  return (
    <div className="space-y-8">
      {/* Story */}
      <Card className="p-6 md:p-8" data-testid="card-interactive-story">
        <div className="mb-4">
          <p className="text-sm text-muted-foreground italic">
            💡 Dica: Clique nas palavras que você não conhece para criar seu dicionário!
          </p>
        </div>
        <div className="prose prose-lg max-w-none">
          {renderClickableStory()}
        </div>
      </Card>

      {/* Learning Section */}
      <Card className="p-6 md:p-8 bg-primary/5 border-primary/20">
        <h3 className="text-2xl font-display font-bold text-foreground mb-4 flex items-center gap-2">
          <span>💡</span> O que aprendemos
        </h3>
        <p className="text-lg text-foreground leading-relaxed">
          {learning}
        </p>
      </Card>

      {/* Questions */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-display font-bold text-foreground">
            ❓ Perguntas para você responder
          </h3>
          <Button 
            onClick={handleSaveAnswers}
            disabled={saveAnswersMutation.isPending}
            data-testid="button-save-answers"
          >
            <Save className="w-4 h-4 mr-2" />
            Salvar Respostas
          </Button>
        </div>

        <div className="grid gap-4">
          {questions.slice(0, 5).map((question, index) => (
            <Card key={index} className="p-4">
              <div className="mb-2">
                <Badge variant="outline" className="mb-2">
                  📖 Interpretação de Texto
                </Badge>
                <p className="font-semibold text-foreground">
                  {index + 1}. {question}
                </p>
              </div>
              <Textarea
                value={answers[index]}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                placeholder="Digite sua resposta aqui..."
                className="min-h-[80px]"
                data-testid={`input-answer-${index + 1}`}
              />
            </Card>
          ))}

          {questions.slice(5, 10).map((question, index) => (
            <Card key={index + 5} className="p-4">
              <div className="mb-2">
                <Badge variant="outline" className="mb-2 bg-primary/10">
                  📚 Sobre o Conceito
                </Badge>
                <p className="font-semibold text-foreground">
                  {index + 6}. {question}
                </p>
              </div>
              <Textarea
                value={answers[index + 5]}
                onChange={(e) => handleAnswerChange(index + 5, e.target.value)}
                placeholder="Digite sua resposta aqui..."
                className="min-h-[80px]"
                data-testid={`input-answer-${index + 6}`}
              />
            </Card>
          ))}
        </div>
      </div>

      {/* Dictionary */}
      {savedWords.length > 0 && (
        <Card className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
              <BookOpen className="w-6 h-6" />
              Meu Dicionário ({savedWords.length} palavras)
            </h3>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            {savedWords.map((wordData) => (
              <Card key={wordData.id} className="p-4 hover-elevate">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-primary mb-2">
                      {wordData.word}
                    </h4>
                    <p className="text-muted-foreground">
                      {wordData.definition}
                    </p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => deleteWordMutation.mutate(wordData.id)}
                    data-testid={`button-delete-word-${wordData.word}`}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

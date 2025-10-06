import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { BookOpen, X, CheckCircle, Circle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Checkbox } from "./ui/checkbox";
import type { StoryWord, StoryAnswers } from "@shared/schema";

interface InteractiveStoryProps {
  storyId: string;
  story: string;
  learning: string;
  questions: string[];
  titleColor: string;
  navbarColorHex: string;
  imageUrl?: string | null;
  imageCaption?: string | null;
  theme: string;
}

export default function InteractiveStory({
  storyId,
  story,
  learning,
  questions,
  titleColor,
  navbarColorHex,
  imageUrl,
  imageCaption,
  theme,
}: InteractiveStoryProps) {
  const { toast } = useToast();
  const [selectedWords, setSelectedWords] = useState<Set<string>>(new Set());
  const [answers, setAnswers] = useState<string[]>(Array(10).fill(""));
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [completedQuestions, setCompletedQuestions] = useState<Set<number>>(
    new Set(),
  );
  const [showTipDialog, setShowTipDialog] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  // Check if user wants to see the tip dialog
  useEffect(() => {
    const hideTip = localStorage.getItem("hideTipDialog");
    if (!hideTip) {
      setShowTipDialog(true);
    }
  }, []);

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
      return await apiRequest(`/api/stories/${storyId}/words`, "POST", {
        word,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`/api/stories/${storyId}/words`],
      });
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
      return await apiRequest(
        `/api/stories/${storyId}/words/${wordId}`,
        "DELETE",
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`/api/stories/${storyId}/words`],
      });
    },
  });

  // Save answers mutation
  const saveAnswersMutation = useMutation({
    mutationFn: async (answersData: string[]) => {
      return await apiRequest(`/api/stories/${storyId}/answers`, "POST", {
        answers: answersData,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`/api/stories/${storyId}/answers`],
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
          const cleanWord = word
            .toLowerCase()
            .replace(/[^a-záàâãéèêíïóôõöúçñ]/g, "");
          const isSelected = savedWords.some((w) => w.word === cleanWord);
          const isWord = cleanWord.length >= 3;

          if (!isWord) {
            return <span key={index}>{word}</span>;
          }

          return (
            <span
              key={index}
              onClick={() => handleWordClick(word)}
              className={`cursor-pointer hover:bg-primary/20 rounded px-1 transition-all duration-100 ${
                isSelected ? "bg-primary/30 font-semibold" : ""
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

  const handleSubmitAnswer = () => {
    const currentAnswer = answers[currentQuestionIndex];

    if (currentAnswer.trim().length < 5) {
      toast({
        title: "Resposta muito curta",
        description: "Por favor, escreva uma resposta mais completa",
        variant: "destructive",
      });
      return;
    }

    const newCompleted = new Set(completedQuestions);
    newCompleted.add(currentQuestionIndex);
    setCompletedQuestions(newCompleted);

    saveAnswersMutation.mutate(answers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      toast({
        title: "Resposta registrada!",
        description: "Vamos para a próxima pergunta",
      });
    } else {
      toast({
        title: "Parabéns!",
        description: "Você completou todas as perguntas!",
      });
    }
  };

  const handleSelectQuestion = (index: number) => {
    if (completedQuestions.has(index) || index === 0) {
      setCurrentQuestionIndex(index);
    }
  };

  // Load saved answers when component mounts
  useEffect(() => {
    if (savedAnswers && answers.every((a) => a === "")) {
      setAnswers(savedAnswers.answers);
      const completed = new Set<number>();
      savedAnswers.answers.forEach((answer, index) => {
        if (answer.trim().length >= 5) {
          completed.add(index);
        }
      });
      setCompletedQuestions(completed);

      const firstIncomplete = savedAnswers.answers.findIndex(
        (a, i) => a.trim().length < 5,
      );
      if (firstIncomplete !== -1) {
        setCurrentQuestionIndex(firstIncomplete);
      } else if (savedAnswers.answers.every((a) => a.trim().length >= 5)) {
        setCurrentQuestionIndex(questions.length - 1);
      }
    }
  }, [savedAnswers]);

  const handleCloseTipDialog = () => {
    if (dontShowAgain) {
      localStorage.setItem("hideTipDialog", "true");
    }
    setShowTipDialog(false);
  };

  const allQuestionsCompleted = completedQuestions.size === questions.length;

  return (
    <div className="space-y-8">
      {/* Tip Dialog */}
      <AlertDialog open={showTipDialog} onOpenChange={setShowTipDialog}>
        <AlertDialogContent data-testid="dialog-tip">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Dica Importante!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              Clique nas palavras que você não conhece para criar seu dicionário pessoal!
              As definições serão salvas automaticamente para você revisar depois.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex items-center gap-2 py-2">
            <Checkbox
              id="dont-show"
              checked={dontShowAgain}
              onCheckedChange={(checked) => setDontShowAgain(checked as boolean)}
              data-testid="checkbox-dont-show"
            />
            <label
              htmlFor="dont-show"
              className="text-sm text-muted-foreground cursor-pointer"
            >
              Não mostrar esta dica novamente
            </label>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={handleCloseTipDialog} data-testid="button-close-tip">
              Entendi!
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Story */}
      <Card className="p-6 md:p-8" data-testid="card-interactive-story">
        {/* Story Image with Caption */}
        {imageUrl && (
          <div className="mb-6">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img 
                src={imageUrl} 
                alt={`Ilustração da história: ${theme}`}
                className="w-full h-auto object-cover"
                data-testid="story-image"
              />
            </div>
            <p className="text-sm text-muted-foreground italic mt-3 text-center" data-testid="image-caption">
              {imageCaption || `Ilustração representando o momento principal da história sobre ${theme}`}
            </p>
          </div>
        )}
        
        <div className="prose prose-lg max-w-none">
          {renderClickableStory()}
        </div>
      </Card>

      {/* Learning Section - Below Story */}
      <Card className="p-6 md:p-8 bg-primary/5 border-primary/20">
        <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
          <BookOpen className="w-6 h-6" />
          O que aprendemos
        </h3>
        <p className="text-lg text-foreground leading-relaxed" style={{ color: titleColor }} data-testid="text-learning">
          {learning}
        </p>
      </Card>

      {/* Dictionary */}
      {savedWords.length > 0 && (
        <Card className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-display font-bold flex items-center gap-2" style={{ color: titleColor }}>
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
                    <p className="text-muted-foreground ">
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

      {/* Questions - One at a time */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-display font-bold text-white">
            Perguntas para você responder
          </h3>
          {allQuestionsCompleted && (
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold">Todas completas!</span>
            </div>
          )}
        </div>

        {/* Question progress indicators */}
        <div className="flex flex-wrap gap-2">
          {questions.map((_, index) => {
            const isActive = currentQuestionIndex === index;
            const isCompleted = completedQuestions.has(index);
            const isDisabled = !isCompleted && index !== 0 && !completedQuestions.has(index - 1);
            
            let buttonStyle: React.CSSProperties = {};
            let buttonClass = "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all";
            
            if (isDisabled) {
              buttonClass += " bg-muted text-muted-foreground cursor-not-allowed";
            } else if (isCompleted) {
              buttonClass += " bg-green-700 text-white hover-elevate cursor-pointer";
            } else if (isActive) {
              // Active button - with ring
              buttonClass += " text-white ring-2 ring-offset-2 ring-offset-background cursor-pointer";
              buttonStyle.backgroundColor = navbarColorHex;
            } else {
              // Inactive but available - same appearance, will differentiate with subtle scale on hover
              buttonClass += " text-white hover:scale-105 cursor-pointer";
              buttonStyle.backgroundColor = navbarColorHex;
            }
            
            return (
              <button
                key={index}
                onClick={() => handleSelectQuestion(index)}
                disabled={isDisabled}
                className={buttonClass}
                style={buttonStyle}
                data-testid={`question-indicator-${index + 1}`}
              >
                {isCompleted ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Current Question */}
        <Card className="p-6 bg-white dark:bg-card">
          <div className="space-y-4">
            <p className="font-semibold text-lg text-foreground">
              Pergunta {currentQuestionIndex + 1} de {questions.length}
            </p>
            <p className="text-xl font-display" style={{ color: titleColor }}>
              {questions[currentQuestionIndex]}
            </p>

            <Textarea
              value={answers[currentQuestionIndex]}
              onChange={(e) =>
                handleAnswerChange(currentQuestionIndex, e.target.value)
              }
              placeholder="Digite sua resposta aqui..."
              className="min-h-[120px] text-lg"
              data-testid={`input-answer-${currentQuestionIndex + 1}`}
            />

            <div className="flex justify-end">
              <Button
                onClick={handleSubmitAnswer}
                disabled={saveAnswersMutation.isPending}
                size="lg"
                className="text-white"
                style={{ backgroundColor: navbarColorHex }}
                data-testid="button-submit-answer"
              >
                {currentQuestionIndex === questions.length - 1
                  ? "Finalizar"
                  : "Próxima"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </Card>

        {allQuestionsCompleted && (
          <Card className="p-6 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
              <div>
                <h4 className="font-bold text-lg text-green-900 dark:text-green-100">
                  Excelente trabalho!
                </h4>
                <p className="text-green-700 dark:text-green-300">
                  Você completou todas as perguntas. Continue assim! 🌟
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

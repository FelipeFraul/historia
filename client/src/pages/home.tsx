import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Onboarding, Story } from "@shared/schema";
import Header from "@/components/Header";
import GenreSelector, { Genre } from "@/components/GenreSelector";
import ThemeInput from "@/components/ThemeInput";
import StoryDisplay from "@/components/StoryDisplay";
import LearningSection from "@/components/LearningSection";
import QuestionCard from "@/components/QuestionCard";
import StarRating from "@/components/StarRating";
import HistoryModal, { StoryHistory } from "@/components/HistoryModal";
import OnboardingQuestionnaire from "@/components/OnboardingQuestionnaire";

interface OnboardingData {
  childName: string;
  age: string;
  favoriteSubjects: string[];
  readingLevel: string;
}

export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [theme, setTheme] = useState("");
  const [currentStory, setCurrentStory] = useState<Story | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  // Fetch onboarding data
  const { data: onboarding, isLoading: onboardingLoading } = useQuery<Onboarding>({
    queryKey: ["/api/onboarding"],
    retry: false,
  });

  // Fetch stories history
  const { data: stories = [] } = useQuery<Story[]>({
    queryKey: ["/api/stories"],
    enabled: !!onboarding,
  });

  // Save onboarding mutation
  const saveOnboardingMutation = useMutation({
    mutationFn: async (data: OnboardingData) => {
      return await apiRequest("/api/onboarding", {
        method: "POST",
        body: JSON.stringify({
          childName: data.childName,
          age: parseInt(data.age),
          favoriteSubjects: data.favoriteSubjects,
          readingLevel: data.readingLevel,
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/onboarding"] });
      toast({
        title: "Perfil salvo!",
        description: "Agora você pode começar a criar histórias",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Não autorizado",
          description: "Fazendo login novamente...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erro ao salvar",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Generate story mutation
  const generateStoryMutation = useMutation({
    mutationFn: async (data: { theme: string; genre: string }) => {
      return await apiRequest("/api/stories/generate", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: (story: Story) => {
      setCurrentStory(story);
      queryClient.invalidateQueries({ queryKey: ["/api/stories"] });
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      toast({
        title: "História criada!",
        description: "Sua história mágica está pronta",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Não autorizado",
          description: "Fazendo login novamente...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erro ao gerar história",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update rating mutation
  const updateRatingMutation = useMutation({
    mutationFn: async ({ id, rating }: { id: string; rating: number }) => {
      return await apiRequest(`/api/stories/${id}/rating`, {
        method: "PATCH",
        body: JSON.stringify({ rating }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stories"] });
      toast({
        title: "Avaliação salva!",
        description: "Obrigado pelo feedback",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Não autorizado",
          description: "Fazendo login novamente...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erro ao salvar avaliação",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleGenerateStory = () => {
    if (!selectedGenre || !theme.trim()) return;
    generateStoryMutation.mutate({ theme, genre: selectedGenre });
  };

  const handleNewStory = () => {
    setCurrentStory(null);
    setTheme("");
    setSelectedGenre(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectFromHistory = (id: string) => {
    const story = stories.find(s => s.id === id);
    if (story) {
      setCurrentStory(story);
      setTheme(story.theme);
      setSelectedGenre(story.genre as Genre);
      setHistoryOpen(false);
    }
  };

  const handleLogout = () => {
    window.location.href = '/api/logout';
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    saveOnboardingMutation.mutate(data);
  };

  const handleRatingChange = (rating: number) => {
    if (currentStory) {
      updateRatingMutation.mutate({ id: currentStory.id, rating });
    }
  };

  // Convert stories to history format
  const history: StoryHistory[] = stories.map(story => ({
    id: story.id,
    theme: story.theme,
    genre: story.genre as Genre,
    rating: story.rating || 0,
    date: new Date(story.createdAt).toLocaleDateString('pt-BR'),
  }));

  if (onboardingLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-500">Carregando...</div>
      </div>
    );
  }

  if (!onboarding) {
    return <OnboardingQuestionnaire onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onHistoryClick={() => setHistoryOpen(true)}
        onNewStory={handleNewStory}
        hasStory={!!currentStory}
        childName={onboarding.childName}
        onLogout={handleLogout}
      />
      
      <main className="container mx-auto px-4 md:px-6 py-8 md:py-12 space-y-8 md:space-y-12">
        {!currentStory ? (
          <>
            <section className="max-w-6xl mx-auto">
              <div className="text-center mb-8 md:mb-12">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
                  Olá, {onboarding.childName}! 📚✨
                </h2>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Escolha um gênero, digite um tema e veja a mágica acontecer!
                </p>
              </div>

              <GenreSelector 
                selectedGenre={selectedGenre}
                onSelectGenre={setSelectedGenre}
              />
            </section>

            {selectedGenre && (
              <section className="max-w-3xl mx-auto">
                <ThemeInput
                  theme={theme}
                  onThemeChange={setTheme}
                  onSubmit={handleGenerateStory}
                  isGenerating={generateStoryMutation.isPending}
                />
              </section>
            )}
          </>
        ) : (
          <>
            <section className="max-w-3xl mx-auto">
              <StoryDisplay 
                story={currentStory.story}
                theme={currentStory.theme}
                genre={currentStory.genre as Genre}
              />
            </section>

            <section className="max-w-3xl mx-auto">
              <LearningSection learning={currentStory.learning} />
            </section>

            <section className="max-w-4xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6 text-center">
                ❓ Perguntas para refletir
              </h3>
              <div className="space-y-4">
                {currentStory.questions.map((question, index) => (
                  <QuestionCard 
                    key={index}
                    question={question}
                    number={index + 1}
                  />
                ))}
              </div>
            </section>

            <section className="max-w-2xl mx-auto">
              <StarRating 
                rating={currentStory.rating || 0}
                onRatingChange={handleRatingChange}
              />
            </section>
          </>
        )}
      </main>

      <HistoryModal 
        open={historyOpen}
        onOpenChange={setHistoryOpen}
        history={history}
        onSelectStory={handleSelectFromHistory}
      />
    </div>
  );
}

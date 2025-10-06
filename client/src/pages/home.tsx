import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Onboarding, Story } from "@shared/schema";
import Header from "@/components/Header";
import GenreSelector, { Genre } from "@/components/GenreSelector";
import ThemeInput from "@/components/ThemeInput";
import InteractiveStory from "@/components/InteractiveStory";
import StarRating from "@/components/StarRating";
import HistoryModal, { StoryHistory } from "@/components/HistoryModal";
import OnboardingQuestionnaire from "@/components/OnboardingQuestionnaire";

interface OnboardingData {
  childName: string;
  childEmail: string;
  age: string;
  favoriteSubjects: string[];
  readingLevel: string;
  parentEmail1: string;
  parentEmail2: string;
}

export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [theme, setTheme] = useState("");
  const [currentStory, setCurrentStory] = useState<Story | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  const { data: onboarding, isLoading: onboardingLoading } = useQuery<Onboarding>({
    queryKey: ["/api/onboarding"],
    retry: false,
  });

  const { data: stories = [] } = useQuery<Story[]>({
    queryKey: ["/api/stories"],
    enabled: !!onboarding,
  });

  const saveOnboardingMutation = useMutation({
    mutationFn: async (data: OnboardingData) => {
      return await apiRequest("/api/onboarding", "POST", {
        childName: data.childName,
        childEmail: data.childEmail,
        age: parseInt(data.age),
        favoriteSubjects: data.favoriteSubjects,
        readingLevel: data.readingLevel,
        parentEmail1: data.parentEmail1,
        parentEmail2: data.parentEmail2,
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

  const generateStoryMutation = useMutation({
    mutationFn: async (data: { theme: string; genre: string }) => {
      return await apiRequest("/api/stories/generate", "POST", data);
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

  const updateRatingMutation = useMutation({
    mutationFn: async ({ id, rating }: { id: string; rating: number }) => {
      return await apiRequest(`/api/stories/${id}/rating`, "PATCH", { rating });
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

  const history: StoryHistory[] = stories.map(story => ({
    id: story.id,
    theme: story.theme,
    genre: story.genre as Genre,
    rating: story.rating || 0,
    date: new Date(story.createdAt).toLocaleDateString('pt-BR'),
  }));

  if (onboardingLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50">
        <div
          className="text-2xl text-purple-600 font-semibold"
          style={{ fontFamily: "Nunito, sans-serif" }}
        >
          Carregando...
        </div>
      </div>
    );
  };

  if (!onboarding) {
    return <OnboardingQuestionnaire onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-orange-50">
      <Header 
        onHistoryClick={() => setHistoryOpen(true)}
        onNewStory={handleNewStory}
        hasStory={!!currentStory}
        childName={onboarding!.childName}
        onLogout={handleLogout}
      />
      
      <main className="container mx-auto px-4 md:px-6 py-8 md:py-12 space-y-8 md:space-y-12">
        {!currentStory ? (
          <>
            <section className="max-w-6xl mx-auto">
              <div className="text-center mb-8 md:mb-12">
                <h2
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4"
                  style={{ fontFamily: "Fredoka, sans-serif" }}
                >
                  Olá, {onboarding!.childName}! 📚✨
                </h2>
                <p
                  className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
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
            <section className="max-w-4xl mx-auto">
              <InteractiveStory 
                storyId={currentStory.id}
                story={currentStory.story}
                learning={currentStory.learning}
                questions={currentStory.questions}
              />
            </section>

            <section className="max-w-2xl mx-auto mt-8">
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

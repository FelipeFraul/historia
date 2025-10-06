import { useState, useCallback, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useRandomColor } from "@/hooks/useRandomColor";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Onboarding, Story } from "@shared/schema";
import Header from "@/components/Header";
import GenreSelector, { Genre } from "@/components/GenreSelector";
import ThemeInput from "@/components/ThemeInput";
import InteractiveStory from "@/components/InteractiveStory";
import StarRating from "@/components/StarRating";
import StoryHeader from "@/components/StoryHeader";
import HistoryModal, { StoryHistory } from "@/components/HistoryModal";
import OnboardingQuestionnaire from "@/components/OnboardingQuestionnaire";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Sparkles, ChevronRight, Quote, Star, Lightbulb } from "lucide-react";
import {
  Compass,
  Rocket,
  Search,
  Smile,
  Dog,
  Home as HomeIcon,
  Crown,
  BookText,
  Heart,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

interface OnboardingData {
  parentName: string;
  parentEmail: string;
  childName: string;
  childEmail: string;
  age: string;
  readingLevel: string;
  responsible1Name: string;
  responsible1Email: string;
  responsible2Name: string;
  responsible2Email: string;
}

const genreIcons: Record<Genre, typeof Compass> = {
  adventure: Compass,
  fantasy: Sparkles,
  scifi: Rocket,
  mystery: Search,
  comedy: Smile,
  fable: Dog,
  realism: HomeIcon,
  fairytale: Crown,
  manga: BookText,
  princess: Heart,
};

const genreLabels: Record<Genre, string> = {
  adventure: "Aventura",
  fantasy: "Fantasia",
  scifi: "Ficção Científica",
  mystery: "Mistério",
  comedy: "Comédia",
  fable: "Fábula",
  realism: "Realismo",
  fairytale: "Contos de Fadas",
  manga: "Mangá",
  princess: "Princesas",
};

const genreColors: Record<Genre, string> = {
  adventure: "genre-adventure",
  fantasy: "genre-fantasy",
  scifi: "genre-scifi",
  mystery: "genre-mystery",
  comedy: "genre-comedy",
  fable: "genre-fable",
  realism: "genre-realism",
  fairytale: "genre-fairytale",
  manga: "genre-manga",
  princess: "genre-princess",
};


export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const colorTheme = useRandomColor();
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [theme, setTheme] = useState("");
  const [currentStory, setCurrentStory] = useState<Story | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [showAllGenres, setShowAllGenres] = useState(false);
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
  });

  const { data: onboarding, isLoading: onboardingLoading } =
    useQuery<Onboarding>({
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
        parentName: data.parentName,
        parentEmail: data.parentEmail,
        childName: data.childName,
        childEmail: data.childEmail.trim() || null,
        age: data.age ? parseInt(data.age) : null,
        readingLevel: data.readingLevel,
        responsible1Name: data.responsible1Name.trim() || null,
        responsible1Email: data.responsible1Email.trim() || null,
        responsible2Name: data.responsible2Name.trim() || null,
        responsible2Email: data.responsible2Email.trim() || null,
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
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectFromHistory = (id: string) => {
    const story = stories.find((s) => s.id === id);
    if (story) {
      setCurrentStory(story);
      setTheme(story.theme);
      setSelectedGenre(story.genre as Genre);
      setHistoryOpen(false);
    }
  };

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    saveOnboardingMutation.mutate(data);
  };

  const handleRatingChange = (rating: number) => {
    if (currentStory) {
      updateRatingMutation.mutate({ id: currentStory.id, rating });
    }
  };

  const history: StoryHistory[] = stories.map((story) => ({
    id: story.id,
    theme: story.theme,
    genre: story.genre as Genre,
    rating: story.rating || 0,
    date: new Date(story.createdAt).toLocaleDateString("pt-BR"),
  }));

  // Calcular os 4 gêneros mais escolhidos pela criança
  const getTopGenres = (): Genre[] => {
    const genreCounts = stories.reduce(
      (acc, story) => {
        const genre = story.genre as Genre;
        acc[genre] = (acc[genre] || 0) + 1;
        return acc;
      },
      {} as Record<Genre, number>,
    );

    const sortedGenres = Object.entries(genreCounts)
      .sort(([, a], [, b]) => b - a)
      .map(([genre]) => genre as Genre);

    // Se houver menos de 4 gêneros escolhidos, preencher com gêneros populares
    const defaultGenres: Genre[] = ["adventure", "fantasy", "scifi", "mystery"];
    const allGenres = [...sortedGenres, ...defaultGenres];
    const uniqueGenres = Array.from(new Set(allGenres));
    const topFour = uniqueGenres.slice(0, 4);

    return topFour;
  };

  const topGenres = getTopGenres();

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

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
  }

  if (!onboarding) {
    return <OnboardingQuestionnaire onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className={`min-h-screen ${colorTheme.bg}`}>
      <Header
        onHistoryClick={() => setHistoryOpen(true)}
        onNewStory={handleNewStory}
        hasStory={!!currentStory}
        childName={onboarding!.childName}
        onLogout={handleLogout}
        navbarColor={colorTheme.navbar}
      />

      <main className="container mx-auto px-4 md:px-6 py-8 md:py-12 space-y-8 md:space-y-12">
        {!currentStory ? (
          <>
            {/* Header com Badge, Título e Subtítulo */}
            <section className="max-w-6xl mx-auto">
              <div className="text-center mb-8 md:mb-12">
                <Badge
                  className="mb-4 text-sm px-4 py-1 rounded-full bg-white/20"
                  data-testid="badge-welcome"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Bem-vindo de volta!
                </Badge>
                <h2
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
                  style={{ fontFamily: "Fredoka, sans-serif" }}
                  data-testid="text-title"
                >
                  Olá, {onboarding!.childName}!
                </h2>
                <p
                  className="text-lg md:text-xl text-white max-w-2xl mx-auto"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                  data-testid="text-subtitle"
                >
                  Escolha um gênero e crie uma nova história ou reveja suas
                  criações anteriores
                </p>
              </div>

              {/* Layout 30% / 70% - Similar às histórias de exemplo */}
              <div className="grid md:grid-cols-[30%_70%] gap-6 md:gap-8">
                {/* Coluna Esquerda - Gêneros */}
                <div className="flex flex-col gap-3">
                  <h3
                    className="text-lg font-bold text-white mb-2"
                    style={{ fontFamily: "Nunito, sans-serif" }}
                  >
                    Seus Gêneros Favoritos
                  </h3>
                  {topGenres.map((genre) => {
                    const Icon = genreIcons[genre];
                    const isSelected = selectedGenre === genre;

                    return (
                      <Button
                        key={genre}
                        variant="ghost"
                        onClick={() => {
                          setSelectedGenre(genre);
                          setShowThemeModal(true);
                        }}
                        className={`w-full justify-start gap-3 h-auto py-4 px-4 ${
                          isSelected
                            ? "bg-white hover:bg-white"
                            : "bg-white/10 text-white hover:bg-white/10 hover:text-white"
                        }`}
                        style={isSelected ? { color: colorTheme.titleColor } : undefined}
                        data-testid={`button-top-genre-${genre}`}
                      >
                        <Icon className="w-5 h-5" />
                        <span
                          className="font-semibold text-base"
                          style={{ fontFamily: "Nunito, sans-serif" }}
                        >
                          {genreLabels[genre]}
                        </span>
                      </Button>
                    );
                  })}
                  <Button
                    variant="outline"
                    onClick={() => setShowAllGenres(!showAllGenres)}
                    className="w-full justify-between gap-2 h-auto py-4 px-4"
                    data-testid="button-view-more-genres"
                  >
                    <span
                      className="font-semibold text-base text-white"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Ver Mais Gêneros
                    </span>
                    <ChevronRight
                      color="#FFFFFF"
                      className={`w-5 h-5 transition-transform ${showAllGenres ? "rotate-90" : ""}`}
                    />
                  </Button>
                </div>

                {/* Coluna Direita - Histórias Geradas ou Skeleton */}
                <div>
                  <h3
                    className="text-lg font-bold text-white mb-4"
                    style={{ fontFamily: "Nunito, sans-serif" }}
                  >
                    Suas Histórias
                  </h3>
                  {stories.length === 0 ? (
                    <Card className="bg-white p-8 md:p-10 shadow-lg">
                      <div className="space-y-4">
                        <Skeleton
                          className="h-8 w-3/4"
                          data-testid="skeleton-title"
                        />
                        <Skeleton
                          className="h-4 w-1/2"
                          data-testid="skeleton-subtitle"
                        />
                        <Skeleton
                          className="h-32 w-full"
                          data-testid="skeleton-content"
                        />
                        <Skeleton
                          className="h-4 w-2/3"
                          data-testid="skeleton-footer"
                        />
                      </div>
                    </Card>
                  ) : (
                    <div>
                      {/* Carousel */}
                      <div className="overflow-hidden" ref={emblaRef}>
                        <div className="flex">
                          {stories.map((story, index) => (
                            <div
                              key={story.id}
                              className="flex-[0_0_100%] min-w-0 pr-4"
                            >
                              <Card
                                className="bg-white p-6 md:p-8 shadow-lg hover-elevate cursor-pointer relative"
                                onClick={() =>
                                  handleSelectFromHistory(story.id)
                                }
                                data-testid={`card-story-${story.id}`}
                              >
                                {/* Aspas grandes no topo esquerdo */}
                                <Quote
                                  className="absolute top-4 left-4 w-12 h-12 md:w-16 md:h-16 opacity-20"
                                  style={{
                                    color: `hsl(var(--${genreColors[story.genre as Genre]}))`,
                                  }}
                                />

                                <div className="relative z-10 pl-8 md:pl-12">
                                  <div className="flex items-start justify-between gap-4 mb-2">
                                    <h4
                                      className="text-xl md:text-2xl lg:text-3xl font-bold"
                                      style={{
                                        fontFamily: "Fredoka, sans-serif",
                                        color: `hsl(var(--${genreColors[story.genre as Genre]}))`,
                                      }}
                                      data-testid={`text-story-title-${story.id}`}
                                    >
                                      {story.theme}
                                    </h4>
                                    {index === 0 && (
                                      <Badge
                                        className="flex-shrink-0"
                                        style={{
                                          backgroundColor: `hsl(var(--${genreColors[story.genre as Genre]}) / 0.15)`,
                                          color: `hsl(var(--${genreColors[story.genre as Genre]}))`,
                                          fontFamily: "Nunito, sans-serif",
                                        }}
                                        data-testid="badge-latest"
                                      >
                                        Mais recente
                                      </Badge>
                                    )}
                                  </div>
                                  <p
                                    className="text-sm text-gray-500 mb-4"
                                    style={{ fontFamily: "Nunito, sans-serif" }}
                                    data-testid={`text-story-genre-${story.id}`}
                                  >
                                    {genreLabels[story.genre as Genre]} –{" "}
                                    {new Date(
                                      story.createdAt,
                                    ).toLocaleDateString("pt-BR")}
                                  </p>
                                  <p
                                    className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed italic mb-4"
                                    style={{ fontFamily: "Nunito, sans-serif" }}
                                    data-testid={`text-story-preview-${story.id}`}
                                  >
                                    "{story.story.substring(0, 150)}..."
                                  </p>

                                  {/* Estrelas de rating */}
                                  {story.rating && story.rating > 0 && (
                                    <div
                                      className="flex items-center gap-1"
                                      data-testid={`rating-${story.id}`}
                                    >
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                          key={star}
                                          className={`w-5 h-5 ${
                                            star <= (story.rating || 0)
                                              ? "fill-yellow-400 text-yellow-400"
                                              : "fill-gray-200 text-gray-200"
                                          }`}
                                        />
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </Card>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Pagination dots */}
                      {stories.length > 1 && (
                        <div
                          className="flex justify-center gap-2 mt-6"
                          data-testid="pagination-dots"
                        >
                          {stories.map((_, index) => (
                            <button
                              key={index}
                              className={`w-3 h-3 rounded-full transition-all ${
                                index === selectedIndex
                                  ? "bg-white scale-125"
                                  : "bg-white/50 hover:bg-white/75"
                              }`}
                              onClick={() => emblaApi?.scrollTo(index)}
                              data-testid={`dot-${index}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Modal de todos os gêneros */}
              <Dialog open={showAllGenres} onOpenChange={setShowAllGenres}>
                <DialogContent 
                  className={`max-w-2xl border-0 p-8 rounded-3xl ${colorTheme.bg}`}
                  data-testid="dialog-all-genres"
                >
                  <DialogTitle className="sr-only">
                    Escolha seu gênero favorito
                  </DialogTitle>
                  <DialogDescription className="sr-only">
                    Selecione um gênero literário para sua história: Aventura, Fantasia, Ficção Científica, Mistério, Comédia, Fábula, Realismo, Contos de Fadas ou Mangá.
                  </DialogDescription>
                  <GenreSelector
                    selectedGenre={selectedGenre}
                    onSelectGenre={(genre) => {
                      setSelectedGenre(genre);
                      setShowAllGenres(false);
                      setShowThemeModal(true);
                    }}
                    modalMode={true}
                  />
                </DialogContent>
              </Dialog>

              {/* Modal de criação de história */}
              <Dialog open={showThemeModal} onOpenChange={setShowThemeModal}>
                <DialogContent 
                  className={`max-w-2xl border-0 p-8 rounded-3xl ${colorTheme.bg}`}
                  data-testid="dialog-theme-input"
                >
                  <DialogTitle className="text-2xl font-bold text-white text-center mb-6" style={{ fontFamily: "Fredoka, sans-serif" }}>
                    Sobre o que você quer aprender hoje?
                  </DialogTitle>
                  <DialogDescription className="sr-only">
                    Digite o tema ou assunto da sua história e clique em Criar História Mágica
                  </DialogDescription>
                  <div className="space-y-4">
                    <div className="relative">
                      <Lightbulb className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-white" />
                      <Input
                        type="text"
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        placeholder="Ex: A importância da água para os seres vivos"
                        data-testid="input-theme"
                        className="h-16 md:h-20 pl-14 pr-4 text-lg md:text-xl rounded-2xl border-2 border-white/30 bg-white text-gray-900 placeholder:text-gray-500 focus:border-white focus:ring-2 focus:ring-white/50"
                        style={{ fontFamily: "Nunito, sans-serif" }}
                        disabled={generateStoryMutation.isPending}
                      />
                    </div>
                    <Button
                      onClick={() => {
                        if (theme.trim()) {
                          handleGenerateStory();
                          setShowThemeModal(false);
                        }
                      }}
                      disabled={!theme.trim() || generateStoryMutation.isPending}
                      data-testid="button-create-story"
                      className="w-full h-14 md:h-16 text-lg md:text-xl font-bold rounded-full bg-white text-purple-700 hover:bg-white/90 shadow-lg"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      {generateStoryMutation.isPending ? (
                        "Criando sua história mágica..."
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5 mr-2" />
                          Criar História Mágica
                        </>
                      )}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </section>
          </>
        ) : (
          <>
            {/* Story Header with Title, Genre, Subject, Rating */}
            <section className="max-w-4xl mx-auto mb-8">
              <StoryHeader
                theme={currentStory.theme}
                genre={currentStory.genre}
                subject={currentStory.subject}
                storyExcerpt={currentStory.story.split(/[.!?]/)[0] + "."}
                rating={currentStory.rating || 0}
                onRatingChange={handleRatingChange}
                titleColor={colorTheme.titleColor}
              />
            </section>

            {/* Interactive Story Content */}
            <section className="max-w-4xl mx-auto">
              <InteractiveStory
                storyId={currentStory.id}
                story={currentStory.story}
                learning={currentStory.learning}
                questions={currentStory.questions}
                titleColor={colorTheme.titleColor}
                navbarColorHex={colorTheme.navbarColorHex}
                imageUrl={currentStory.imageUrl}
                imageCaption={currentStory.imageCaption}
                theme={currentStory.theme}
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
        titleColor={colorTheme.titleColor}
        backgroundClass={colorTheme.bg}
      />
    </div>
  );
}

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import GenreSelector, { Genre } from "@/components/GenreSelector";
import ThemeInput from "@/components/ThemeInput";
import StoryDisplay from "@/components/StoryDisplay";
import LearningSection from "@/components/LearningSection";
import QuestionCard from "@/components/QuestionCard";
import StarRating from "@/components/StarRating";
import HistoryModal, { StoryHistory } from "@/components/HistoryModal";
import LoginPage from "@/components/LoginPage";
import OnboardingQuestionnaire from "@/components/OnboardingQuestionnaire";

//todo: remove mock functionality
const mockStoryData = {
  story: `Era uma vez, em um reino muito distante, uma pequena fada chamada Luna. Ela tinha um problema: suas asas brilhavam tanto que ela não conseguia dormir à noite!

"O que vou fazer?" suspirou Luna, olhando para suas asas cintilantes.

Um dia, ela conheceu o sábio coelho Bento, que lhe disse: "Luna, sua luz é especial! Em vez de escondê-la, use-a para ajudar os outros."

Luna pensou bem e teve uma ideia incrível. Todas as noites, ela voava pela floresta iluminando o caminho para os animais que precisavam voltar para casa no escuro.

"Obrigado, Luna!" diziam os animais. "Sua luz nos guia com segurança!"

E assim, Luna descobriu que o que ela achava um problema era na verdade seu maior dom! Ela aprendeu que ser diferente não é ruim, e que podemos usar nossas características únicas para fazer o bem.`,
  learning: "Aprendemos que características que parecem diferentes ou difíceis podem ser nossos maiores talentos. Em vez de esconder o que nos torna únicos, devemos encontrar maneiras de usar isso para ajudar os outros e fazer o bem.",
  questions: [
    "Qual era o problema da fada Luna no início da história?",
    "Quem ajudou Luna a entender seu dom especial?",
    "Como você se sentiria se tivesse asas que brilham no escuro?",
    "O que Luna fez para transformar seu 'problema' em algo bom?",
    "Quem Luna ajudou com sua luz especial?",
    "Por que é importante aceitar nossas diferenças?",
    "Você tem alguma característica especial que pode usar para ajudar outros?",
    "Como os animais se sentiram quando Luna os ajudou?",
    "O que teria acontecido se Luna tivesse escondido sua luz?",
    "Qual é a mensagem mais importante dessa história para você?"
  ]
};

const mockHistory: StoryHistory[] = [
  {
    id: "1",
    theme: "A Fada que Brilhava Demais",
    genre: "fairytale",
    rating: 5,
    date: "05/10/2025"
  },
  {
    id: "2",
    theme: "O Mistério da Fotossíntese",
    genre: "mystery",
    rating: 4,
    date: "04/10/2025"
  }
];

interface OnboardingData {
  childName: string;
  age: string;
  favoriteSubjects: string[];
  readingLevel: string;
}

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [theme, setTheme] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasStory, setHasStory] = useState(false);
  const [rating, setRating] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [history] = useState<StoryHistory[]>(mockHistory);

  //todo: remove mock functionality - load from actual storage
  useEffect(() => {
    const savedOnboarding = localStorage.getItem("onboardingData");
    if (savedOnboarding) {
      setOnboardingData(JSON.parse(savedOnboarding));
      setHasCompletedOnboarding(true);
    }
  }, []);

  const handleGenerateStory = () => {
    if (!selectedGenre || !theme.trim()) return;
    
    console.log("Generating story for:", { theme, genre: selectedGenre });
    setIsGenerating(true);
    
    //todo: remove mock functionality - replace with API call
    setTimeout(() => {
      setIsGenerating(false);
      setHasStory(true);
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 2000);
  };

  const handleNewStory = () => {
    setHasStory(false);
    setTheme("");
    setRating(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectFromHistory = (id: string) => {
    console.log("Loading story from history:", id);
    //todo: remove mock functionality - load actual story
    setHasStory(true);
    setSelectedGenre("fairytale");
    setTheme("A Fada que Brilhava Demais");
    setRating(5);
  };

  const handleLogin = () => {
    console.log("Login triggered");
    //todo: remove mock functionality - implement Replit Auth
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    console.log("Logout triggered");
    setIsLoggedIn(false);
    setHasCompletedOnboarding(false);
    setOnboardingData(null);
    setHasStory(false);
    localStorage.removeItem("onboardingData");
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    console.log("Onboarding complete:", data);
    setOnboardingData(data);
    setHasCompletedOnboarding(true);
    //todo: remove mock functionality - save to backend
    localStorage.setItem("onboardingData", JSON.stringify(data));
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (!hasCompletedOnboarding) {
    return <OnboardingQuestionnaire onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onHistoryClick={() => setHistoryOpen(true)}
        onNewStory={handleNewStory}
        hasStory={hasStory}
        childName={onboardingData?.childName}
        onLogout={handleLogout}
      />
      
      <main className="container mx-auto px-4 md:px-6 py-8 md:py-12 space-y-8 md:space-y-12">
        {!hasStory ? (
          <>
            <section className="max-w-6xl mx-auto">
              <div className="text-center mb-8 md:mb-12">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
                  Olá, {onboardingData?.childName}! 📚✨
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
                  isGenerating={isGenerating}
                />
              </section>
            )}
          </>
        ) : (
          <>
            <section className="max-w-3xl mx-auto">
              <StoryDisplay 
                story={mockStoryData.story}
                theme={theme}
                genre={selectedGenre!}
              />
            </section>

            <section className="max-w-3xl mx-auto">
              <LearningSection learning={mockStoryData.learning} />
            </section>

            <section className="max-w-4xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6 text-center">
                ❓ Perguntas para refletir
              </h3>
              <div className="space-y-4">
                {mockStoryData.questions.map((question, index) => (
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
                rating={rating}
                onRatingChange={setRating}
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

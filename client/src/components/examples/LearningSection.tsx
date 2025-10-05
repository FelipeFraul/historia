import LearningSection from "../LearningSection";

export default function LearningSectionExample() {
  const mockLearning = "Aprendemos que características que parecem diferentes ou difíceis podem ser nossos maiores talentos. Em vez de esconder o que nos torna únicos, devemos encontrar maneiras de usar isso para ajudar os outros e fazer o bem.";

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <LearningSection learning={mockLearning} />
    </div>
  );
}

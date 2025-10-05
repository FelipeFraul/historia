import QuestionCard from "../QuestionCard";

export default function QuestionCardExample() {
  const mockQuestions = [
    "Qual era o problema da fada Luna no início da história?",
    "Quem ajudou Luna a entender seu dom especial?",
    "Como você se sentiria se tivesse asas que brilham no escuro?",
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      {mockQuestions.map((q, i) => (
        <QuestionCard key={i} question={q} number={i + 1} />
      ))}
    </div>
  );
}

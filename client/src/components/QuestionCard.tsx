import { Card } from "./ui/card";

interface QuestionCardProps {
  question: string;
  number: number;
}

export default function QuestionCard({ question, number }: QuestionCardProps) {
  const colors = [
    "primary",
    "genre-fantasy", 
    "accent",
    "genre-adventure",
    "genre-comedy",
    "genre-scifi",
    "genre-fable",
    "genre-mystery",
    "genre-realism",
    "genre-fairytale"
  ];
  
  const colorVar = colors[number % colors.length];
  
  return (
    <Card 
      className="p-4 md:p-6 rounded-xl hover-elevate transition-all"
      data-testid={`card-question-${number}`}
    >
      <div className="flex gap-4">
        <div 
          className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-white font-bold text-lg md:text-xl"
          style={{ backgroundColor: `hsl(var(--${colorVar}))` }}
        >
          {number}
        </div>
        <p className="flex-1 text-base md:text-lg text-foreground leading-relaxed" data-testid={`text-question-${number}`}>
          {question}
        </p>
      </div>
    </Card>
  );
}

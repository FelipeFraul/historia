import { Brain } from "lucide-react";

interface LearningSectionProps {
  learning: string;
}

export default function LearningSection({ learning }: LearningSectionProps) {
  return (
    <div 
      className="rounded-2xl p-6 md:p-8 border-l-4"
      style={{ 
        backgroundColor: 'hsl(var(--accent) / 0.1)',
        borderColor: 'hsl(var(--accent))'
      }}
      data-testid="section-learning"
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-accent">
          <Brain className="w-6 h-6 text-accent-foreground" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-3">
            💡 O que aprendemos com essa história
          </h3>
          <p className="text-base md:text-lg leading-relaxed text-foreground" data-testid="text-learning-content">
            {learning}
          </p>
        </div>
      </div>
    </div>
  );
}

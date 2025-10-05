import { Lightbulb } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface ThemeInputProps {
  theme: string;
  onThemeChange: (theme: string) => void;
  onSubmit: () => void;
  isGenerating: boolean;
}

export default function ThemeInput({ theme, onThemeChange, onSubmit, isGenerating }: ThemeInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (theme.trim()) {
      onSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Lightbulb className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
          <Input
            type="text"
            value={theme}
            onChange={(e) => onThemeChange(e.target.value)}
            placeholder="Sobre o que você quer aprender hoje?"
            data-testid="input-theme"
            className="h-14 md:h-16 pl-12 pr-4 text-base md:text-lg rounded-xl border-2"
            disabled={isGenerating}
          />
        </div>
        <Button
          type="submit"
          disabled={!theme.trim() || isGenerating}
          data-testid="button-create-story"
          className="h-12 md:h-14 text-base md:text-lg font-bold rounded-xl"
        >
          {isGenerating ? "Criando sua história..." : "✨ Criar História Mágica"}
        </Button>
      </div>
    </form>
  );
}

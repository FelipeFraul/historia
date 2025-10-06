import { Lightbulb, Sparkles } from "lucide-react";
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
          <Lightbulb className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-orange-500" />
          <Input
            type="text"
            value={theme}
            onChange={(e) => onThemeChange(e.target.value)}
            placeholder="Sobre o que você quer aprender hoje?"
            data-testid="input-theme"
            className="h-16 md:h-20 pl-14 pr-4 text-lg md:text-xl rounded-2xl border-2 border-gray-300 focus:border-purple-500"
            style={{ fontFamily: "Nunito, sans-serif" }}
            disabled={isGenerating}
          />
        </div>
        <Button
          type="submit"
          disabled={!theme.trim() || isGenerating}
          data-testid="button-create-story"
          className="h-14 md:h-16 text-lg md:text-xl font-bold rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg text-white"
          style={{ fontFamily: "Nunito, sans-serif" }}
        >
          {isGenerating ? (
            "Criando sua história mágica..."
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Criar História Mágica
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

import { BookOpen, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-primary/5 via-background to-accent/5">
      <Card className="w-full max-w-md p-8 md:p-12 rounded-3xl shadow-2xl text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"></div>
            <div className="relative p-6 bg-primary/10 rounded-full">
              <BookOpen className="w-16 h-16 text-primary" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
          Histórias Mágicas
        </h1>
        
        <p className="text-lg text-muted-foreground mb-8">
          Transforme qualquer tema em uma aventura educativa incrível! ✨
        </p>

        <div className="space-y-4">
          <Button
            onClick={onLogin}
            data-testid="button-login"
            className="w-full h-12 text-base font-semibold gap-2"
            size="lg"
          >
            <Sparkles className="w-5 h-5" />
            Entrar com Replit
          </Button>

          <p className="text-xs text-muted-foreground">
            Faça login para salvar suas histórias e acompanhar seu progresso
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <h3 className="font-semibold text-foreground mb-4">
            🌟 O que você vai encontrar:
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground text-left">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">✓</span>
              <span>Histórias personalizadas sobre qualquer tema</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">✓</span>
              <span>9 gêneros literários diferentes</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">✓</span>
              <span>Perguntas para reflexão e aprendizado</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">✓</span>
              <span>Histórico de todas as suas aventuras</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
}

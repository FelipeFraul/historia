import { useState } from "react";
import { useLocation } from "wouter";
import { LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await apiRequest("/api/login", "POST", { email, password });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Login realizado!",
        description: "Bem-vindo de volta!",
      });
      setLocation("/");
    } catch (error: any) {
      toast({
        title: "Erro ao fazer login",
        description: error.message || "Email ou senha incorretos",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-cyan-500 via-teal-500 to-cyan-600 overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-teal-400/30 rounded-full blur-3xl" />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 md:p-12 bg-white shadow-2xl">
          {/* Logo */}
          <div className="text-center mb-8">
            <h1
              className="text-4xl md:text-5xl font-black text-gray-800"
              style={{ fontFamily: "Fredoka, sans-serif" }}
            >
              HISTOR<span className="text-cyan-500">IA</span>
            </h1>
            <p
              className="text-gray-600 mt-2"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              Aprender com histórias feitas para você
            </p>
          </div>

          <div className="text-center mb-8">
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-800 mb-2"
              style={{ fontFamily: "Fredoka, sans-serif" }}
            >
              Entrar
            </h2>
            <p
              className="text-lg text-gray-600"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              Continue sua jornada de aprendizado
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label
                htmlFor="email"
                style={{ fontFamily: "Nunito, sans-serif" }}
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-email"
                className="h-12"
                style={{ fontFamily: "Nunito, sans-serif" }}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                style={{ fontFamily: "Nunito, sans-serif" }}
              >
                Senha
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                data-testid="input-password"
                className="h-12"
                style={{ fontFamily: "Nunito, sans-serif" }}
              />
            </div>

            <Button
              type="submit"
              className="w-full text-lg px-12 py-6 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 shadow-lg rounded-full font-bold text-white"
              size="lg"
              disabled={isLoading}
              data-testid="button-submit-login"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              <LogIn className="mr-2 w-5 h-5" />
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p
              className="text-sm text-gray-600"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              Não tem uma conta?{" "}
              <button
                onClick={() => setLocation("/signup")}
                className="text-cyan-600 font-semibold hover:text-cyan-700"
                data-testid="link-signup"
              >
                Cadastre-se
              </button>
            </p>
          </div>

          <div className="mt-6">
            <Button
              onClick={() => setLocation("/")}
              variant="ghost"
              className="w-full text-gray-600 hover:text-gray-800"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              ← Voltar para a página inicial
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

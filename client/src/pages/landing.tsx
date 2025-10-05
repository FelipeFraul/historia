import { Sparkles, BookOpen, Heart, MessageCircle, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-cyan-50 to-orange-50">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12 md:mb-16">
          <div className="mb-6 flex justify-center gap-3">
            <Sparkles className="w-10 h-10 md:w-12 md:h-12 text-purple-500" />
            <BookOpen className="w-10 h-10 md:w-12 md:h-12 text-cyan-500" />
            <Heart className="w-10 h-10 md:w-12 md:h-12 text-orange-500" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            histórIa
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Aprender nunca foi tão divertido. Escreva um tema e veja a inteligência criar uma história só pra você.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="text-lg px-8 py-6 w-full sm:w-auto"
              onClick={handleLogin}
              data-testid="button-login"
            >
              <LogIn className="mr-2 w-5 h-5" />
              Entrar
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 w-full sm:w-auto"
              onClick={handleLogin}
              data-testid="button-signup"
            >
              <UserPlus className="mr-2 w-5 h-5" />
              Cadastrar
            </Button>
          </div>
        </header>

        <main className="max-w-4xl mx-auto space-y-12 md:space-y-16">
          <section className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 md:p-10 shadow-lg">
            <div className="flex items-start gap-4 mb-4">
              <Sparkles className="w-8 h-8 text-purple-500 flex-shrink-0 mt-1" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                Apresentação
              </h2>
            </div>
            <div className="space-y-4 text-base md:text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
              <p>
                O histórIa é um espaço onde cada aprendizado começa com uma história.
                Aqui, o que você quiser entender — matemática, ciências, sentimentos ou o mundo — vira uma aventura feita sob medida para você.
              </p>
              <p>
                Você só precisa escrever um tema. Pode ser algo como <strong>planetas</strong>, <strong>amizade</strong>, <strong>floresta amazônica</strong>, <strong>frações</strong>, <strong>dinossauros</strong>, <strong>paciência</strong> ou qualquer outro assunto que desperte curiosidade.
              </p>
              <p>
                A inteligência do histórIa transforma esse tema em uma narrativa única, com personagens, descobertas e lições escondidas nas entrelinhas.
                Cada história termina com 10 perguntas especiais para pensar, imaginar e aprender de verdade.
              </p>
            </div>
          </section>

          <section className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 md:p-10 shadow-lg">
            <div className="flex items-start gap-4 mb-4">
              <Heart className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                Propósito
              </h2>
            </div>
            <div className="space-y-4 text-base md:text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
              <p>
                Aprender por meio de histórias faz o conhecimento ganhar vida.
                Cada texto é criado com cuidado para usar palavras simples, frases leves e emoções que ajudam você a entender o que está lendo — sem precisar decorar.
              </p>
              <p>
                O objetivo é que cada história desperte perguntas, e cada pergunta desperte um novo olhar sobre o mundo.
              </p>
            </div>
          </section>

          <section className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 md:p-10 shadow-lg">
            <div className="flex items-start gap-4 mb-4">
              <MessageCircle className="w-8 h-8 text-cyan-500 flex-shrink-0 mt-1" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                Como funciona
              </h2>
            </div>
            <ol className="space-y-3 text-base md:text-lg text-gray-700 leading-relaxed list-decimal list-inside" style={{ fontFamily: 'Nunito, sans-serif' }}>
              <li>Digite um tema no campo abaixo.</li>
              <li>Espere alguns segundos.</li>
              <li>Leia sua história e responda às perguntas.</li>
              <li>Se quiser, peça uma nova história sobre o mesmo tema — a cada vez ela será diferente.</li>
            </ol>
          </section>

          <section className="bg-gradient-to-r from-purple-100 via-cyan-100 to-orange-100 rounded-2xl p-6 md:p-10 shadow-lg text-center">
            <BookOpen className="w-12 h-12 md:w-16 md:h-16 text-gray-700 mx-auto mb-6" />
            <div className="space-y-4 text-base md:text-xl text-gray-800 leading-relaxed font-medium" style={{ fontFamily: 'Nunito, sans-serif' }}>
              <p>
                Todo conhecimento pode ser contado como uma boa história.
              </p>
              <p>
                E toda boa história pode te ensinar algo novo.
              </p>
              <p className="text-lg md:text-2xl font-bold mt-6" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                Escreva seu tema e descubra o que o histórIa vai te contar hoje.
              </p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="text-lg px-8 py-6 w-full sm:w-auto"
                onClick={handleLogin}
                data-testid="button-cta-login"
              >
                <LogIn className="mr-2 w-5 h-5" />
                Entrar Agora
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 w-full sm:w-auto bg-white/80"
                onClick={handleLogin}
                data-testid="button-cta-signup"
              >
                <UserPlus className="mr-2 w-5 h-5" />
                Criar Conta
              </Button>
            </div>
          </section>
        </main>

        <footer className="mt-16 text-center text-gray-600 text-sm" style={{ fontFamily: 'Nunito, sans-serif' }}>
          <p>© 2025 histórIa — Aprender com histórias feitas para você</p>
        </footer>
      </div>
    </div>
  );
}

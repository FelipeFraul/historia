import { useEffect, useRef } from "react";
import { 
  Sparkles, BookOpen, Heart, Star, Wand2, Rocket, 
  Zap, Cloud, Sun, Moon, Coffee, Palette, Music,
  Smile, Trophy, Target, Gift, LogIn, UserPlus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Landing() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      
      const scrolled = window.scrollY;
      const parallaxElements = parallaxRef.current.querySelectorAll('.parallax-icon');
      
      parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index % 3) * 0.2;
        const yPos = -(scrolled * speed);
        (element as HTMLElement).style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.05}deg)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div ref={parallaxRef} className="min-h-screen overflow-hidden relative">
      {/* Floating Parallax Icons */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Sparkles className="parallax-icon absolute top-20 left-10 w-12 h-12 text-purple-300 opacity-40" />
        <Star className="parallax-icon absolute top-40 right-20 w-16 h-16 text-yellow-300 opacity-30" />
        <Heart className="parallax-icon absolute top-60 left-1/4 w-10 h-10 text-pink-300 opacity-40" />
        <Cloud className="parallax-icon absolute top-32 right-1/3 w-14 h-14 text-blue-200 opacity-30" />
        <Rocket className="parallax-icon absolute top-96 right-10 w-12 h-12 text-orange-300 opacity-40" />
        <Wand2 className="parallax-icon absolute top-[500px] left-16 w-10 h-10 text-purple-300 opacity-35" />
        <Sun className="parallax-icon absolute top-[600px] right-24 w-14 h-14 text-yellow-200 opacity-30" />
        <Music className="parallax-icon absolute top-[800px] left-1/3 w-12 h-12 text-cyan-300 opacity-35" />
        <Gift className="parallax-icon absolute top-[900px] right-1/4 w-10 h-10 text-pink-300 opacity-40" />
        <Trophy className="parallax-icon absolute top-[1100px] left-20 w-12 h-12 text-yellow-300 opacity-35" />
        <Palette className="parallax-icon absolute top-[1200px] right-16 w-14 h-14 text-purple-200 opacity-30" />
        <Coffee className="parallax-icon absolute top-[1400px] left-1/4 w-10 h-10 text-orange-200 opacity-35" />
        <Moon className="parallax-icon absolute top-[1600px] right-1/3 w-12 h-12 text-blue-300 opacity-30" />
        <Smile className="parallax-icon absolute top-[1800px] left-12 w-14 h-14 text-yellow-300 opacity-40" />
        <Target className="parallax-icon absolute top-[2000px] right-20 w-10 h-10 text-cyan-300 opacity-35" />
      </div>

      {/* Hero Section - Blue/Purple Background */}
      <section className="relative bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 py-16 md:py-24">
        <div className="container mx-auto px-4 relative z-10">
          {/* Top Icons */}
          <div className="flex justify-center gap-4 mb-8">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl transform rotate-12 hover:rotate-0 transition-transform">
              <Sparkles className="w-10 h-10 md:w-12 md:h-12 text-purple-500" />
            </div>
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl transform -rotate-6 hover:rotate-0 transition-transform">
              <BookOpen className="w-10 h-10 md:w-12 md:h-12 text-cyan-500" />
            </div>
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl transform rotate-6 hover:rotate-0 transition-transform">
              <Heart className="w-10 h-10 md:w-12 md:h-12 text-orange-500" />
            </div>
          </div>

          {/* Main Title */}
          <h1 
            className="text-7xl md:text-9xl font-bold text-center mb-8 text-white drop-shadow-lg"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            histórIa
          </h1>

          {/* White Info Card */}
          <Card className="max-w-4xl mx-auto bg-white shadow-2xl border-0 p-8 md:p-12">
            <p 
              className="text-xl md:text-2xl text-center text-gray-800 font-semibold leading-relaxed"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Aprender nunca foi tão divertido. Escreva um tema e veja a inteligência criar uma história só pra você.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <Button 
                size="lg"
                className="text-xl px-10 py-7 w-full sm:w-auto bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg"
                onClick={handleLogin}
                data-testid="button-login"
              >
                <LogIn className="mr-2 w-6 h-6" />
                Entrar
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="text-xl px-10 py-7 w-full sm:w-auto border-2 border-purple-500 text-purple-600 hover:bg-purple-50 shadow-lg"
                onClick={handleLogin}
                data-testid="button-signup"
              >
                <UserPlus className="mr-2 w-6 h-6" />
                Cadastrar
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Apresentação Section - Orange/Yellow Background */}
      <section className="relative bg-gradient-to-br from-orange-300 via-yellow-300 to-orange-400 py-16 md:py-20">
        <div className="container mx-auto px-4 relative z-10">
          <Card className="max-w-5xl mx-auto bg-white shadow-2xl border-0 p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-9 h-9 text-white" />
              </div>
              <h2 
                className="text-3xl md:text-5xl font-bold text-gray-800"
                style={{ fontFamily: 'Fredoka, sans-serif' }}
              >
                Apresentação
              </h2>
            </div>

            <div className="space-y-5 text-lg md:text-xl text-gray-700 leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
              <p>
                O histórIa é um espaço onde cada aprendizado começa com uma história.
                Aqui, o que você quiser entender — matemática, ciências, sentimentos ou o mundo — vira uma aventura feita sob medida para você.
              </p>
              <p>
                Você só precisa escrever um tema. Pode ser algo como <strong>planetas</strong>, <strong>amizade</strong>, <strong>floresta amazônica</strong>, <strong>frações</strong>, <strong>dinossauros</strong>, <strong>paciência</strong> ou qualquer outro assunto que desperte curiosidade.
              </p>
              <p>
                A inteligência do histórIa transforma esse tema em uma narrativa única, com personagens, descobertas e lições escondidas nas entrelinhas.
                Cada história termina com <strong>10 perguntas especiais</strong> para pensar, imaginar e aprender de verdade.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Propósito Section - Cyan/Blue Background */}
      <section className="relative bg-gradient-to-br from-cyan-400 via-blue-400 to-cyan-500 py-16 md:py-20">
        <div className="container mx-auto px-4 relative z-10">
          <Card className="max-w-5xl mx-auto bg-white shadow-2xl border-0 p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-9 h-9 text-white" />
              </div>
              <h2 
                className="text-3xl md:text-5xl font-bold text-gray-800"
                style={{ fontFamily: 'Fredoka, sans-serif' }}
              >
                Propósito
              </h2>
            </div>

            <div className="space-y-5 text-lg md:text-xl text-gray-700 leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
              <p>
                Aprender por meio de histórias faz o conhecimento ganhar vida.
                Cada texto é criado com cuidado para usar palavras simples, frases leves e emoções que ajudam você a entender o que está lendo — sem precisar decorar.
              </p>
              <p>
                O objetivo é que cada história desperte perguntas, e cada pergunta desperte um novo olhar sobre o mundo.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Como Funciona Section - Pink/Purple Background */}
      <section className="relative bg-gradient-to-br from-pink-400 via-purple-400 to-pink-500 py-16 md:py-20">
        <div className="container mx-auto px-4 relative z-10">
          <Card className="max-w-5xl mx-auto bg-white shadow-2xl border-0 p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Wand2 className="w-9 h-9 text-white" />
              </div>
              <h2 
                className="text-3xl md:text-5xl font-bold text-gray-800"
                style={{ fontFamily: 'Fredoka, sans-serif' }}
              >
                Como funciona
              </h2>
            </div>

            <div className="space-y-4">
              {/* Step 1 */}
              <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md">
                    1
                  </div>
                  <p className="text-lg md:text-xl text-gray-800 leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    Digite um tema no campo abaixo.
                  </p>
                </div>
              </Card>

              {/* Step 2 */}
              <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md">
                    2
                  </div>
                  <p className="text-lg md:text-xl text-gray-800 leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    Espere alguns segundos.
                  </p>
                </div>
              </Card>

              {/* Step 3 */}
              <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-200 p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md">
                    3
                  </div>
                  <p className="text-lg md:text-xl text-gray-800 leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    Leia sua história e responda às perguntas.
                  </p>
                </div>
              </Card>

              {/* Step 4 */}
              <Card className="bg-gradient-to-r from-green-50 to-cyan-50 border-2 border-green-200 p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-cyan-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md">
                    4
                  </div>
                  <p className="text-lg md:text-xl text-gray-800 leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    Se quiser, peça uma nova história sobre o mesmo tema — a cada vez ela será diferente.
                  </p>
                </div>
              </Card>
            </div>
          </Card>
        </div>
      </section>

      {/* Final Message Section - Green/Yellow Background */}
      <section className="relative bg-gradient-to-br from-green-400 via-yellow-400 to-green-500 py-16 md:py-20">
        <div className="container mx-auto px-4 relative z-10">
          <Card className="max-w-5xl mx-auto bg-white shadow-2xl border-0 p-8 md:p-12 text-center">
            <div className="flex justify-center gap-3 mb-6">
              <Star className="w-12 h-12 text-yellow-500" />
              <Sparkles className="w-12 h-12 text-purple-500" />
              <Star className="w-12 h-12 text-yellow-500" />
            </div>

            <div className="space-y-5 text-lg md:text-2xl text-gray-800 leading-relaxed font-semibold" style={{ fontFamily: 'Nunito, sans-serif' }}>
              <p>
                Todo conhecimento pode ser contado como uma boa história.
              </p>
              <p>
                E toda boa história pode te ensinar algo novo.
              </p>
              <p className="text-2xl md:text-3xl font-bold mt-8" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                Escreva seu tema e descubra o que o histórIa vai te contar hoje.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
              <Button 
                size="lg"
                className="text-xl px-10 py-7 w-full sm:w-auto bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-xl transform hover:scale-105 transition-all"
                onClick={handleLogin}
                data-testid="button-cta-login"
              >
                <LogIn className="mr-2 w-6 h-6" />
                Começar Agora
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-500 to-pink-500 py-8 text-center">
        <p className="text-white text-base md:text-lg font-medium" style={{ fontFamily: 'Nunito, sans-serif' }}>
          © 2025 histórIa — Aprender com histórias feitas para você ✨
        </p>
      </footer>
    </div>
  );
}

import { Sparkles, BookOpen, Heart, Rocket, Wand2, Star, LogIn, UserPlus, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroImage from "@assets/stock_images/colorful_3d_illustra_b5bd7b50.jpg";
import featureImage1 from "@assets/stock_images/colorful_3d_illustra_cb4969fa.jpg";
import featureImage2 from "@assets/stock_images/colorful_3d_illustra_24422b33.jpg";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 overflow-hidden">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-purple-400/10 to-orange-400/20 pointer-events-none" />
        
        <div className="container mx-auto px-4 py-8 md:py-12 relative">
          {/* Header with icons */}
          <div className="flex justify-center gap-4 mb-8 animate-bounce-slow">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-12">
              <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6">
              <BookOpen className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-6">
              <Heart className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-12">
            <h1 
              className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 bg-clip-text text-transparent drop-shadow-sm"
              style={{ fontFamily: 'Fredoka, sans-serif' }}
            >
              histórIa
            </h1>
            
            <p 
              className="text-xl md:text-2xl lg:text-3xl text-gray-700 mb-8 max-w-3xl mx-auto font-semibold leading-relaxed"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Aprender nunca foi tão divertido. Escreva um tema e veja a inteligência criar uma história só pra você.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg"
                className="text-xl px-10 py-7 w-full sm:w-auto bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
                onClick={handleLogin}
                data-testid="button-login"
              >
                <LogIn className="mr-2 w-6 h-6" />
                Entrar
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="text-xl px-10 py-7 w-full sm:w-auto bg-white border-2 border-purple-300 text-purple-600 hover:bg-purple-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                onClick={handleLogin}
                data-testid="button-signup"
              >
                <UserPlus className="mr-2 w-6 h-6" />
                Cadastrar
              </Button>
            </div>

            {/* Hero Image Card */}
            <Card className="max-w-5xl mx-auto overflow-hidden shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
              <div className="relative">
                <img 
                  src={heroImage} 
                  alt="Crianças aprendendo com histórias" 
                  className="w-full h-64 md:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                    Aprendizado Mágico
                  </h3>
                  <p className="text-base md:text-lg text-gray-700 font-medium" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    Transforme qualquer tema em uma aventura de aprendizado única
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-16">
          {/* Feature 1 */}
          <Card className="overflow-hidden shadow-xl border-0 bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                <Rocket className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                9 Gêneros Literários
              </h3>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Aventura, Fantasia, Mangá e muito mais! Escolha o estilo perfeito para cada aprendizado.
              </p>
              <img 
                src={featureImage1} 
                alt="Diversos gêneros literários" 
                className="w-full h-48 object-cover rounded-xl shadow-md"
              />
            </div>
          </Card>

          {/* Feature 2 */}
          <Card className="overflow-hidden shadow-xl border-0 bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
            <div className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                <Wand2 className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                Personalizado para Você
              </h3>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Histórias adaptadas à sua idade e interesses. Cada narrativa é única e especial.
              </p>
              <img 
                src={featureImage2} 
                alt="Personalização de histórias" 
                className="w-full h-48 object-cover rounded-xl shadow-md"
              />
            </div>
          </Card>
        </div>

        {/* How it Works */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="overflow-hidden shadow-2xl border-0 bg-white">
            <div className="bg-gradient-to-r from-orange-400 to-orange-500 p-6 md:p-8">
              <div className="flex items-center justify-center gap-3 mb-2">
                <Star className="w-8 h-8 text-white" />
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                  Como Funciona
                </h2>
                <Star className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="p-8 md:p-10">
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                    1
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-1" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                      Escolha um Tema
                    </h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Pode ser planetas, amizade, dinossauros, matemática... qualquer coisa!
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                    2
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-1" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                      A Mágica Acontece
                    </h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Nossa inteligência artificial cria uma história única especialmente para você
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                    3
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-1" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                      Aprenda se Divertindo
                    </h4>
                    <p className="text-gray-700" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Leia sua história e responda perguntas que vão fazer você pensar e aprender
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden shadow-2xl border-0 bg-gradient-to-br from-purple-500 via-purple-600 to-pink-600">
            <div className="p-8 md:p-12 text-center">
              <div className="flex justify-center gap-3 mb-6">
                <Zap className="w-12 h-12 text-yellow-300 animate-pulse" />
                <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse" />
                <Zap className="w-12 h-12 text-yellow-300 animate-pulse" />
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                Pronto para Começar?
              </h2>
              
              <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-2xl mx-auto" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Junte-se a milhares de crianças que já estão aprendendo com histórias mágicas!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="text-xl px-10 py-7 w-full sm:w-auto bg-white text-purple-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
                  onClick={handleLogin}
                  data-testid="button-cta-login"
                >
                  Começar Agora
                  <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center">
        <p className="text-gray-600 text-sm md:text-base" style={{ fontFamily: 'Nunito, sans-serif' }}>
          © 2025 histórIa — Aprender com histórias feitas para você ✨
        </p>
      </footer>
    </div>
  );
}

import { Sparkles, BookOpen, Star, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-cyan-50 to-orange-50">
      <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-screen text-center">
        <div className="mb-8 flex gap-3">
          <Sparkles className="w-12 h-12 text-purple-500" />
          <BookOpen className="w-12 h-12 text-cyan-500" />
          <Star className="w-12 h-12 text-orange-500" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-800" style={{ fontFamily: 'Fredoka, sans-serif' }}>
          Histórias Mágicas
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-2xl" style={{ fontFamily: 'Nunito, sans-serif' }}>
          Transforme qualquer tema em histórias educativas personalizadas
        </p>
        
        <p className="text-lg text-gray-500 mb-12 max-w-xl" style={{ fontFamily: 'Nunito, sans-serif' }}>
          Aprenda brincando com histórias criadas especialmente para você!
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl">
          <div className="bg-white/70 backdrop-blur-sm rounded-lg p-6 shadow-md">
            <Wand2 className="w-10 h-10 text-purple-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold mb-2 text-gray-800" style={{ fontFamily: 'Fredoka, sans-serif' }}>
              9 Gêneros Literários
            </h3>
            <p className="text-gray-600" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Aventura, Fantasia, Mangá e muito mais!
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-lg p-6 shadow-md">
            <Star className="w-10 h-10 text-cyan-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold mb-2 text-gray-800" style={{ fontFamily: 'Fredoka, sans-serif' }}>
              Personalizado para Você
            </h3>
            <p className="text-gray-600" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Histórias adaptadas à sua idade e interesses
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-lg p-6 shadow-md">
            <BookOpen className="w-10 h-10 text-orange-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold mb-2 text-gray-800" style={{ fontFamily: 'Fredoka, sans-serif' }}>
              Aprenda se Divertindo
            </h3>
            <p className="text-gray-600" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Cada história vem com perguntas reflexivas
            </p>
          </div>
        </div>

        <Button 
          size="lg"
          className="text-lg px-8 py-6"
          onClick={() => window.location.href = '/api/login'}
          data-testid="button-login"
        >
          <Sparkles className="mr-2" />
          Começar a Aventura
        </Button>
      </div>
    </div>
  );
}

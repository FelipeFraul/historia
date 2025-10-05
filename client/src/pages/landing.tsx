import { useEffect, useRef } from "react";
import { LogIn, UserPlus, Sparkles, BookOpen, Heart, Wand2, Play, Facebook, Twitter, Youtube, Star, Clock } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Import images
import heroImage from "@assets/stock_images/children_reading_boo_a6f52914.jpg";
import presentationImage from "@assets/stock_images/storytelling_imagina_e1e0d869.jpg";
import purposeImage from "@assets/stock_images/children_reading_boo_baa59212.jpg";
import techImage from "@assets/stock_images/education_technology_60a256c7.jpg";
import finalImage from "@assets/stock_images/children_reading_boo_e5c485b8.jpg";

export default function Landing() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const parallaxElements = document.querySelectorAll('.parallax-element');
      
      parallaxElements.forEach((element, index) => {
        const speed = 0.3 + (index % 4) * 0.15;
        const yPos = scrolled * speed;
        (element as HTMLElement).style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = () => {
    setLocation('/login');
  };

  const handleSignup = () => {
    setLocation('/signup');
  };

  return (
    <div ref={parallaxRef} className="min-h-screen overflow-hidden relative bg-gray-50">
      {/* Decorative Parallax Elements - SVG shapes */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Purple circle */}
        <div className="parallax-element absolute top-20 -left-20 w-64 h-64 bg-purple-200/30 rounded-full blur-3xl" />
        
        {/* Orange blob */}
        <div className="parallax-element absolute top-40 right-10 w-80 h-80 bg-orange-200/30 rounded-full blur-3xl" />
        
        {/* Cyan shape */}
        <div className="parallax-element absolute top-[500px] left-1/4 w-56 h-56 bg-cyan-200/30 rounded-full blur-3xl" />
        
        {/* Pink blob */}
        <div className="parallax-element absolute top-[800px] right-1/4 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl" />
        
        {/* Yellow shape */}
        <div className="parallax-element absolute top-[1200px] left-10 w-96 h-96 bg-yellow-200/30 rounded-full blur-3xl" />
        
        {/* Blue circle */}
        <div className="parallax-element absolute top-[1600px] right-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl" />
        
        {/* Green blob */}
        <div className="parallax-element absolute top-[2000px] left-1/3 w-80 h-80 bg-green-200/30 rounded-full blur-3xl" />

        {/* SVG Geometric Shapes */}
        <svg className="parallax-element absolute top-60 right-1/3 w-24 h-24 text-purple-300/40" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="currentColor" />
        </svg>
        
        <svg className="parallax-element absolute top-[700px] left-20 w-32 h-32 text-orange-300/40" viewBox="0 0 100 100">
          <polygon points="50,10 90,90 10,90" fill="currentColor" />
        </svg>
        
        <svg className="parallax-element absolute top-[1000px] right-16 w-28 h-28 text-cyan-300/40" viewBox="0 0 100 100">
          <rect x="20" y="20" width="60" height="60" fill="currentColor" rx="10" />
        </svg>
        
        <svg className="parallax-element absolute top-[1400px] left-1/2 w-20 h-20 text-pink-300/40" viewBox="0 0 100 100">
          <polygon points="50,20 80,80 20,80" fill="currentColor" />
        </svg>
        
        <svg className="parallax-element absolute top-[1800px] right-1/3 w-36 h-36 text-yellow-300/40" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="35" fill="currentColor" />
        </svg>
      </div>

      {/* Hero Section - FUNTYX Style */}
      <section className="relative bg-gradient-to-br from-sky-400 to-sky-500 min-h-screen overflow-hidden">
        {/* Header */}
        <header className="relative z-20 container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="text-white font-black text-3xl md:text-4xl tracking-tight" style={{ fontFamily: 'Fredoka, sans-serif' }}>
              FUNTYX
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-white font-bold text-sm">
              <a href="#" className="hover:opacity-80 transition-opacity">MOVIES</a>
              <a href="#" className="hover:opacity-80 transition-opacity">TV SHOWS</a>
              <a href="#" className="hover:opacity-80 transition-opacity">AT HOME</a>
              <a href="#" className="hover:opacity-80 transition-opacity">CORPORATE</a>
            </nav>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform" data-testid="button-facebook">
                <Facebook className="w-5 h-5 text-sky-500" fill="currentColor" />
              </button>
              <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform" data-testid="button-twitter">
                <Twitter className="w-5 h-5 text-sky-500" fill="currentColor" />
              </button>
              <button className="w-11 h-11 rounded-full bg-red-500 flex items-center justify-center hover:scale-110 transition-transform" data-testid="button-youtube">
                <Youtube className="w-5 h-5 text-white" fill="currentColor" />
              </button>
            </div>
          </div>
        </header>

        {/* Hero Content */}
        <div className="container mx-auto px-6 py-12 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center min-h-[600px]">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Rating & Badge */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-white">
                  <Star className="w-7 h-7" fill="currentColor" />
                  <span className="text-3xl font-bold">9.1</span>
                </div>
                <span className="text-white opacity-60 text-lg">|</span>
                <span className="text-white font-semibold text-lg">NEW SEASON</span>
              </div>

              {/* Title */}
              <h1 className="text-7xl md:text-8xl font-black text-white leading-none" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                TOCO<br />& MUKU
              </h1>

              {/* Info Tags */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 text-white">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold">21:00</span>
                </div>
                <div className="px-3 py-1 border-2 border-white/40 rounded text-white font-semibold text-sm">
                  Animation, Comedy
                </div>
                <div className="px-3 py-1 border-2 border-white/40 rounded text-white font-semibold text-sm">
                  TV Series (2017-)
                </div>
              </div>

              {/* Watch Trailer Button */}
              <button className="flex items-center gap-3 group" data-testid="button-watch-trailer">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                </div>
                <div className="text-left">
                  <div className="text-white font-bold text-lg">WATCH TRAILER</div>
                  <div className="text-white/70 text-sm">01:35</div>
                </div>
              </button>
            </div>

            {/* Right Column - Decorative Elements */}
            <div className="relative h-[500px] md:h-[600px]">
              {/* Cloud 1 */}
              <div className="absolute top-10 right-20 w-32 h-20 bg-white rounded-full opacity-90 blur-sm" />
              <div className="absolute top-14 right-24 w-24 h-16 bg-white rounded-full opacity-90 blur-sm" />
              
              {/* Cloud 2 with apple */}
              <div className="absolute bottom-40 left-10 w-28 h-18 bg-white rounded-full opacity-90 blur-sm" />
              <div className="absolute bottom-44 left-14 w-20 h-14 bg-white rounded-full opacity-90 blur-sm" />
              
              {/* Cloud 3 */}
              <div className="absolute bottom-20 right-10 w-36 h-22 bg-white rounded-full opacity-90 blur-sm" />
              <div className="absolute bottom-24 right-16 w-28 h-18 bg-white rounded-full opacity-90 blur-sm" />
              
              {/* Cute Fox placeholder - you can add the actual image later */}
              <div className="absolute right-0 bottom-0 w-96 h-96 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full opacity-30" />
              <div className="absolute right-12 bottom-12 text-center">
                <div className="text-8xl">🦊</div>
              </div>
            </div>
          </div>

          {/* White Card at Bottom */}
          <Card className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl border-0 mt-16 overflow-visible relative z-20">
            <div className="p-8 md:p-12 relative">
              {/* Decorative elements inside card */}
              <div className="absolute top-8 left-8 space-y-3">
                <div className="w-12 h-12 border-2 border-purple-300 rounded-full opacity-40" />
                <svg className="w-16 h-16 text-purple-300 opacity-40" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="3" fill="none" />
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
                <div className="text-3xl">⭐</div>
              </div>

              <div className="absolute bottom-8 left-20 space-y-2">
                <div className="text-4xl">🌞</div>
                <svg className="w-20 h-20 text-green-400 opacity-50" viewBox="0 0 100 100">
                  <polygon points="50,10 90,90 10,90" fill="currentColor" />
                </svg>
              </div>

              {/* Main Text */}
              <div className="text-center relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-sky-500 to-sky-600 bg-clip-text text-transparent mb-6" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                  The TV you love.<br />
                  On your terms.
                </h2>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
                  <Button 
                    size="lg"
                    className="text-xl px-10 py-7 w-full sm:w-auto bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 shadow-lg rounded-full"
                    onClick={handleLogin}
                    data-testid="button-login"
                  >
                    <LogIn className="mr-2 w-6 h-6" />
                    Entrar
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="text-xl px-10 py-7 w-full sm:w-auto border-2 border-sky-500 text-sky-600 hover:bg-sky-50 shadow-lg rounded-full"
                    onClick={handleSignup}
                    data-testid="button-signup"
                  >
                    <UserPlus className="mr-2 w-6 h-6" />
                    Cadastrar
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Apresentação Section */}
      <section className="relative bg-gradient-to-br from-orange-400 to-orange-500 py-20 md:py-28">
        <div className="container mx-auto px-4 relative z-10">
          <Card className="max-w-6xl mx-auto bg-white shadow-2xl border-0 rounded-3xl overflow-visible relative">
            {/* Top Section with Characters */}
            <div className="p-8 md:p-12 border-b-2 border-gray-100 relative">
              {/* Cute Characters */}
              <div className="flex items-center gap-4 mb-6 justify-start">
                <div className="text-6xl">📘</div>
                <div className="text-6xl">🐙</div>
                <div className="text-7xl">🦖</div>
                <div className="text-5xl">⚡</div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <p className="text-gray-400 text-base md:text-lg leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    Nam fermentum ante moncus porta ametur. Maximus volutpat justo, nec porttitor facilisis eget. Quisque ac quam luctus. Ut non velit lacinia, viverra sapien at, egestas erat.
                  </p>
                </div>
                
                <div className="flex justify-start md:justify-end">
                  <Button 
                    size="lg"
                    className="text-lg px-8 py-6 bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 shadow-lg rounded-full"
                    data-testid="button-start-watching"
                  >
                    <Play className="mr-2 w-5 h-5" fill="currentColor" />
                    START WATCHING
                  </Button>
                </div>
              </div>
            </div>

            {/* Bottom Section - Two Columns */}
            <div className="grid md:grid-cols-2 divide-x-2 divide-gray-100">
              {/* Left Column - 7 Days Free Trial */}
              <div className="p-8 md:p-12 relative">
                <div className="space-y-6">
                  <h3 className="text-5xl font-black text-sky-500" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                    7 Days<br />
                    Free Trial
                  </h3>
                  
                  <Button 
                    className="text-base px-6 py-5 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 shadow-lg rounded-full"
                    data-testid="button-try-now"
                  >
                    <Sparkles className="mr-2 w-4 h-4" />
                    TRY NOW
                  </Button>
                </div>

                {/* Decorative Trees */}
                <div className="absolute bottom-8 left-8 flex gap-2">
                  <div className="text-4xl">🌳</div>
                  <div className="text-2xl">🌲</div>
                </div>
                
                {/* Small decorative circles */}
                <div className="absolute bottom-16 right-12 w-6 h-6 border-2 border-orange-300 rounded-full opacity-50" />
                <div className="absolute bottom-24 right-20 w-4 h-4 border-2 border-green-300 rounded-full opacity-50" />
              </div>

              {/* Right Column - Create & Share */}
              <div className="p-8 md:p-12 relative">
                <div className="space-y-6">
                  <h3 className="text-5xl font-black text-sky-500" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                    Create &<br />
                    Share
                  </h3>
                  
                  <Button 
                    className="text-base px-6 py-5 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 shadow-lg rounded-full"
                    data-testid="button-learn-more"
                  >
                    <BookOpen className="mr-2 w-4 h-4" />
                    LEARN MORE
                  </Button>
                </div>

                {/* Decorative Mountains */}
                <div className="absolute bottom-8 left-12 flex gap-1">
                  <svg className="w-16 h-16 text-sky-400" viewBox="0 0 100 100">
                    <polygon points="50,20 90,90 10,90" fill="currentColor" />
                  </svg>
                  <svg className="w-20 h-20 text-blue-500 -ml-4" viewBox="0 0 100 100">
                    <polygon points="50,10 95,95 5,95" fill="currentColor" />
                  </svg>
                </div>

                {/* Decorative clouds and stars */}
                <div className="absolute top-12 right-16 space-y-2">
                  <div className="w-12 h-6 bg-gray-200 rounded-full blur-sm opacity-70" />
                  <div className="text-2xl">⭐</div>
                  <div className="text-xl ml-6">✨</div>
                </div>

                {/* Rocket/Megaphone */}
                <div className="absolute top-8 right-8 text-5xl transform rotate-12">
                  🚀
                </div>
              </div>
            </div>

            {/* Paper Plane in Center */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-8 text-6xl rotate-12 z-30">
              ✈️
            </div>
          </Card>
        </div>
      </section>

      {/* Propósito Section */}
      <section className="relative bg-gradient-to-br from-cyan-500 via-blue-500 to-cyan-600 py-20 md:py-28">
        <div className="container mx-auto px-4 relative z-10">
          <Card className="max-w-6xl mx-auto bg-white shadow-2xl border-0">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 order-2 md:order-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Heart className="w-9 h-9 text-white" />
                  </div>
                  <h2 
                    className="text-3xl md:text-5xl font-bold text-gray-800"
                    style={{ fontFamily: 'Fredoka, sans-serif' }}
                  >
                    Propósito
                  </h2>
                </div>

                <div className="space-y-5 text-base md:text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  <p>
                    Aprender por meio de histórias faz o conhecimento ganhar vida.
                    Cada texto é criado com cuidado para usar palavras simples, frases leves e emoções que ajudam você a entender o que está lendo — sem precisar decorar.
                  </p>
                  <p>
                    O objetivo é que cada história desperte perguntas, e cada pergunta desperte um novo olhar sobre o mundo.
                  </p>
                </div>
              </div>

              <div className="relative h-64 md:h-auto overflow-hidden order-1 md:order-2">
                <img 
                  src={purposeImage} 
                  alt="Aprendizado com propósito" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section className="relative bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 py-20 md:py-28">
        <div className="container mx-auto px-4 relative z-10">
          <Card className="max-w-6xl mx-auto bg-white shadow-2xl border-0 p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Wand2 className="w-9 h-9 text-white" />
              </div>
              <h2 
                className="text-3xl md:text-5xl font-bold text-gray-800"
                style={{ fontFamily: 'Fredoka, sans-serif' }}
              >
                Como funciona
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="relative h-64 md:h-80 overflow-hidden rounded-2xl shadow-lg">
                <img 
                  src={techImage} 
                  alt="Tecnologia educacional" 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                {/* Step 1 */}
                <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-300 p-5 shadow-md">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-11 h-11 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md">
                      1
                    </div>
                    <p className="text-base md:text-lg text-gray-800 leading-relaxed font-medium" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Digite um tema no campo abaixo.
                    </p>
                  </div>
                </Card>

                {/* Step 2 */}
                <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-300 p-5 shadow-md">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-11 h-11 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md">
                      2
                    </div>
                    <p className="text-base md:text-lg text-gray-800 leading-relaxed font-medium" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Espere alguns segundos.
                    </p>
                  </div>
                </Card>

                {/* Step 3 */}
                <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-300 p-5 shadow-md">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-11 h-11 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md">
                      3
                    </div>
                    <p className="text-base md:text-lg text-gray-800 leading-relaxed font-medium" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Leia sua história e responda às perguntas.
                    </p>
                  </div>
                </Card>

                {/* Step 4 */}
                <Card className="bg-gradient-to-r from-green-50 to-cyan-50 border-2 border-green-300 p-5 shadow-md">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-11 h-11 bg-gradient-to-br from-green-500 to-cyan-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md">
                      4
                    </div>
                    <p className="text-base md:text-lg text-gray-800 leading-relaxed font-medium" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      Se quiser, peça uma nova história sobre o mesmo tema — a cada vez ela será diferente.
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Final Message Section */}
      <section className="relative bg-gradient-to-br from-green-500 via-yellow-500 to-green-600 py-20 md:py-28">
        <div className="container mx-auto px-4 relative z-10">
          <Card className="max-w-6xl mx-auto bg-white shadow-2xl border-0 overflow-hidden">
            <div className="relative h-72 md:h-96 overflow-hidden">
              <img 
                src={finalImage} 
                alt="Crianças felizes aprendendo" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-purple-900/40 to-transparent" />
            </div>

            <div className="p-8 md:p-12 text-center">
              <div className="space-y-5 text-lg md:text-2xl text-gray-800 leading-relaxed font-semibold" style={{ fontFamily: 'Nunito, sans-serif' }}>
                <p>
                  Todo conhecimento pode ser contado como uma boa história.
                </p>
                <p>
                  E toda boa história pode te ensinar algo novo.
                </p>
                <p className="text-2xl md:text-4xl font-bold mt-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent" style={{ fontFamily: 'Fredoka, sans-serif' }}>
                  Escreva seu tema e descubra o que o histórIa vai te contar hoje.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
                <Button 
                  size="lg"
                  className="text-xl px-12 py-7 w-full sm:w-auto bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-xl transform hover:scale-105 transition-all"
                  onClick={handleLogin}
                  data-testid="button-cta-login"
                >
                  <LogIn className="mr-2 w-6 h-6" />
                  Começar Agora
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-600 to-pink-600 py-8 text-center">
        <p className="text-white text-base md:text-lg font-medium" style={{ fontFamily: 'Nunito, sans-serif' }}>
          © 2025 HISTOR <span className="text-cyan-300">IA</span> — Aprender com histórias feitas para você ✨
        </p>
      </footer>
    </div>
  );
}

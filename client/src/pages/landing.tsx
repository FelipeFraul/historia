import { useEffect, useRef, useState } from "react";
import {
  LogIn,
  UserPlus,
  Sparkles,
  BookOpen,
  Heart,
  Wand2,
  Play,
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Star,
  Clock,
  Rocket,
  Lightbulb,
  PenLine,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import useEmblaCarousel from "embla-carousel-react";

// Import images
import heroImage from "@assets/stock_images/children_reading_boo_a6f52914.jpg";
import presentationImage from "@assets/stock_images/storytelling_imagina_e1e0d869.jpg";
import purposeImage from "@assets/stock_images/children_reading_boo_baa59212.jpg";
import techImage from "@assets/stock_images/education_technology_60a256c7.jpg";
import finalImage from "@assets/stock_images/children_reading_boo_e5c485b8.jpg";
import heroGirlImage from "@assets/b1c4bbac-f6c3-43a4-a10e-3f538c92d272_1759707915912.png";
import unicornChildImage from "@assets/ChatGPT Image 5 de out. de 2025, 22_28_05_1759716153637.png";

export default function Landing() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [, setLocation] = useLocation();
  const [selectedStory, setSelectedStory] = useState(0);
  const [currentSection, setCurrentSection] = useState("hero");

  const stories = [
    {
      title: "O Reino das Duas Asas",
      genre: "Fantasia",
      topic: "Crase",
      quote:
        "No Reino das Letras, havia duas asas que só voavam juntas: a asa da palavra e a asa do lugar. Quando se encontravam, nascia uma nova força — e o caminho ficava completo.",
      lesson:
        'quando duas palavras pedem o som de um "a" só, união que mostra direção e sentido.',
    },
    {
      title: "O Robô das Partes Iguais",
      genre: "Ficção Científica",
      topic: "Fração",
      quote:
        "O robô F-4 precisava dividir uma barra de energia. Quando cortou em quatro pedaços, entendeu que cada parte era 1/4 do todo. Somando as partes, a barra voltava a ser inteira outra vez.",
      lesson: "a fração representa partes de um todo — 1/4, 1/2, etc.",
    },
    {
      title: "A Viagem dos Cinco Continentes",
      genre: "Aventura",
      topic: "Continentes",
      quote:
        "Maya ganhou um globo e girava se perguntando sobre cada um dos continentes: América, Europa, África, Ásia e Oceania. Cada lugar tinha pessoas, comidas e histórias diferentes, mesmo sendo um único planeta.",
      lesson:
        "existem cinco continentes principais e cada um tem suas características culturais.",
    },
    {
      title: "O Segredo da Planta Brilhante",
      genre: "Mistério",
      topic: "Fotossíntese",
      quote:
        "Tomás achou que sua planta era mágica porque brilhava toda manhã. A avó explicou que ela só estava comendo luz. Assim, ele aprendeu que as plantas se alimentam do sol para crescer.",
      lesson:
        "fotossíntese — as plantas produzem seu alimento com a luz do sol.",
    },
    {
      title: "A Viagem das Três Caravelas",
      genre: "Mangá",
      topic: "Descobrimento do Brasil",
      quote:
        "Em 1500, Pedro Álvares Cabral partiu de Portugal com suas caravelas. Quando avistou uma terra nova, chamou de Ilha de Vera Cruz. O menino Kenji desenhou tudo e aprendeu que era o Brasil nascendo.",
      lesson:
        "o descobrimento do Brasil aconteceu em 1500, com Pedro Álvares Cabral e suas caravelas.",
    },
  ];

  const genres = [
    "Fantasia",
    "Ficção Científica",
    "Aventura",
    "Mistério",
    "Mangá",
  ];

  const testimonials = [
    {
      name: "Felipe Proença",
      role: "Pai do Tom",
      text: "O Tom aprendeu o que é fração rindo. Ele me explicou usando uma história de pizza e ainda disse: 'Viu, pai? 1/2 é quando a gente divide de verdade!'.",
    },
    {
      name: "Ana Carvalho",
      role: "Dono de Escola",
      text: "Os alunos passaram a prestar atenção de outro jeito. As histórias do histórIa despertam curiosidade antes mesmo da explicação do professor.",
    },
    {
      name: "Renata Mendes",
      role: "Mãe do Bento",
      text: "O Bento ficou encantado com a história da fotossíntese. Disse que as plantas 'comem luz' e quis plantar uma flor no mesmo dia.",
    },
    {
      name: "Dona Lurdes",
      role: "Avó",
      text: "Ler as histórias junto com minha neta virou o nosso momento favorito. A gente aprende, ri e conversa sobre o que cada uma ensina.",
    },
    {
      name: "Ricardo Matos",
      role: "Professor",
      text: "Com o histórIa, temas como gramática e ciências deixaram de ser um problema. A turma entende o conteúdo sem perceber que está estudando.",
    },
    {
      name: "Rafael Raimundo",
      role: "Tio do Vicente",
      text: "O Vicente me pediu pra ouvir a história de novo antes de dormir. Quando uma criança quer repetir o que aprendeu, é porque aprendeu de verdade.",
    },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
  });

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const parallaxElements = document.querySelectorAll(".parallax-element");

      parallaxElements.forEach((element, index) => {
        const speed = 0.3 + (index % 4) * 0.15;
        const yPos = scrolled * speed;
        (element as HTMLElement).style.transform = `translateY(${yPos}px)`;
      });

      // Detect current section
      const sections = [
        { id: "hero", element: document.querySelector("#hero") },
        { id: "apresentacao", element: document.querySelector("#apresentacao") },
        { id: "proposito", element: document.querySelector("#proposito") },
        { id: "como-funciona", element: document.querySelector("#como-funciona") },
        { id: "trechos", element: document.querySelector("#trechos") },
        { id: "testemunhos", element: document.querySelector("#testemunhos") },
        { id: "comece", element: document.querySelector("#comece") },
      ];

      for (const section of sections) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setCurrentSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getNavbarColor = () => {
    switch (currentSection) {
      case "hero":
        return "bg-sky-500";
      case "apresentacao":
        return "bg-orange-500";
      case "proposito":
        return "bg-emerald-500";
      case "como-funciona":
        return "bg-red-500";
      case "trechos":
        return "bg-purple-600";
      case "testemunhos":
        return "bg-yellow-500";
      case "comece":
        return "bg-cyan-600";
      default:
        return "bg-sky-500";
    }
  };

  const handleLogin = () => {
    setLocation("/login");
  };

  const handleSignup = () => {
    setLocation("/signup");
  };

  return (
    <div
      ref={parallaxRef}
      className="min-h-screen overflow-hidden relative bg-gray-50"
    >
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
        <svg
          className="parallax-element absolute top-60 right-1/3 w-24 h-24 text-purple-300/40"
          viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="40" fill="currentColor" />
        </svg>

        <svg
          className="parallax-element absolute top-[700px] left-20 w-32 h-32 text-orange-300/40"
          viewBox="0 0 100 100"
        >
          <polygon points="50,10 90,90 10,90" fill="currentColor" />
        </svg>

        <svg
          className="parallax-element absolute top-[1000px] right-16 w-28 h-28 text-cyan-300/40"
          viewBox="0 0 100 100"
        >
          <rect
            x="20"
            y="20"
            width="60"
            height="60"
            fill="currentColor"
            rx="10"
          />
        </svg>

        <svg
          className="parallax-element absolute top-[1400px] left-1/2 w-20 h-20 text-pink-300/40"
          viewBox="0 0 100 100"
        >
          <polygon points="50,20 80,80 20,80" fill="currentColor" />
        </svg>

        <svg
          className="parallax-element absolute top-[1800px] right-1/3 w-36 h-36 text-yellow-300/40"
          viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="35" fill="currentColor" />
        </svg>
      </div>

      {/* Fixed Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${getNavbarColor()}`}
      >
        <div className="container mx-auto px-6 py-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo */}
            <a
              href="#hero"
              className="text-white font-black text-3xl md:text-4xl tracking-tight"
              style={{ fontFamily: "Fredoka, sans-serif" }}
            >
              HISTOR<span className="text-cyan-300">IA</span>
            </a>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-white font-bold text-sm">
              <a
                href="#hero"
                className="hover:opacity-80 transition-opacity"
                data-testid="link-home"
              >
                HOME
              </a>
              <a
                href="#apresentacao"
                className="hover:opacity-80 transition-opacity"
                data-testid="link-apresentacao"
              >
                APRESENTAÇÃO
              </a>
              <a
                href="#proposito"
                className="hover:opacity-80 transition-opacity"
                data-testid="link-proposito"
              >
                PROPÓSITO
              </a>
              <a
                href="#como-funciona"
                className="hover:opacity-80 transition-opacity"
                data-testid="link-como-funciona"
              >
                COMO FUNCIONA
              </a>
              <a
                href="#trechos"
                className="hover:opacity-80 transition-opacity"
                data-testid="link-trechos"
              >
                EXEMPLOS
              </a>
              <a
                href="#testemunhos"
                className="hover:opacity-80 transition-opacity"
                data-testid="link-testemunhos"
              >
                TESTEMUNHOS
              </a>
              <a
                href="#comece"
                className="hover:opacity-80 transition-opacity"
                data-testid="link-comece"
              >
                COMECE AGORA
              </a>
            </nav>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <button
                className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform"
                data-testid="button-facebook"
              >
                <Facebook
                  className="w-5 h-5 text-sky-500"
                  fill="currentColor"
                />
              </button>
              <button
                className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform"
                data-testid="button-twitter"
              >
                <Twitter className="w-5 h-5 text-sky-500" fill="currentColor" />
              </button>
              <button
                className="w-11 h-11 rounded-full bg-red-500 flex items-center justify-center hover:scale-110 transition-transform"
                data-testid="button-youtube"
              >
                <Youtube className="w-5 h-5 text-white" fill="currentColor" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - FUNTYX Style */}
      <section
        id="hero"
        className="relative bg-gradient-to-br from-sky-400 to-sky-500 h-screen overflow-hidden"
      >

        {/* Hero Content */}
        <div className="container mx-auto px-6 pt-32 pb-12 relative z-10 h-full">
          <div className="max-w-7xl mx-auto flex items-start min-h-[600px]">
            {/* Left-aligned Title */}
            <div
              className="text-left space-y-8"
              style={{ "--tw-space-y-reverse": 2 } as React.CSSProperties}
            >
              <h1
                className="font-black text-white"
                style={{
                  fontFamily: "Fredoka, sans-serif",
                  fontSize: "6rem",
                  lineHeight: "1",
                }}
              >
                APRENDER
                <br />
                NUNCA FOI
                <br />
                TÃO DIVERTIDO
              </h1>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <Button
                  size="lg"
                  className="text-lg px-12 py-6 w-full sm:w-auto bg-white hover:bg-orange-500 text-sky-400 shadow-lg rounded-full font-bold border-1 border-white"
                  onClick={handleLogin}
                  data-testid="button-login"
                >
                  <LogIn className="mr-2 w-5 h-5" />
                  Entrar
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-12 py-6 w-full sm:w-auto border-2 border-white bg-transparent text-white hover:bg-orange-500 shadow-lg rounded-full font-bold"
                  onClick={handleSignup}
                  data-testid="button-signup"
                >
                  <UserPlus className="mr-2 w-5 h-5" />
                  Cadastrar
                </Button>
              </div>
            </div>

            {/* Hero Image - positioned at bottom right */}
            <div className="absolute bottom-0 right-0 flex justify-end items-end">
              <img
                src={heroGirlImage}
                alt="Criança feliz com celular"
                className="object-contain"
                style={{ width: "46rem" }}
              />
            </div>

            {/* Decorative Elements */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Cloud 1 */}
              <div className="absolute top-10 right-20 w-32 h-20 bg-white rounded-full opacity-90 blur-sm" />
              <div className="absolute top-14 right-24 w-24 h-16 bg-white rounded-full opacity-90 blur-sm" />

              {/* Cloud 2 */}
              <div className="absolute bottom-60 left-20 w-28 h-18 bg-white rounded-full opacity-90 blur-sm" />
              <div className="absolute bottom-64 left-24 w-20 h-14 bg-white rounded-full opacity-90 blur-sm" />

              {/* Cloud 3 */}
              <div className="absolute bottom-40 right-32 w-36 h-22 bg-white rounded-full opacity-90 blur-sm" />
              <div className="absolute bottom-44 right-38 w-28 h-18 bg-white rounded-full opacity-90 blur-sm" />
            </div>
          </div>
        </div>
      </section>

      {/* Apresentação Section */}
      <section
        id="apresentacao"
        className="relative bg-gradient-to-br from-orange-400 via-yellow-400 to-orange-500 py-20 md:py-28"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Badge, Título e Subtítulo */}
            <div className="text-center mb-12">
              <div
                className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full mb-4"
                data-testid="badge-apresentacao"
              >
                <span
                  className="font-semibold"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Feito com inteligência e imaginação
                </span>
              </div>
              <h2
                className="text-4xl md:text-6xl font-bold text-white mb-4"
                style={{ fontFamily: "Fredoka, sans-serif" }}
                data-testid="title-apresentacao"
              >
                Onde cada tema vira uma história
              </h2>
              <p
                className="text-xl text-white/90 max-w-3xl mx-auto"
                style={{ fontFamily: "Nunito, sans-serif" }}
                data-testid="subtitle-apresentacao"
              >
                Escreva um assunto, descubra uma aventura e aprenda enquanto
                imagina.
              </p>
            </div>

            {/* Cards em 4 colunas */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Coluna 1 */}
              <div
                className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center text-center"
                data-testid="card-apresentacao-1"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#FB923C",
                  }}
                >
                  Mundo Encantado
                </h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Um espaço onde cada aprendizado começa com uma história. Aqui,
                  cada tema ganha vida de forma leve e divertida, misturando
                  imaginação e conhecimento em uma só experiência.
                </p>
              </div>

              {/* Coluna 2 */}
              <div
                className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center text-center"
                data-testid="card-apresentacao-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#FB923C",
                  }}
                >
                  Aprender Brincando
                </h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Tudo o que você quiser entender matemática, ciências,
                  sentimentos ou o mundo ao seu redor, se transforma em uma
                  aventura feita sob medida para você e para o seu jeito de
                  aprender.
                </p>
              </div>

              {/* Coluna 3 */}
              <div
                className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center text-center"
                data-testid="card-apresentacao-3"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#FB923C",
                  }}
                >
                  Escolha Livre
                </h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Você escolhe o tema. Pode ser planetas, floresta amazônica,
                  frações, dinossauros, ou qualquer outro assunto que desperte
                  sua curiosidade e vontade de ter novas descobertas e aprender.
                </p>
              </div>

              {/* Coluna 4 */}
              <div
                className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center text-center"
                data-testid="card-apresentacao-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#FB923C",
                  }}
                >
                  História Viva
                </h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  A inteligência transforma esse tema em uma narrativa única,
                  com personagens, descobertas e lições. No final, você recebe
                  10 perguntas especiais para pensar, imaginar e aprender de
                  verdade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Propósito Section */}
      <section
        id="proposito"
        className="relative bg-gradient-to-br from-emerald-500 via-green-500 to-emerald-600 py-20 md:py-28"
      >
        <div className="container mx-auto px-4 relative z-10">
          {/* Badge, Título e Subtítulo */}
          <div className="text-center mb-12">
            <div
              className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full mb-4"
              data-testid="badge-proposito"
            >
              <span
                className="font-semibold"
                style={{ fontFamily: "Nunito, sans-serif" }}
              >
                Aprender sentindo
              </span>
            </div>
            <h2
              className="text-4xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "Fredoka, sans-serif" }}
              data-testid="title-proposito"
            >
              Histórias que ensinam de verdade
            </h2>
            <p
              className="text-xl text-white/90 max-w-3xl mx-auto"
              style={{ fontFamily: "Nunito, sans-serif" }}
              data-testid="subtitle-proposito"
            >
              Cada história desperta curiosidade, empatia e vontade de aprender.
            </p>
          </div>

          {/* Card principal */}
          <Card className="max-w-7xl mx-auto bg-white shadow-2xl border-0 overflow-visible relative">
            <div className="grid md:grid-cols-3 gap-8 p-8 md:p-12 relative min-h-[300px]">
              {/* Coluna 1 - Texto esquerda */}
              <div className="flex flex-col justify-center z-10">
                <h3
                  className="text-2xl md:text-3xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#10b981",
                  }}
                >
                  Aprender Sentindo
                </h3>
                <p
                  className="text-base md:text-lg text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Aprender por meio de histórias faz o conhecimento ganhar vida.
                  Conteúdo educativo é transformado em uma aventura, onde cada
                  palavras, cada frases ajudam você a entender o que está lendo,
                  sem precisar decorar ou se esforçar demais.
                </p>
              </div>

              {/* Coluna 2 - Imagem central */}
              <div className="relative h-full">
                <div
                  className="absolute left-1/2 transform -translate-x-1/2 w-[150%]"
                  style={{ bottom: "-48px" }}
                >
                  <img
                    src={unicornChildImage}
                    alt="Criança feliz aprendendo"
                    className="w-full h-auto"
                  />
                </div>
              </div>

              {/* Coluna 3 - Texto direita */}
              <div className="flex flex-col justify-center z-10">
                <h3
                  className="text-2xl md:text-3xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#10b981",
                  }}
                >
                  Descobrir Vivendo
                </h3>
                <p
                  className="text-base md:text-lg text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  O objetivo é despertar perguntas, provocar descobertas e
                  mostrar que aprender pode ser leve e divertido. Cada história
                  deixa uma lembrança, e cada lembrança abre espaço para um novo
                  olhar sobre o delicioso mundo do faz de conta.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section
        id="como-funciona"
        className="relative bg-gradient-to-br from-red-500 via-orange-500 to-red-600 py-20 md:py-28"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Badge, Título e Subtítulo */}
            <div className="text-center mb-12">
              <div
                className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full mb-4"
                data-testid="badge-como-funciona"
              >
                <span
                  className="font-semibold"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Passo a passo mágico
                </span>
              </div>
              <h2
                className="text-4xl md:text-6xl font-bold text-white mb-4"
                style={{ fontFamily: "Fredoka, sans-serif" }}
                data-testid="title-como-funciona"
              >
                Como Funciona
              </h2>
              <p
                className="text-xl text-white/90 max-w-3xl mx-auto"
                style={{ fontFamily: "Nunito, sans-serif" }}
                data-testid="subtitle-como-funciona"
              >
                Escreva um tema, leia sua história e descubra o quanto aprender
                pode ser simples e encantador.
              </p>
            </div>

            {/* Cards em 4 colunas */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Coluna 1 */}
              <div
                className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center text-center"
                data-testid="card-como-funciona-1"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <PenLine className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#ef4444",
                  }}
                >
                  Escreva Algo
                </h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Digite qualquer tema, de qualquer matéria. Pode ser sobre
                  animais, planetas, ou o que quiser aprender que a IA vai te
                  ensinar.
                </p>
              </div>

              {/* Coluna 2 */}
              <div
                className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center text-center"
                data-testid="card-como-funciona-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <Wand2 className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#ef4444",
                  }}
                >
                  A IA Cria
                </h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  A IA transforma o tema em uma história feita só pra você, com
                  personagens, aventuras e descobertas.
                </p>
              </div>

              {/* Coluna 3 */}
              <div
                className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center text-center"
                data-testid="card-como-funciona-3"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#ef4444",
                  }}
                >
                  Leia e Sinta
                </h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  A história ensina de um jeito natural, com palavras simples e
                  emoção verdadeira. É aprendizado que toca e fica.
                </p>
              </div>

              {/* Coluna 4 */}
              <div
                className="bg-white rounded-lg p-6 shadow-lg flex flex-col items-center text-center"
                data-testid="card-como-funciona-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "Fredoka, sans-serif",
                    color: "#ef4444",
                  }}
                >
                  Pense e Explore
                </h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Ao final, você recebe 10 perguntas para refletir, imaginar e
                  continuar aprendendo com a sua própria curiosidade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trechos de Histórias Section */}
      <section
        id="trechos"
        className="relative bg-gradient-to-br from-purple-600 via-violet-600 to-purple-700 py-20 md:py-28"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Badge, Título e Subtítulo */}
            <div className="text-center mb-12">
              <div
                className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full mb-4"
                data-testid="badge-trechos"
              >
                <span
                  className="font-semibold"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Exemplos reais de histórias
                </span>
              </div>
              <h2
                className="text-4xl md:text-6xl font-bold text-white mb-4"
                style={{ fontFamily: "Fredoka, sans-serif" }}
                data-testid="title-trechos"
              >
                Histórias que Ensinam
              </h2>
              <p
                className="text-xl text-white/90 max-w-3xl mx-auto"
                style={{ fontFamily: "Nunito, sans-serif" }}
                data-testid="subtitle-trechos"
              >
                Veja como a IA transforma cada tema em uma aventura em diversos
                gêneros de forma educativa.
              </p>
            </div>

            {/* Layout 30% / 70% */}
            <div className="grid md:grid-cols-[30%_70%] gap-8">
              {/* Coluna Esquerda - Botões de Gêneros */}
              <div className="flex flex-col gap-3">
                {genres.map((genre, index) => (
                  <Button
                    key={genre}
                    onClick={() => setSelectedStory(index)}
                    className={`w-full justify-start text-left px-6 flex-1 ${
                      selectedStory === index
                        ? "bg-white text-purple-700 hover:bg-white"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                    data-testid={`button-genre-${index}`}
                  >
                    <span
                      className="font-semibold text-lg"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      {genre}
                    </span>
                  </Button>
                ))}
              </div>

              {/* Coluna Direita - Citação Selecionada */}
              <div>
                <Card className="bg-white p-8 md:p-10 shadow-lg relative">
                  {/* Aspas grandes no topo esquerdo */}
                  <Quote className="absolute top-6 left-6 w-16 h-16 text-purple-200" />

                  <div className="relative z-10 pl-12">
                    <h4
                      className="text-2xl md:text-3xl font-bold mb-2"
                      style={{
                        fontFamily: "Fredoka, sans-serif",
                        color: "#9333ea",
                      }}
                    >
                      {stories[selectedStory].title}
                    </h4>
                    <p
                      className="text-sm text-gray-500 mb-6"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      {stories[selectedStory].genre} –{" "}
                      {stories[selectedStory].topic}
                    </p>
                    <p
                      className="text-lg md:text-xl text-gray-700 italic mb-6 leading-relaxed"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      "{stories[selectedStory].quote}"
                    </p>
                    <p
                      className="text-base text-purple-700 font-semibold"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Ensinamento: {stories[selectedStory].lesson}
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testemunhos"
        className="relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 py-20 md:py-28"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Badge, Título e Subtítulo */}
            <div className="text-center mb-12">
              <div
                className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full mb-4"
                data-testid="badge-testemunhos"
              >
                <span
                  className="font-semibold"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Quem Já Aprendeu
                </span>
              </div>
              <h2
                className="text-4xl md:text-6xl font-bold text-white mb-4"
                style={{ fontFamily: "Fredoka, sans-serif" }}
                data-testid="title-testemunhos"
              >
                Vozes do histórIa
              </h2>
              <p
                className="text-xl text-white/90 max-w-3xl mx-auto"
                style={{ fontFamily: "Nunito, sans-serif" }}
                data-testid="subtitle-testemunhos"
              >
                Crianças, pais e professores contam como aprender virou algo
                leve, divertido e cheio de descobertas dentro do histórIa.
              </p>
            </div>

            {/* Carousel Container */}
            <div className="relative">
              {/* Navigation Buttons */}
              <Button
                onClick={scrollPrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-12 h-12 rounded-full bg-white text-yellow-600 hover:bg-white/90 shadow-lg"
                size="icon"
                data-testid="button-testimonial-prev"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button
                onClick={scrollNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-12 h-12 rounded-full bg-white text-yellow-600 hover:bg-white/90 shadow-lg"
                size="icon"
                data-testid="button-testimonial-next"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>

              {/* Embla Carousel */}
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex gap-6">
                  {testimonials.map((testimonial, index) => (
                    <div
                      key={index}
                      className="flex-[0_0_calc(25%-18px)] min-w-0"
                      data-testid={`testimonial-card-${index}`}
                    >
                      <Card className="bg-white p-6 shadow-lg h-full">
                        <div className="flex flex-col h-full">
                          <Quote className="w-10 h-10 text-yellow-300 mb-4" />
                          <p
                            className="text-gray-700 leading-relaxed mb-6 flex-1"
                            style={{ fontFamily: "Nunito, sans-serif" }}
                          >
                            "{testimonial.text}"
                          </p>
                          <div>
                            <p
                              className="font-bold text-yellow-600 mb-1"
                              style={{ fontFamily: "Fredoka, sans-serif" }}
                            >
                              {testimonial.name}
                            </p>
                            <p
                              className="text-sm text-gray-500"
                              style={{ fontFamily: "Nunito, sans-serif" }}
                            >
                              {testimonial.role}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        id="comece"
        className="relative bg-gradient-to-br from-cyan-500 via-teal-500 to-cyan-600 py-20 md:py-28 overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Badge, Título e Subtítulo - Centralizados */}
            <div className="text-center mb-12">
              <div
                className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full mb-4"
                data-testid="badge-comece"
              >
                <span
                  className="font-semibold"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Quem Já Aprendeu
                </span>
              </div>
              <h2
                className="text-4xl md:text-6xl font-bold text-white mb-4"
                style={{ fontFamily: "Fredoka, sans-serif" }}
                data-testid="title-comece"
              >
                Vozes do história
              </h2>
              <p
                className="text-xl text-white/90 max-w-3xl mx-auto"
                style={{ fontFamily: "Nunito, sans-serif" }}
                data-testid="subtitle-comece"
              >
                Crianças, pais e professores contam como aprender virou algo
                leve, divertido e cheio de descobertas dentro do história.
              </p>
            </div>

            {/* Conteúdo em duas colunas */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Column - Text and Buttons */}
              <div className="text-white">
                <p
                  className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Porque seu filho merece aprender com significado, não por
                  obrigação. No histórIa, cada tema vira uma aventura que
                  desperta perguntas, risadas e descobertas reais. Aqui,
                  aprender é sentir, imaginar e entender o mundo com brilho nos
                  olhos — do jeito que toda infância deveria ser.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="text-lg px-12 py-6 w-full sm:w-auto bg-white hover:bg-cyan-400 text-cyan-500 shadow-lg rounded-full font-bold border-1 border-white"
                    onClick={handleLogin}
                    data-testid="button-cta-login"
                  >
                    <LogIn className="mr-2 w-5 h-5" />
                    Entrar
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg px-12 py-6 w-full sm:w-auto border-2 border-white bg-transparent text-white hover:bg-cyan-400 shadow-lg rounded-full font-bold"
                    onClick={handleSignup}
                    data-testid="button-cta-signup"
                  >
                    <UserPlus className="mr-2 w-5 h-5" />
                    Cadastrar
                  </Button>
                </div>
              </div>

              {/* Right Column - Visual/Image */}
              <div className="relative">
                <div className="relative">
                  <img
                    src={heroGirlImage}
                    alt="Criança aprendendo com história"
                    className="w-full h-auto rounded-2xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/20 via-transparent to-transparent rounded-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
              {/* About HISTOR IA */}
              <div className="lg:col-span-2">
                <div
                  className="text-gray-800 font-black text-3xl mb-4"
                  style={{ fontFamily: "Fredoka, sans-serif" }}
                >
                  HISTOR<span className="text-cyan-500">IA</span>
                </div>
                <p
                  className="text-gray-600 text-base mb-6 leading-relaxed"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Transformando aprendizado em aventura. Histórias personalizadas
                  criadas com inteligência artificial para despertar a curiosidade
                  e o amor pelo conhecimento em cada criança.
                </p>
                {/* Social Icons */}
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="text-gray-600 hover:text-cyan-600 transition-colors"
                    data-testid="footer-twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-cyan-600 transition-colors"
                    data-testid="footer-facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-cyan-600 transition-colors"
                    data-testid="footer-instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-cyan-600 transition-colors"
                    data-testid="footer-youtube"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Navegação */}
              <div>
                <h3
                  className="text-gray-800 font-bold text-sm uppercase mb-4"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Navegação
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#hero"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href="#apresentacao"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Apresentação
                    </a>
                  </li>
                  <li>
                    <a
                      href="#proposito"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Propósito
                    </a>
                  </li>
                  <li>
                    <a
                      href="#como-funciona"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Como Funciona
                    </a>
                  </li>
                </ul>
              </div>

              {/* Recursos */}
              <div>
                <h3
                  className="text-gray-800 font-bold text-sm uppercase mb-4"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Recursos
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#trechos"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Exemplos de Histórias
                    </a>
                  </li>
                  <li>
                    <a
                      href="#testemunhos"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Testemunhos
                    </a>
                  </li>
                  <li>
                    <a
                      href="#comece"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Comece Agora
                    </a>
                  </li>
                </ul>
              </div>

              {/* Suporte */}
              <div>
                <h3
                  className="text-gray-800 font-bold text-sm uppercase mb-4"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Suporte
                </h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Ajuda
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Contato
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Política de Privacidade
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-cyan-600 transition-colors"
                      style={{ fontFamily: "Nunito, sans-serif" }}
                    >
                      Termos de Uso
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-300 pt-8">
              <p
                className="text-gray-500 text-sm text-center"
                style={{ fontFamily: "Nunito, sans-serif" }}
              >
                © 2025 HISTOR<span className="text-cyan-500">IA</span>. Todos os
                direitos reservados. Desenvolvido por{" "}
                <a
                  href="https://www.linkedin.com/in/felipefraul/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-600 hover:text-cyan-700 font-semibold"
                >
                  Felipe Fraul
                </a>{" "}
                em vibe coding.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

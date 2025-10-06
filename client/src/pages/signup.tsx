import { useState } from "react";
import { useLocation } from "wouter";
import { UserPlus, Heart, Star, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

const SUBJECTS = [
  { value: "ciencias", label: "Ciências", icon: "🔬" },
  { value: "matematica", label: "Matemática", icon: "🔢" },
  { value: "historia", label: "História", icon: "📚" },
  { value: "geografia", label: "Geografia", icon: "🌍" },
  { value: "portugues", label: "Português", icon: "📝" },
  { value: "artes", label: "Artes", icon: "🎨" },
  { value: "educacao_fisica", label: "Educação Física", icon: "⚽" },
  { value: "ingles", label: "Inglês", icon: "🌐" },
];

const READING_LEVELS = [
  { value: "iniciante", label: "Iniciante", desc: "Começando a ler" },
  { value: "intermediario", label: "Intermediário", desc: "Lê com fluência" },
  { value: "avancado", label: "Avançado", desc: "Lê textos complexos" },
];

export default function Signup() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [childName, setChildName] = useState("");
  const [childEmail, setChildEmail] = useState("");
  const [age, setAge] = useState("");
  const [favoriteSubjects, setFavoriteSubjects] = useState<string[]>([]);
  const [readingLevel, setReadingLevel] = useState("");
  const [parentEmail1, setParentEmail1] = useState("");
  const [parentEmail2, setParentEmail2] = useState("");

  const toggleSubject = (subject: string) => {
    setFavoriteSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const canProceedStep1 = () => {
    return (
      email.trim().length > 0 &&
      email.includes("@") &&
      password.length >= 6 &&
      firstName.trim().length > 0 &&
      lastName.trim().length > 0
    );
  };

  const canProceedStep2 = () => {
    return (
      childName.trim().length > 0 &&
      childEmail.trim().length > 0 &&
      childEmail.includes("@") &&
      age.trim().length > 0 &&
      parseInt(age) >= 8 &&
      parseInt(age) <= 12
    );
  };

  const canProceedStep3 = () => {
    return favoriteSubjects.length > 0 && readingLevel.length > 0;
  };

  const canProceedStep4 = () => {
    const hasValidParent1 = parentEmail1.trim().length > 0 && parentEmail1.includes("@");
    const hasValidParent2 = parentEmail2.trim().length > 0 && parentEmail2.includes("@");
    return hasValidParent1 || hasValidParent2;
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      await apiRequest("/api/register", "POST", {
        email,
        password,
        firstName,
        lastName,
        childName,
        childEmail,
        age: parseInt(age),
        favoriteSubjects,
        readingLevel,
        parentEmail1,
        parentEmail2,
      });

      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      
      toast({
        title: "Cadastro realizado!",
        description: "Bem-vindo ao HISTOR IA!",
      });
      
      setLocation("/");
    } catch (error: any) {
      toast({
        title: "Erro ao cadastrar",
        description: error.message || "Ocorreu um erro ao criar sua conta",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const stepIcons = [
    <UserPlus className="w-8 h-8 text-white" key="1" />,
    <Heart className="w-8 h-8 text-white" key="2" />,
    <Star className="w-8 h-8 text-white" key="3" />,
    <Mail className="w-8 h-8 text-white" key="4" />,
  ];

  const stepTitles = [
    "Seus Dados",
    "Sobre a Criança",
    "Interesses",
    "Responsáveis",
  ];

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-orange-400 via-yellow-400 to-orange-500 overflow-hidden">
      {/* Glow effects */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-yellow-300/30 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-orange-300/30 rounded-full blur-3xl" />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 py-12">
        <Card className="w-full max-w-2xl p-8 md:p-12 bg-white shadow-2xl">
          {/* Logo */}
          <div className="text-center mb-6">
            <h1
              className="text-3xl md:text-4xl font-black text-gray-800"
              style={{ fontFamily: "Fredoka, sans-serif" }}
            >
              HISTOR<span className="text-orange-500">IA</span>
            </h1>
          </div>

          <h2
            className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-2"
            style={{ fontFamily: "Fredoka, sans-serif" }}
          >
            Criar Conta
          </h2>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                      s <= step
                        ? "bg-gradient-to-r from-orange-500 to-yellow-500"
                        : "bg-gray-300"
                    }`}
                  >
                    {stepIcons[s - 1]}
                  </div>
                  {s < 4 && (
                    <div
                      className={`h-1 w-full ${
                        s < step ? "bg-gradient-to-r from-orange-500 to-yellow-500" : "bg-gray-300"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <p
              className="text-center text-gray-600 font-semibold"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              Etapa {step} de 4: {stepTitles[step - 1]}
            </p>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" style={{ fontFamily: "Nunito, sans-serif" }}>
                    Nome
                  </Label>
                  <Input
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Seu nome"
                    data-testid="input-first-name"
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName" style={{ fontFamily: "Nunito, sans-serif" }}>
                    Sobrenome
                  </Label>
                  <Input
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Seu sobrenome"
                    data-testid="input-last-name"
                    className="h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" style={{ fontFamily: "Nunito, sans-serif" }}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  data-testid="input-email"
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" style={{ fontFamily: "Nunito, sans-serif" }}>
                  Senha
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  data-testid="input-password"
                  className="h-12"
                />
              </div>

              <Button
                onClick={() => setStep(2)}
                className="w-full text-lg px-12 py-6 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 shadow-lg rounded-full font-bold text-white"
                size="lg"
                disabled={!canProceedStep1()}
                data-testid="button-next-1"
                style={{ fontFamily: "Nunito, sans-serif" }}
              >
                Próximo
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="childName" style={{ fontFamily: "Nunito, sans-serif" }}>
                  Nome da criança
                </Label>
                <Input
                  id="childName"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Nome da criança"
                  data-testid="input-child-name"
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="childEmail" style={{ fontFamily: "Nunito, sans-serif" }}>
                  Email da criança
                </Label>
                <Input
                  id="childEmail"
                  type="email"
                  value={childEmail}
                  onChange={(e) => setChildEmail(e.target.value)}
                  placeholder="email@crianca.com"
                  data-testid="input-child-email"
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age" style={{ fontFamily: "Nunito, sans-serif" }}>
                  Idade (8-12 anos)
                </Label>
                <Input
                  id="age"
                  type="number"
                  min="8"
                  max="12"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="10"
                  data-testid="input-age"
                  className="h-12"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="w-full text-lg px-12 py-6 rounded-full font-bold"
                  size="lg"
                  data-testid="button-back-2"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Voltar
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="w-full text-lg px-12 py-6 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 shadow-lg rounded-full font-bold text-white"
                  size="lg"
                  disabled={!canProceedStep2()}
                  data-testid="button-next-2"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Próximo
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <Label className="mb-4" style={{ fontFamily: "Nunito, sans-serif" }}>
                  Matérias favoritas
                </Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {SUBJECTS.map((subject) => (
                    <button
                      key={subject.value}
                      type="button"
                      onClick={() => toggleSubject(subject.value)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        favoriteSubjects.includes(subject.value)
                          ? "border-orange-500 bg-orange-50"
                          : "border-gray-300 hover:border-orange-300"
                      }`}
                      data-testid={`subject-${subject.value}`}
                    >
                      <div className="text-2xl mb-1">{subject.icon}</div>
                      <div className="text-sm font-semibold" style={{ fontFamily: "Nunito, sans-serif" }}>
                        {subject.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <Label style={{ fontFamily: "Nunito, sans-serif" }}>Nível de Leitura</Label>
                <RadioGroup value={readingLevel} onValueChange={setReadingLevel}>
                  {READING_LEVELS.map((level) => (
                    <div
                      key={level.value}
                      className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-orange-50 transition-colors"
                    >
                      <RadioGroupItem
                        value={level.value}
                        id={level.value}
                        data-testid={`reading-level-${level.value}`}
                      />
                      <Label htmlFor={level.value} className="flex-1 cursor-pointer" style={{ fontFamily: "Nunito, sans-serif" }}>
                        <div className="font-semibold">{level.label}</div>
                        <div className="text-sm text-gray-600">{level.desc}</div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="w-full text-lg px-12 py-6 rounded-full font-bold"
                  size="lg"
                  data-testid="button-back-3"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Voltar
                </Button>
                <Button
                  onClick={() => setStep(4)}
                  className="w-full text-lg px-12 py-6 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 shadow-lg rounded-full font-bold text-white"
                  size="lg"
                  disabled={!canProceedStep3()}
                  data-testid="button-next-3"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Próximo
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="parentEmail1" style={{ fontFamily: "Nunito, sans-serif" }}>
                  Email do Responsável 1
                </Label>
                <Input
                  id="parentEmail1"
                  type="email"
                  value={parentEmail1}
                  onChange={(e) => setParentEmail1(e.target.value)}
                  placeholder="pai@email.com"
                  data-testid="input-parent-email-1"
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="parentEmail2" style={{ fontFamily: "Nunito, sans-serif" }}>
                  Email do Responsável 2 (opcional)
                </Label>
                <Input
                  id="parentEmail2"
                  type="email"
                  value={parentEmail2}
                  onChange={(e) => setParentEmail2(e.target.value)}
                  placeholder="mae@email.com"
                  data-testid="input-parent-email-2"
                  className="h-12"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep(3)}
                  variant="outline"
                  className="w-full text-lg px-12 py-6 rounded-full font-bold"
                  size="lg"
                  data-testid="button-back-4"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  Voltar
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="w-full text-lg px-12 py-6 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 shadow-lg rounded-full font-bold text-white"
                  size="lg"
                  disabled={!canProceedStep4() || isLoading}
                  data-testid="button-submit-signup"
                  style={{ fontFamily: "Nunito, sans-serif" }}
                >
                  {isLoading ? (
                    "Criando conta..."
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Criar Conta
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600" style={{ fontFamily: "Nunito, sans-serif" }}>
              Já tem uma conta?{" "}
              <button
                onClick={() => setLocation("/login")}
                className="text-orange-600 font-semibold hover:text-orange-700"
                data-testid="link-login"
              >
                Entrar
              </button>
            </p>
          </div>

          <div className="mt-4">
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

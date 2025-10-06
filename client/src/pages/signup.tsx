import { useState } from "react";
import { useLocation } from "wouter";
import { UserPlus, Heart, BookOpen, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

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

  // Etapa 1: Seus Dados (Responsável Principal)
  const [parentName, setParentName] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Etapa 2: Dados da Criança
  const [childName, setChildName] = useState("");
  const [childEmail, setChildEmail] = useState("");
  const [age, setAge] = useState("");

  // Etapa 3: Nível de Leitura
  const [readingLevel, setReadingLevel] = useState("");

  // Etapa 4: Outros Responsáveis
  const [responsible1Name, setResponsible1Name] = useState("");
  const [responsible1Email, setResponsible1Email] = useState("");
  const [responsible2Name, setResponsible2Name] = useState("");
  const [responsible2Email, setResponsible2Email] = useState("");

  const isValidEmail = (email: string): boolean => {
    if (!email || email.trim() === "") return true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const canProceedStep1 = () => {
    return (
      parentName.trim().length > 0 &&
      parentEmail.trim().length > 0 &&
      isValidEmail(parentEmail) &&
      email.trim().length > 0 &&
      email.includes("@") &&
      password.length >= 6
    );
  };

  const canProceedStep2 = () => {
    return childName.trim().length > 0;
  };

  const canProceedStep3 = () => {
    return readingLevel.length > 0;
  };

  const canProceedStep4 = () => {
    // Etapa 4 é toda opcional, mas validar emails se preenchidos
    const valid1 = !responsible1Email || isValidEmail(responsible1Email);
    const valid2 = !responsible2Email || isValidEmail(responsible2Email);
    return valid1 && valid2;
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      // Separar firstName e lastName do parentName
      const nameParts = parentName.trim().split(" ");
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(" ") || firstName;

      await apiRequest("/api/register", "POST", {
        email,
        password,
        firstName,
        lastName,
        parentName,
        parentEmail,
        childName,
        childEmail: childEmail.trim() || "",
        age: age.trim() ? parseInt(age) : null,
        readingLevel,
        responsible1Name: responsible1Name.trim() || "",
        responsible1Email: responsible1Email.trim() || "",
        responsible2Name: responsible2Name.trim() || "",
        responsible2Email: responsible2Email.trim() || "",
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
    <BookOpen className="w-8 h-8 text-white" key="3" />,
    <Users className="w-8 h-8 text-white" key="4" />,
  ];

  const stepTitles = [
    "Seus Dados",
    "Dados da Criança",
    "Nível de Leitura",
    "Outros Responsáveis",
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

          {/* Etapa 1: Seus Dados (Responsável Principal) */}
          {step === 1 && (
            <div className="space-y-6">
              <Alert className="bg-orange-50 border-orange-200">
                <Info className="h-4 w-4 text-orange-600" />
                <AlertDescription className="text-orange-800">
                  Preencha seus dados como responsável pela criança (pai, mãe ou responsável legal).
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <Label htmlFor="parentName" className="text-base font-semibold">
                  Seu Nome Completo
                </Label>
                <Input
                  id="parentName"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Digite seu nome completo"
                  data-testid="input-parent-name"
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="parentEmail" className="text-base font-semibold">
                  Seu Email
                </Label>
                <Input
                  id="parentEmail"
                  type="email"
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  placeholder="seu@email.com"
                  data-testid="input-parent-email"
                  className="h-12 text-base"
                />
              </div>

              <div className="border-t pt-4 mt-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>Dados de acesso à plataforma:</strong>
                </p>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-base font-semibold">
                      Email para Login
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@login.com"
                      data-testid="input-email"
                      className="h-12 text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-base font-semibold">
                      Senha
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      data-testid="input-password"
                      className="h-12 text-base"
                    />
                  </div>
                </div>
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

          {/* Etapa 2: Dados da Criança */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="childName" className="text-base font-semibold">
                  Nome da Criança
                </Label>
                <Input
                  id="childName"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Digite o nome da criança"
                  data-testid="input-child-name"
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="childEmail" className="text-base font-semibold">
                  Email da Criança (opcional)
                </Label>
                <Input
                  id="childEmail"
                  type="email"
                  value={childEmail}
                  onChange={(e) => setChildEmail(e.target.value)}
                  placeholder="email@crianca.com (opcional)"
                  data-testid="input-child-email"
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age" className="text-base font-semibold">
                  Idade da Criança (opcional)
                </Label>
                <Input
                  id="age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Digite a idade (opcional)"
                  data-testid="input-age"
                  className="h-12 text-base"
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

          {/* Etapa 3: Nível de Leitura (SOMENTE) */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-semibold">Nível de Leitura da Criança</Label>
                <RadioGroup value={readingLevel} onValueChange={setReadingLevel}>
                  {READING_LEVELS.map((level) => (
                    <div
                      key={level.value}
                      className="flex items-center space-x-3 p-4 rounded-lg border-2 hover-elevate transition-colors"
                    >
                      <RadioGroupItem
                        value={level.value}
                        id={level.value}
                        data-testid={`reading-level-${level.value}`}
                      />
                      <Label htmlFor={level.value} className="flex-1 cursor-pointer" style={{ fontFamily: "Nunito, sans-serif" }}>
                        <div className="font-semibold text-base">{level.label}</div>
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

          {/* Etapa 4: Outros Responsáveis */}
          {step === 4 && (
            <div className="space-y-6">
              <Alert className="bg-blue-50 border-blue-200">
                <Info className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-800">
                  Todos os campos desta etapa são opcionais. Adicione outros responsáveis que devem receber notificações sobre o progresso da criança.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <p className="font-semibold text-gray-700">Responsável Adicional 1</p>
                
                <div className="space-y-2">
                  <Label htmlFor="responsible1Name" className="text-base font-semibold">
                    Nome (opcional)
                  </Label>
                  <Input
                    id="responsible1Name"
                    value={responsible1Name}
                    onChange={(e) => setResponsible1Name(e.target.value)}
                    placeholder="Nome do responsável (opcional)"
                    data-testid="input-responsible1-name"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="responsible1Email" className="text-base font-semibold">
                    Email (opcional)
                  </Label>
                  <Input
                    id="responsible1Email"
                    type="email"
                    value={responsible1Email}
                    onChange={(e) => setResponsible1Email(e.target.value)}
                    placeholder="email@responsavel1.com (opcional)"
                    data-testid="input-responsible1-email"
                    className="h-12 text-base"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <p className="font-semibold text-gray-700">Responsável Adicional 2</p>
                
                <div className="space-y-2">
                  <Label htmlFor="responsible2Name" className="text-base font-semibold">
                    Nome (opcional)
                  </Label>
                  <Input
                    id="responsible2Name"
                    value={responsible2Name}
                    onChange={(e) => setResponsible2Name(e.target.value)}
                    placeholder="Nome do responsável (opcional)"
                    data-testid="input-responsible2-name"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="responsible2Email" className="text-base font-semibold">
                    Email (opcional)
                  </Label>
                  <Input
                    id="responsible2Email"
                    type="email"
                    value={responsible2Email}
                    onChange={(e) => setResponsible2Email(e.target.value)}
                    placeholder="email@responsavel2.com (opcional)"
                    data-testid="input-responsible2-email"
                    className="h-12 text-base"
                  />
                </div>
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

import { useState } from "react";
import { useLocation } from "wouter";
import { BookOpen, UserPlus, Heart, Star, BookMarked, Sparkles } from "lucide-react";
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

  // Step 1: Account info
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // Step 2: Child info
  const [childName, setChildName] = useState("");
  const [childEmail, setChildEmail] = useState("");
  const [age, setAge] = useState("");

  // Step 3: Preferences
  const [favoriteSubjects, setFavoriteSubjects] = useState<string[]>([]);
  const [readingLevel, setReadingLevel] = useState("");

  // Step 4: Parent emails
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

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-primary/5 via-background to-accent/5">
      <Card className="w-full max-w-2xl p-8 md:p-12 rounded-3xl shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"></div>
            <div className="relative p-6 bg-primary/10 rounded-full">
              <BookOpen className="w-16 h-16 text-primary" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-2 text-center">
          Criar Conta
        </h1>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full mx-1 ${
                  s <= step ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Etapa {step} de 4
          </p>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <UserPlus className="w-12 h-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
                Seus Dados
              </h2>
              <p className="text-muted-foreground">
                Crie sua conta para começar
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Nome</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Seu nome"
                  data-testid="input-first-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Sobrenome</Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Seu sobrenome"
                  data-testid="input-last-name"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                data-testid="input-password"
              />
            </div>

            <Button
              onClick={() => setStep(2)}
              className="w-full"
              size="lg"
              disabled={!canProceedStep1()}
              data-testid="button-next-1"
            >
              Próximo
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Heart className="w-12 h-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
                Sobre a Criança
              </h2>
              <p className="text-muted-foreground">
                Vamos personalizar a experiência
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="childName">Nome da criança</Label>
              <Input
                id="childName"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                placeholder="Nome da criança"
                data-testid="input-child-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="childEmail">Email da criança</Label>
              <Input
                id="childEmail"
                type="email"
                value={childEmail}
                onChange={(e) => setChildEmail(e.target.value)}
                placeholder="email@crianca.com"
                data-testid="input-child-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Idade (8-12 anos)</Label>
              <Input
                id="age"
                type="number"
                min="8"
                max="12"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="10"
                data-testid="input-age"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="w-full"
                size="lg"
                data-testid="button-back-2"
              >
                Voltar
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="w-full"
                size="lg"
                disabled={!canProceedStep2()}
                data-testid="button-next-2"
              >
                Próximo
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Star className="w-12 h-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
                Interesses
              </h2>
              <p className="text-muted-foreground">
                Quais matérias você mais gosta?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {SUBJECTS.map((subject) => (
                <button
                  key={subject.value}
                  type="button"
                  onClick={() => toggleSubject(subject.value)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    favoriteSubjects.includes(subject.value)
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                  data-testid={`subject-${subject.value}`}
                >
                  <div className="text-2xl mb-1">{subject.icon}</div>
                  <div className="text-sm font-semibold">{subject.label}</div>
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-4">
              <Label>Nível de Leitura</Label>
              <RadioGroup value={readingLevel} onValueChange={setReadingLevel}>
                {READING_LEVELS.map((level) => (
                  <div
                    key={level.value}
                    className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                  >
                    <RadioGroupItem
                      value={level.value}
                      id={level.value}
                      data-testid={`reading-level-${level.value}`}
                    />
                    <Label htmlFor={level.value} className="flex-1 cursor-pointer">
                      <div className="font-semibold">{level.label}</div>
                      <div className="text-sm text-muted-foreground">{level.desc}</div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(2)}
                variant="outline"
                className="w-full"
                size="lg"
                data-testid="button-back-3"
              >
                Voltar
              </Button>
              <Button
                onClick={() => setStep(4)}
                className="w-full"
                size="lg"
                disabled={!canProceedStep3()}
                data-testid="button-next-3"
              >
                Próximo
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <BookMarked className="w-12 h-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
                Contatos dos Responsáveis
              </h2>
              <p className="text-muted-foreground">
                Pelo menos um email é obrigatório
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="parentEmail1">Email do Responsável 1</Label>
              <Input
                id="parentEmail1"
                type="email"
                value={parentEmail1}
                onChange={(e) => setParentEmail1(e.target.value)}
                placeholder="pai@email.com"
                data-testid="input-parent-email-1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="parentEmail2">Email do Responsável 2 (opcional)</Label>
              <Input
                id="parentEmail2"
                type="email"
                value={parentEmail2}
                onChange={(e) => setParentEmail2(e.target.value)}
                placeholder="mae@email.com"
                data-testid="input-parent-email-2"
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(3)}
                variant="outline"
                className="w-full"
                size="lg"
                data-testid="button-back-4"
              >
                Voltar
              </Button>
              <Button
                onClick={handleSubmit}
                className="w-full"
                size="lg"
                disabled={!canProceedStep4() || isLoading}
                data-testid="button-submit-signup"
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

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Já tem uma conta?{" "}
            <button
              onClick={() => setLocation("/login")}
              className="text-primary font-semibold hover:underline"
              data-testid="link-login"
            >
              Entrar
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
}

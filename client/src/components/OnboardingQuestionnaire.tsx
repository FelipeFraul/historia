import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Alert, AlertDescription } from "./ui/alert";
import { Info } from "lucide-react";

interface OnboardingData {
  parentName: string;
  parentEmail: string;
  childName: string;
  childEmail: string;
  age: string;
  readingLevel: string;
  responsible1Name: string;
  responsible1Email: string;
  responsible2Name: string;
  responsible2Email: string;
}

interface OnboardingQuestionnaireProps {
  onComplete: (data: OnboardingData) => void;
}

export default function OnboardingQuestionnaire({ onComplete }: OnboardingQuestionnaireProps) {
  const [step, setStep] = useState(1);
  const [parentName, setParentName] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [childName, setChildName] = useState("");
  const [childEmail, setChildEmail] = useState("");
  const [age, setAge] = useState("");
  const [readingLevel, setReadingLevel] = useState("");
  const [responsible1Name, setResponsible1Name] = useState("");
  const [responsible1Email, setResponsible1Email] = useState("");
  const [responsible2Name, setResponsible2Name] = useState("");
  const [responsible2Email, setResponsible2Email] = useState("");

  const handleSubmit = () => {
    onComplete({
      parentName,
      parentEmail,
      childName,
      childEmail: childEmail.trim() || "",
      age,
      readingLevel,
      responsible1Name: responsible1Name.trim() || "",
      responsible1Email: responsible1Email.trim() || "",
      responsible2Name: responsible2Name.trim() || "",
      responsible2Email: responsible2Email.trim() || "",
    });
  };

  const isValidEmail = (email: string): boolean => {
    if (!email || email.trim() === "") return true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const canProceed = () => {
    if (step === 1) {
      return parentName.trim().length > 0 && 
             parentEmail.trim().length > 0 && 
             isValidEmail(parentEmail);
    }
    if (step === 2) return childName.trim().length > 0;
    if (step === 3) return readingLevel.length > 0;
    if (step === 4) {
      const valid1 = !responsible1Email || isValidEmail(responsible1Email);
      const valid2 = !responsible2Email || isValidEmail(responsible2Email);
      return valid1 && valid2;
    }
    return false;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-2xl p-8 md:p-12 rounded-3xl shadow-xl">
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full ${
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
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3" data-testid="text-step-title">
                Seus Dados 👤
              </h2>
              <p className="text-lg text-muted-foreground" data-testid="text-step-description">
                Informe seus dados (pai ou mãe responsável)
              </p>
            </div>

            <Alert className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
              <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <AlertDescription className="text-sm text-blue-800 dark:text-blue-300">
                Precisamos dos dados do responsável principal que está criando a conta.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="parentName" className="text-base font-semibold">
                  Seu Nome Completo
                </Label>
                <Input
                  id="parentName"
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Digite seu nome completo"
                  data-testid="input-parentName"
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
                  placeholder="exemplo@email.com"
                  data-testid="input-parentEmail"
                  className="h-12 text-base"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3" data-testid="text-step-title">
                Dados da Criança 👧👦
              </h2>
              <p className="text-lg text-muted-foreground" data-testid="text-step-description">
                Informações da criança que usará a plataforma
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="childName" className="text-base font-semibold">
                  Nome da Criança
                </Label>
                <Input
                  id="childName"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Nome completo da criança"
                  data-testid="input-childName"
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
                  placeholder="exemplo@email.com (opcional)"
                  data-testid="input-childEmail"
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
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3" data-testid="text-step-title">
                Nível de Leitura 📚
              </h2>
              <p className="text-lg text-muted-foreground" data-testid="text-step-description">
                Escolha o nível que melhor descreve a criança
              </p>
            </div>

            <RadioGroup value={readingLevel} onValueChange={setReadingLevel}>
              <div className="space-y-3">
                <label
                  htmlFor="beginner"
                  className={`flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all hover-elevate ${
                    readingLevel === "beginner"
                      ? "bg-primary/10 border-primary"
                      : "bg-card border-card-border"
                  }`}
                >
                  <RadioGroupItem value="beginner" id="beginner" className="mt-1" data-testid="radio-level-beginner" />
                  <div className="ml-3">
                    <p className="font-semibold text-foreground">Iniciante</p>
                    <p className="text-sm text-muted-foreground">
                      Está aprendendo a ler, gosta de histórias simples
                    </p>
                  </div>
                </label>

                <label
                  htmlFor="intermediate"
                  className={`flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all hover-elevate ${
                    readingLevel === "intermediate"
                      ? "bg-primary/10 border-primary"
                      : "bg-card border-card-border"
                  }`}
                >
                  <RadioGroupItem value="intermediate" id="intermediate" className="mt-1" data-testid="radio-level-intermediate" />
                  <div className="ml-3">
                    <p className="font-semibold text-foreground">Intermediário</p>
                    <p className="text-sm text-muted-foreground">
                      Lê com alguma fluência e compreensão
                    </p>
                  </div>
                </label>

                <label
                  htmlFor="advanced"
                  className={`flex items-start p-4 rounded-xl border-2 cursor-pointer transition-all hover-elevate ${
                    readingLevel === "advanced"
                      ? "bg-primary/10 border-primary"
                      : "bg-card border-card-border"
                  }`}
                >
                  <RadioGroupItem value="advanced" id="advanced" className="mt-1" data-testid="radio-level-advanced" />
                  <div className="ml-3">
                    <p className="font-semibold text-foreground">Avançado</p>
                    <p className="text-sm text-muted-foreground">
                      Lê fluentemente e adora histórias longas
                    </p>
                  </div>
                </label>
              </div>
            </RadioGroup>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3" data-testid="text-step-title">
                Outros Responsáveis 👨‍👩‍👧‍👦
              </h2>
              <p className="text-lg text-muted-foreground" data-testid="text-step-description">
                Adicione outros responsáveis (todos opcionais)
              </p>
            </div>

            <Alert className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
              <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <AlertDescription className="text-sm text-blue-800 dark:text-blue-300">
                Você pode adicionar até 2 outros responsáveis para receberem informações sobre o progresso da criança. Todos os campos são opcionais.
              </AlertDescription>
            </Alert>

            <div className="space-y-6">
              <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold text-foreground">Responsável 1 (opcional)</h3>
                <div className="space-y-2">
                  <Label htmlFor="responsible1Name" className="text-base">
                    Nome Completo
                  </Label>
                  <Input
                    id="responsible1Name"
                    type="text"
                    value={responsible1Name}
                    onChange={(e) => setResponsible1Name(e.target.value)}
                    placeholder="Nome completo (opcional)"
                    data-testid="input-responsible1Name"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="responsible1Email" className="text-base">
                    Email
                  </Label>
                  <Input
                    id="responsible1Email"
                    type="email"
                    value={responsible1Email}
                    onChange={(e) => setResponsible1Email(e.target.value)}
                    placeholder="exemplo@email.com (opcional)"
                    data-testid="input-responsible1Email"
                    className="h-12 text-base"
                  />
                </div>
              </div>

              <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold text-foreground">Responsável 2 (opcional)</h3>
                <div className="space-y-2">
                  <Label htmlFor="responsible2Name" className="text-base">
                    Nome Completo
                  </Label>
                  <Input
                    id="responsible2Name"
                    type="text"
                    value={responsible2Name}
                    onChange={(e) => setResponsible2Name(e.target.value)}
                    placeholder="Nome completo (opcional)"
                    data-testid="input-responsible2Name"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="responsible2Email" className="text-base">
                    Email
                  </Label>
                  <Input
                    id="responsible2Email"
                    type="email"
                    value={responsible2Email}
                    onChange={(e) => setResponsible2Email(e.target.value)}
                    placeholder="exemplo@email.com (opcional)"
                    data-testid="input-responsible2Email"
                    className="h-12 text-base"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-8">
          {step > 1 && (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              data-testid="button-back"
              className="flex-1"
            >
              Voltar
            </Button>
          )}
          <Button
            onClick={() => {
              if (step < 4) {
                setStep(step + 1);
              } else {
                handleSubmit();
              }
            }}
            disabled={!canProceed()}
            data-testid={step === 4 ? "button-finish" : "button-next"}
            className="flex-1"
          >
            {step === 4 ? "Começar a Criar Histórias! ✨" : "Próximo"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

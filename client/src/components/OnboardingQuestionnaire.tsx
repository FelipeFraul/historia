import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Alert, AlertDescription } from "./ui/alert";
import { Info } from "lucide-react";

interface OnboardingData {
  childName: string;
  childEmail: string;
  age: string;
  readingLevel: string;
  fatherName: string;
  motherName: string;
  fatherEmail: string;
  motherEmail: string;
}

interface OnboardingQuestionnaireProps {
  onComplete: (data: OnboardingData) => void;
}

export default function OnboardingQuestionnaire({ onComplete }: OnboardingQuestionnaireProps) {
  const [step, setStep] = useState(1);
  const [fatherName, setFatherName] = useState("");
  const [motherName, setMotherName] = useState("");
  const [fatherEmail, setFatherEmail] = useState("");
  const [motherEmail, setMotherEmail] = useState("");
  const [childName, setChildName] = useState("");
  const [childEmail, setChildEmail] = useState("");
  const [age, setAge] = useState("");
  const [readingLevel, setReadingLevel] = useState("");

  const handleSubmit = () => {
    onComplete({
      childName,
      childEmail: childEmail.trim() || "",
      age,
      readingLevel,
      fatherName: fatherName.trim() || "",
      motherName: motherName.trim() || "",
      fatherEmail: fatherEmail.trim() || "",
      motherEmail: motherEmail.trim() || "",
    });
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const canProceed = () => {
    if (step === 1) {
      const hasFatherEmail = fatherEmail.trim().length > 0;
      const hasMotherEmail = motherEmail.trim().length > 0;
      const hasValidFatherEmail = hasFatherEmail && isValidEmail(fatherEmail);
      const hasValidMotherEmail = hasMotherEmail && isValidEmail(motherEmail);
      return hasValidFatherEmail || hasValidMotherEmail;
    }
    if (step === 2) return childName.trim().length > 0;
    if (step === 3) return readingLevel.length > 0;
    return false;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-2xl p-8 md:p-12 rounded-3xl shadow-xl">
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full ${
                  s <= step ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Etapa {step} de 3
          </p>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
                Dados dos Responsáveis 👨👩
              </h2>
              <p className="text-lg text-muted-foreground">
                Informações do pai e/ou mãe da criança
              </p>
            </div>

            <Alert className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
              <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <AlertDescription className="text-sm text-blue-800 dark:text-blue-300">
                Os emails dos responsáveis são usados para receber informações sobre o progresso da criança, 
                tarefas realizadas e resultados. Pelo menos um email é obrigatório.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fatherName" className="text-base font-semibold">
                  Nome do Pai (opcional)
                </Label>
                <Input
                  id="fatherName"
                  type="text"
                  value={fatherName}
                  onChange={(e) => setFatherName(e.target.value)}
                  placeholder="Nome completo do pai"
                  data-testid="input-father-name"
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fatherEmail" className="text-base font-semibold">
                  Email do Pai (opcional)
                </Label>
                <Input
                  id="fatherEmail"
                  type="email"
                  value={fatherEmail}
                  onChange={(e) => setFatherEmail(e.target.value)}
                  placeholder="exemplo@email.com"
                  data-testid="input-father-email"
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="motherName" className="text-base font-semibold">
                  Nome da Mãe (opcional)
                </Label>
                <Input
                  id="motherName"
                  type="text"
                  value={motherName}
                  onChange={(e) => setMotherName(e.target.value)}
                  placeholder="Nome completo da mãe"
                  data-testid="input-mother-name"
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="motherEmail" className="text-base font-semibold">
                  Email da Mãe (opcional)
                </Label>
                <Input
                  id="motherEmail"
                  type="email"
                  value={motherEmail}
                  onChange={(e) => setMotherEmail(e.target.value)}
                  placeholder="exemplo@email.com"
                  data-testid="input-mother-email"
                  className="h-12 text-base"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
                Sobre a Criança 👧👦
              </h2>
              <p className="text-lg text-muted-foreground">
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
                  placeholder="exemplo@email.com"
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
                  min="0"
                  max="16"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Idade (0-16 anos)"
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
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
                Nível de Leitura 📚
              </h2>
              <p className="text-lg text-muted-foreground">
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
                  <RadioGroupItem value="beginner" id="beginner" className="mt-1" data-testid="radio-reading-beginner" />
                  <div className="ml-3">
                    <p className="font-semibold text-foreground">Estou começando</p>
                    <p className="text-sm text-muted-foreground">
                      Gosto de histórias mais simples e curtas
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
                  <RadioGroupItem value="intermediate" id="intermediate" className="mt-1" data-testid="radio-reading-intermediate" />
                  <div className="ml-3">
                    <p className="font-semibold text-foreground">Já leio bem</p>
                    <p className="text-sm text-muted-foreground">
                      Consigo ler histórias com mais detalhes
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
                  <RadioGroupItem value="advanced" id="advanced" className="mt-1" data-testid="radio-reading-advanced" />
                  <div className="ml-3">
                    <p className="font-semibold text-foreground">Adoro ler muito</p>
                    <p className="text-sm text-muted-foreground">
                      Quanto maior e mais complexa, melhor!
                    </p>
                  </div>
                </label>
              </div>
            </RadioGroup>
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
              if (step < 3) {
                setStep(step + 1);
              } else {
                handleSubmit();
              }
            }}
            disabled={!canProceed()}
            data-testid={step === 3 ? "button-finish" : "button-next"}
            className="flex-1"
          >
            {step === 3 ? "Começar a Criar Histórias! ✨" : "Próximo"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

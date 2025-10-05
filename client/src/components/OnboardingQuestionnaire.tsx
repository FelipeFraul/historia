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
  favoriteSubjects: string[];
  readingLevel: string;
  parentEmail1: string;
  parentEmail2: string;
}

interface OnboardingQuestionnaireProps {
  onComplete: (data: OnboardingData) => void;
}

const subjects = [
  { id: "portuguese", label: "Português" },
  { id: "math", label: "Matemática" },
  { id: "science", label: "Ciências" },
  { id: "history", label: "História" },
  { id: "geography", label: "Geografia" },
  { id: "english", label: "Inglês" },
  { id: "art", label: "Arte" },
  { id: "physicaleducation", label: "Educação Física" },
];

export default function OnboardingQuestionnaire({ onComplete }: OnboardingQuestionnaireProps) {
  const [step, setStep] = useState(1);
  const [childName, setChildName] = useState("");
  const [childEmail, setChildEmail] = useState("");
  const [age, setAge] = useState("");
  const [favoriteSubjects, setFavoriteSubjects] = useState<string[]>([]);
  const [readingLevel, setReadingLevel] = useState("");
  const [parentEmail1, setParentEmail1] = useState("");
  const [parentEmail2, setParentEmail2] = useState("");

  const toggleSubject = (subject: string) => {
    setFavoriteSubjects(prev =>
      prev.includes(subject)
        ? prev.filter(s => s !== subject)
        : [...prev, subject]
    );
  };

  const handleSubmit = () => {
    onComplete({
      childName,
      childEmail,
      age,
      favoriteSubjects,
      readingLevel,
      parentEmail1,
      parentEmail2,
    });
  };

  const canProceed = () => {
    if (step === 1) {
      const hasValidChildEmail = childEmail.trim().length > 0 && childEmail.includes("@");
      const hasValidParent1 = parentEmail1.trim().length > 0 && parentEmail1.includes("@");
      const hasValidParent2 = parentEmail2.trim().length > 0 && parentEmail2.includes("@");
      const hasAtLeastOneParent = hasValidParent1 || hasValidParent2;
      return hasValidChildEmail && hasAtLeastOneParent;
    }
    if (step === 2) return childName.trim().length > 0 && age.trim().length > 0;
    if (step === 3) return favoriteSubjects.length > 0;
    if (step === 4) return readingLevel.length > 0;
    return false;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-2xl p-8 md:p-12 rounded-3xl shadow-xl">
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
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
                Vamos começar! 📧
              </h2>
              <p className="text-lg text-muted-foreground">
                Precisamos de alguns emails para contato
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="childEmail" className="text-base font-semibold">
                  Email da criança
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

              <Alert className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <AlertDescription className="text-sm text-blue-800 dark:text-blue-300">
                  Os emails dos pais são utilizados para receber informações sobre o número de tarefas realizadas, 
                  os erros e acertos da criança. Pelo menos um email é obrigatório.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <Label htmlFor="parentEmail1" className="text-base font-semibold">
                  Email do pai ou mãe 1
                </Label>
                <Input
                  id="parentEmail1"
                  type="email"
                  value={parentEmail1}
                  onChange={(e) => setParentEmail1(e.target.value)}
                  placeholder="exemplo@email.com"
                  data-testid="input-parent-email-1"
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="parentEmail2" className="text-base font-semibold">
                  Email do pai ou mãe 2 (opcional)
                </Label>
                <Input
                  id="parentEmail2"
                  type="email"
                  value={parentEmail2}
                  onChange={(e) => setParentEmail2(e.target.value)}
                  placeholder="exemplo@email.com"
                  data-testid="input-parent-email-2"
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
                Vamos nos conhecer! 👋
              </h2>
              <p className="text-lg text-muted-foreground">
                Conte-nos um pouquinho sobre você
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="childName" className="text-base font-semibold">
                  Qual é o seu nome?
                </Label>
                <Input
                  id="childName"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Digite seu nome"
                  data-testid="input-child-name"
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age" className="text-base font-semibold">
                  Quantos anos você tem?
                </Label>
                <Input
                  id="age"
                  type="number"
                  min="6"
                  max="15"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Sua idade"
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
                O que você mais gosta? 🌟
              </h2>
              <p className="text-lg text-muted-foreground">
                Escolha seus assuntos favoritos (pode escolher vários!)
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {subjects.map((subject) => (
                <button
                  key={subject.id}
                  onClick={() => toggleSubject(subject.id)}
                  data-testid={`button-subject-${subject.id}`}
                  className={`p-4 rounded-xl border-2 transition-all hover-elevate ${
                    favoriteSubjects.includes(subject.id)
                      ? "bg-primary/10 border-primary"
                      : "bg-card border-card-border"
                  }`}
                >
                  <span className={`font-semibold ${
                    favoriteSubjects.includes(subject.id)
                      ? "text-primary"
                      : "text-foreground"
                  }`}>
                    {subject.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
                Como você lê? 📚
              </h2>
              <p className="text-lg text-muted-foreground">
                Escolha o nível que melhor descreve você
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

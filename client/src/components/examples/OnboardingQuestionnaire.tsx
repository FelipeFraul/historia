import OnboardingQuestionnaire from "../OnboardingQuestionnaire";

export default function OnboardingQuestionnaireExample() {
  return (
    <OnboardingQuestionnaire
      onComplete={(data) => console.log("Onboarding complete:", data)}
    />
  );
}

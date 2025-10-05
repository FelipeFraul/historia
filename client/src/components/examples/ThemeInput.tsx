import { useState } from "react";
import ThemeInput from "../ThemeInput";

export default function ThemeInputExample() {
  const [theme, setTheme] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleSubmit = () => {
    console.log("Generating story for:", theme);
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="p-6">
      <ThemeInput 
        theme={theme}
        onThemeChange={setTheme}
        onSubmit={handleSubmit}
        isGenerating={isGenerating}
      />
    </div>
  );
}

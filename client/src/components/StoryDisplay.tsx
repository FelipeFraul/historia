import { Card } from "./ui/card";
import { Genre } from "./GenreSelector";
import { Compass, Sparkles, Rocket, Search, Smile, Dog, Home, Crown, BookText, Heart } from "lucide-react";

interface StoryDisplayProps {
  story: string;
  theme: string;
  genre: Genre;
}

const genreIcons = {
  adventure: Compass,
  fantasy: Sparkles,
  scifi: Rocket,
  mystery: Search,
  comedy: Smile,
  fable: Dog,
  realism: Home,
  fairytale: Crown,
  manga: BookText,
  princess: Heart,
};

const genreColors = {
  adventure: "genre-adventure",
  fantasy: "genre-fantasy",
  scifi: "genre-scifi",
  mystery: "genre-mystery",
  comedy: "genre-comedy",
  fable: "genre-fable",
  realism: "genre-realism",
  fairytale: "genre-fairytale",
  manga: "genre-manga",
  princess: "genre-princess",
};

export default function StoryDisplay({ story, theme, genre }: StoryDisplayProps) {
  const Icon = genreIcons[genre];
  const color = genreColors[genre];

  return (
    <Card className="p-6 md:p-8 rounded-3xl shadow-lg" data-testid="card-story">
      <div className="flex items-center gap-3 mb-6">
        <div 
          className="p-3 rounded-xl"
          style={{ backgroundColor: `hsl(var(--${color}) / 0.15)` }}
        >
          <Icon 
            className="w-6 h-6"
            style={{ color: `hsl(var(--${color}))` }}
          />
        </div>
        <div>
          <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground">
            {theme}
          </h3>
        </div>
      </div>
      
      <div 
        className="prose prose-lg max-w-none"
        data-testid="text-story-content"
      >
        <div className="text-lg md:text-xl leading-relaxed text-foreground whitespace-pre-wrap">
          {story}
        </div>
      </div>
    </Card>
  );
}

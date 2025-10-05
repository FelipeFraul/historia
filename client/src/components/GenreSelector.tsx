import { Compass, Sparkles, Rocket, Search, Smile, Dog, Home, Crown, BookText } from "lucide-react";

export type Genre = "adventure" | "fantasy" | "scifi" | "mystery" | "comedy" | "fable" | "realism" | "fairytale" | "manga";

interface GenreSelectorProps {
  selectedGenre: Genre | null;
  onSelectGenre: (genre: Genre) => void;
}

const genres: { id: Genre; name: string; icon: typeof Compass; color: string }[] = [
  { id: "adventure", name: "Aventura", icon: Compass, color: "genre-adventure" },
  { id: "fantasy", name: "Fantasia", icon: Sparkles, color: "genre-fantasy" },
  { id: "scifi", name: "Ficção Científica", icon: Rocket, color: "genre-scifi" },
  { id: "mystery", name: "Mistério", icon: Search, color: "genre-mystery" },
  { id: "comedy", name: "Comédia", icon: Smile, color: "genre-comedy" },
  { id: "fable", name: "Fábula", icon: Dog, color: "genre-fable" },
  { id: "realism", name: "Realismo", icon: Home, color: "genre-realism" },
  { id: "fairytale", name: "Contos de Fadas", icon: Crown, color: "genre-fairytale" },
  { id: "manga", name: "Mangá", icon: BookText, color: "genre-manga" },
];

export default function GenreSelector({ selectedGenre, onSelectGenre }: GenreSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-xl md:text-2xl font-display font-bold text-foreground mb-4 text-center">
        Escolha seu gênero favorito
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-3 md:gap-4">
        {genres.map((genre) => {
          const Icon = genre.icon;
          const isSelected = selectedGenre === genre.id;
          
          return (
            <button
              key={genre.id}
              onClick={() => onSelectGenre(genre.id)}
              data-testid={`button-genre-${genre.id}`}
              className={`
                relative flex flex-col items-center justify-center gap-2 p-4 md:p-5
                rounded-2xl border-2 transition-all
                hover-elevate active-elevate-2
                ${isSelected 
                  ? `bg-${genre.color}/10 border-${genre.color}` 
                  : 'bg-card border-card-border hover:border-border'
                }
              `}
              style={isSelected ? {
                backgroundColor: `hsl(var(--${genre.color}) / 0.1)`,
                borderColor: `hsl(var(--${genre.color}))`
              } : undefined}
            >
              <Icon 
                className={`w-8 h-8 md:w-10 md:h-10 transition-colors ${
                  isSelected ? '' : 'text-muted-foreground'
                }`}
                style={isSelected ? { color: `hsl(var(--${genre.color}))` } : undefined}
              />
              <span className={`text-xs md:text-sm font-semibold text-center ${
                isSelected ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {genre.name}
              </span>
              {isSelected && (
                <div 
                  className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs"
                  style={{ backgroundColor: `hsl(var(--${genre.color}))` }}
                >
                  ✓
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

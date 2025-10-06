import { Compass, Sparkles, Rocket, Search, Smile, Dog, Home, Crown, BookText, Heart } from "lucide-react";

export type Genre = "adventure" | "fantasy" | "scifi" | "mystery" | "comedy" | "fable" | "realism" | "fairytale" | "manga" | "princess";

interface GenreSelectorProps {
  selectedGenre: Genre | null;
  onSelectGenre: (genre: Genre) => void;
  modalMode?: boolean;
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
  { id: "princess", name: "Princesas", icon: Heart, color: "genre-princess" },
];

export default function GenreSelector({ selectedGenre, onSelectGenre, modalMode = false }: GenreSelectorProps) {
  return (
    <div className="w-full">
      <h2 className={`text-xl md:text-2xl font-bold mb-6 text-center ${
        modalMode ? 'text-white' : 'text-foreground'
      }`} style={{ fontFamily: "Fredoka, sans-serif" }}>
        Escolha seu gênero favorito
      </h2>
      <div className={`grid ${modalMode ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9'} gap-3 md:gap-4`}>
        {genres.map((genre) => {
          const Icon = genre.icon;
          const isSelected = selectedGenre === genre.id;
          
          return (
            <button
              key={genre.id}
              onClick={() => onSelectGenre(genre.id)}
              data-testid={`button-genre-${genre.id}`}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-full transition-all
                ${modalMode 
                  ? (isSelected 
                      ? 'bg-white/30 text-white hover:bg-white/40 font-bold'
                      : 'bg-white/10 text-white hover:bg-white/20'
                    )
                  : (isSelected 
                      ? `border-2` 
                      : 'bg-card border-2 border-card-border hover:border-border'
                    )
                }
                hover-elevate active-elevate-2
              `}
              style={!modalMode && isSelected ? {
                backgroundColor: `hsl(var(--${genre.color}) / 0.1)`,
                borderColor: `hsl(var(--${genre.color}))`
              } : undefined}
            >
              <Icon 
                className={`w-5 h-5 flex-shrink-0 ${
                  modalMode 
                    ? 'text-white'
                    : (isSelected ? '' : 'text-muted-foreground')
                }`}
                style={!modalMode && isSelected ? { color: `hsl(var(--${genre.color}))` } : undefined}
              />
              <span className={`text-base ${
                modalMode
                  ? 'text-white'
                  : (isSelected ? 'font-semibold text-foreground' : 'font-semibold text-muted-foreground')
              }`} style={{ fontFamily: "Nunito, sans-serif" }}>
                {genre.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

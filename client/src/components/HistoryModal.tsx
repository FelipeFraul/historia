import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Genre } from "./GenreSelector";
import { Star, Calendar } from "lucide-react";
import { Button } from "./ui/button";

export interface StoryHistory {
  id: string;
  theme: string;
  genre: Genre;
  rating: number;
  date: string;
}

interface HistoryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  history: StoryHistory[];
  onSelectStory: (id: string) => void;
  titleColor: string;
  backgroundClass: string;
}

const genreLabels: Record<Genre, string> = {
  adventure: "Aventura",
  fantasy: "Fantasia",
  scifi: "Ficção Científica",
  mystery: "Mistério",
  comedy: "Comédia",
  fable: "Fábula",
  realism: "Realismo",
  fairytale: "Contos de Fadas",
  manga: "Mangá",
  princess: "Princesas",
};

const genreColors: Record<Genre, string> = {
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

export default function HistoryModal({ open, onOpenChange, history, onSelectStory, titleColor, backgroundClass }: HistoryModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`max-w-2xl max-h-[80vh] overflow-y-auto border-0 p-8 rounded-3xl ${backgroundClass}`} data-testid="modal-history" aria-describedby="history-description">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display font-bold text-white" style={{ fontFamily: "Fredoka, sans-serif" }}>
            Suas Histórias
          </DialogTitle>
          <DialogDescription id="history-description" className="text-white/90">
            Aqui estão todas as histórias que você já criou
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-3 mt-4">
          {history.length === 0 ? (
            <p className="text-center text-white/80 py-8">
              Você ainda não criou nenhuma história. Que tal começar agora?
            </p>
          ) : (
            history.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => {
                  onSelectStory(item.id);
                  onOpenChange(false);
                }}
                data-testid={`button-history-${item.id}`}
                className="w-full h-auto p-4 hover-elevate justify-start bg-white/90 hover:bg-white/95"
              >
                <div className="flex items-start gap-4 w-full text-left">
                  <div 
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `hsl(var(--${genreColors[item.genre]}) / 0.15)` }}
                  >
                    <span 
                      className="text-2xl"
                      style={{ color: `hsl(var(--${genreColors[item.genre]}))` }}
                    >
                      📖
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground truncate mb-1">
                      {item.theme}
                    </h4>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge 
                        variant="secondary"
                        className="text-xs"
                        style={{ 
                          backgroundColor: `hsl(var(--${genreColors[item.genre]}) / 0.2)`,
                          color: `hsl(var(--${genreColors[item.genre]}))`
                        }}
                      >
                        {genreLabels[item.genre]}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </div>
                      {item.rating > 0 && (
                        <div className="flex items-center gap-1 text-xs">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-muted-foreground">{item.rating}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

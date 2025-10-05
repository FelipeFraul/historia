import { BookOpen, History } from "lucide-react";
import { Button } from "./ui/button";

interface HeaderProps {
  onHistoryClick: () => void;
  onNewStory: () => void;
  hasStory: boolean;
}

export default function Header({ onHistoryClick, onNewStory, hasStory }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 md:h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-primary/10">
            <BookOpen className="w-6 h-6 md:w-7 md:h-7 text-primary" />
          </div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-foreground">
            Histórias Mágicas
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          {hasStory && (
            <Button
              variant="ghost"
              onClick={onNewStory}
              data-testid="button-new-story"
              className="gap-2"
            >
              <span className="hidden sm:inline">Nova História</span>
              <span className="sm:hidden">Nova</span>
            </Button>
          )}
          <Button
            variant="outline"
            size="icon"
            onClick={onHistoryClick}
            data-testid="button-history"
          >
            <History className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}

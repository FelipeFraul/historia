import { BookOpen, History, LogOut, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

interface HeaderProps {
  onHistoryClick: () => void;
  onNewStory: () => void;
  hasStory: boolean;
  childName?: string;
  onLogout?: () => void;
  navbarColor?: string;
}

export default function Header({ onHistoryClick, onNewStory, hasStory, childName, onLogout, navbarColor = "bg-gradient-to-r from-purple-600 to-pink-600" }: HeaderProps) {
  return (
    <header className={`sticky top-0 z-50 w-full ${navbarColor} shadow-lg`}>
      <div className="container flex h-16 md:h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm">
            <BookOpen className="w-6 h-6 md:w-7 md:h-7 text-white" />
          </div>
          <h1
            className="text-xl md:text-2xl lg:text-3xl font-bold text-white"
            style={{ fontFamily: "Fredoka, sans-serif" }}
          >
            HISTOR<span className="text-cyan-300">IA</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-2 md:gap-3">
          {childName && (
            <div
              className="hidden sm:flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white font-semibold"
              data-testid="badge-child-name"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              <Sparkles className="w-4 h-4" />
              Olá, {childName}!
            </div>
          )}
          {hasStory && (
            <Button
              variant="ghost"
              onClick={onNewStory}
              data-testid="button-new-story"
              className="gap-2 text-white hover:bg-white/20 rounded-full"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              <span className="hidden sm:inline">Nova História</span>
              <span className="sm:hidden">Nova</span>
            </Button>
          )}
          <Button
            onClick={onHistoryClick}
            data-testid="button-history"
            className="bg-white/20 hover:bg-white/30 text-white border-0 rounded-full"
            size="icon"
          >
            <History className="w-5 h-5" />
          </Button>
          {onLogout && (
            <Button
              onClick={onLogout}
              data-testid="button-logout"
              className="bg-white/20 hover:bg-white/30 text-white border-0 rounded-full"
              size="icon"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

import { useState } from "react";
import HistoryModal, { StoryHistory } from "../HistoryModal";
import { Button } from "../ui/button";

export default function HistoryModalExample() {
  const [open, setOpen] = useState(false);
  
  //todo: remove mock functionality
  const mockHistory: StoryHistory[] = [
    {
      id: "1",
      theme: "A Fada que Brilhava Demais",
      genre: "fairytale",
      rating: 5,
      date: "05/10/2025"
    },
    {
      id: "2",
      theme: "O Mistério da Fotossíntese",
      genre: "mystery",
      rating: 4,
      date: "04/10/2025"
    },
    {
      id: "3",
      theme: "Amizade Verdadeira",
      genre: "realism",
      rating: 5,
      date: "03/10/2025"
    }
  ];

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>
        Ver Histórico
      </Button>
      <HistoryModal 
        open={open}
        onOpenChange={setOpen}
        history={mockHistory}
        onSelectStory={(id) => console.log("Selected story:", id)}
      />
    </div>
  );
}

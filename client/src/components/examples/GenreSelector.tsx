import { useState } from "react";
import GenreSelector, { Genre } from "../GenreSelector";

export default function GenreSelectorExample() {
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>("fantasy");
  
  return (
    <div className="p-6">
      <GenreSelector 
        selectedGenre={selectedGenre} 
        onSelectGenre={setSelectedGenre}
      />
    </div>
  );
}

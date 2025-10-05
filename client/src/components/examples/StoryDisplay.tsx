import StoryDisplay from "../StoryDisplay";

export default function StoryDisplayExample() {
  const mockStory = `Era uma vez, em um reino muito distante, uma pequena fada chamada Luna. Ela tinha um problema: suas asas brilhavam tanto que ela não conseguia dormir à noite!

"O que vou fazer?" suspirou Luna, olhando para suas asas cintilantes.

Um dia, ela conheceu o sábio coelho Bento, que lhe disse: "Luna, sua luz é especial! Em vez de escondê-la, use-a para ajudar os outros."

Luna pensou bem e teve uma ideia incrível. Todas as noites, ela voava pela floresta iluminando o caminho para os animais que precisavam voltar para casa no escuro.

E assim, Luna descobriu que o que ela achava um problema era na verdade seu maior dom!`;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <StoryDisplay 
        story={mockStory}
        theme="A Fada que Brilhava Demais"
        genre="fairytale"
      />
    </div>
  );
}

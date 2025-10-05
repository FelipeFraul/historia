import Header from "../Header";

export default function HeaderExample() {
  return (
    <Header 
      onHistoryClick={() => console.log("History clicked")}
      onNewStory={() => console.log("New story clicked")}
      hasStory={true}
    />
  );
}

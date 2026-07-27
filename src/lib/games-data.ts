export interface GameItem {
  id: string;
  name: string;
  tagline: string;
  players: string;
  duration: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  isSignature?: boolean;
}

export const GAME_ITEMS: GameItem[] = [
  { id: "g1", name: "Catan", tagline: "Trade, build, and settle the island first.", players: "3-4", duration: "60-90 min", difficulty: "Medium", category: "Strategy", isSignature: true },
  { id: "g2", name: "Codenames", tagline: "Give one-word clues to find your team's agents.", players: "4-8", duration: "15-30 min", difficulty: "Easy", category: "Party", isSignature: true },
  { id: "g3", name: "Exploding Kittens", tagline: "Draw cards, avoid the kitten, don't explode.", players: "2-5", duration: "15 min", difficulty: "Easy", category: "Card", isSignature: true },
  { id: "g4", name: "Werewolf", tagline: "Villagers vs. werewolves — trust no one.", players: "6-18", duration: "30-45 min", difficulty: "Easy", category: "Deduction", isSignature: true },
  { id: "g5", name: "Ticket to Ride", tagline: "Race to connect cities across the map.", players: "2-5", duration: "45-60 min", difficulty: "Medium", category: "Strategy" },
  { id: "g6", name: "Dixit", tagline: "Storytelling with the dreamiest illustrated cards.", players: "3-6", duration: "30 min", difficulty: "Easy", category: "Party" },
  { id: "g7", name: "Splendor", tagline: "Build a gem-trading empire, one card at a time.", players: "2-4", duration: "30 min", difficulty: "Medium", category: "Strategy" },
  { id: "g8", name: "Bang!", tagline: "Wild-west duel of outlaws, sheriffs and spies.", players: "4-7", duration: "30-45 min", difficulty: "Medium", category: "Deduction" },
  { id: "g9", name: "Jenga", tagline: "Pull, stack, and pray it doesn't topple.", players: "2-8", duration: "15 min", difficulty: "Easy", category: "Classic" },
  { id: "g10", name: "Uno", tagline: "The classic card duel — always a house favorite.", players: "2-10", duration: "15-20 min", difficulty: "Easy", category: "Card" },
  { id: "g11", name: "Pandemic", tagline: "Team up to stop four outbreaks going global.", players: "2-4", duration: "45 min", difficulty: "Hard", category: "Cooperative" },
  { id: "g12", name: "Chess", tagline: "The timeless battle of kings and pawns.", players: "2", duration: "20-60 min", difficulty: "Hard", category: "Classic" },
];

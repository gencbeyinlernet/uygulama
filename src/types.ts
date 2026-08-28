export type CategoryType = "faydali" | "yanlis" | "tartismali";

export interface DetectiveCard {
  id: string;
  scenario: string;
  kategori: CategoryType;
  explanation: string;
  questions: string[];
  illustrationIcon: string; // lucide icon identifier
  ageLimit: 6 | 7 | 8;
  difficulty: "kolay" | "orta" | "ileri";
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  pointsNeeded: number;
}

export interface UserScenario {
  id: string;
  scenario: string;
  kategori?: CategoryType;
  aciklama?: string;
  mimik?: string;
  sorular?: string[];
  isAnalyzed: boolean;
  isLoading?: boolean;
}

export interface GameState {
  currentMode: 6 | 7 | 8; // 6: Easy (pure matching + emoji visual), 7: Medium (explain rationale), 8: Advanced (debate card + custom builder)
  score: number;
  correctAnswers: number;
  history: { cardId: string; userDecision: CategoryType; isCorrect: boolean; pointsEarned: number }[];
  currentCardIndex: number;
  activeCards: DetectiveCard[];
  unlockedBadges: string[]; // Badge IDs
}

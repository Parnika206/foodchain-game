export type LensType = 'concave' | 'convex' | 'cylindrical';

export type VisionCondition = 'normal' | 'myopia' | 'hyperopia' | 'astigmatism';

export interface Level {
  id: number;
  title: string;
  condition: VisionCondition;
  correctLens: LensType | null;
  description: string;
  explanation: string;
  funFact: string;
}

export interface GameState {
  currentLevel: number;
  score: number;
  stars: number;
  completedLevels: number[];
  showKnowledge: boolean;
}
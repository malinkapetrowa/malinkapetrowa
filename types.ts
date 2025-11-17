
export interface Level {
  id: number;
  title: string;
  description: string;
  questions: number;
}

export interface Question {
  number: number;
  type: 'yes-no' | 'multiple-choice';
  divisors?: number[]; // For multiple-choice
  correctAnswer: boolean | number[];
  explanation: string;
}

export type GameState = 'MENU' | 'PLAYING' | 'SUMMARY';


export interface StudentData {
  id: string;
  name: string;
  ca: number; // Classes Attended (Out of 32)
  hw: number; // Homework Completed (Out of 8)
  actualOutcome: 0 | 1; // 1 = Pass, 0 = Fail
}

export interface Weights {
  ca_w: number;
  hw_w: number;
  bw: number;
}

export interface PredictionResult {
  score: number;
  predictedOutcome: 0 | 1;
  isCorrect: boolean;
}

export type GameState = 'INTRO' | 'TRAINING' | 'FINISHED';

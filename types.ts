
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface Lesson {
  id: number;
  title: string;
  content: string;
  originalContent: string;
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
  isCompleted: boolean;
  isUnlocked: boolean;
  simplifiedUsed: boolean;
}

export type LearningLevel = '7th Grade' | '8th Grade' | '9th Grade' | '10th Grade' | '11th Grade' | '12th Grade';

export enum AppState {
  UPLOAD,
  GENERATING,
  LESSONS,
  ERROR,
}

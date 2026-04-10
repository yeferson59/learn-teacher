// Tipos relacionados con niveles y módulos

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type LevelStatus = 'locked' | 'unlocked' | 'in_progress' | 'completed';

export interface Level {
  id: number;
  moduleId: number;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  objectives: string[];
  theory: LevelTheory;
  exercises: string[]; // IDs de ejercicios
  estimatedTime: number; // en minutos
  unlockRequirement?: number; // ID del nivel requerido
}

export interface LevelTheory {
  introduction: string;
  mainConcepts: Concept[];
  goodExamples: Example[];
  badExamples: Example[];
  tips: string[];
  educationalContext: string;
}

export interface Concept {
  title: string;
  explanation: string;
  icon?: string;
}

export interface Example {
  prompt: string;
  explanation: string;
  category?: string;
}

export interface Module {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  levels: number[]; // IDs de niveles
}

export interface LevelProgress {
  levelId: number;
  status: LevelStatus;
  stars: number; // 0-3
  score: number; // 0-100
  completedAt?: Date;
  attempts: number;
  timeSpent: number; // en minutos
}

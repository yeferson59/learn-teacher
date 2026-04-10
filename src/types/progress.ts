// Tipos relacionados con progreso del usuario

import type { LevelProgress } from './level';
import type { ExerciseResult } from './exercise';

export interface UserProfile {
  name: string;
  teachingArea?: string;
  createdAt: Date;
  lastActiveAt: Date;
}

export interface UserProgress {
  profile: UserProfile;
  levels: Record<number, LevelProgress>; // key: levelId
  exercises: Record<string, ExerciseResult>; // key: exerciseId
  badges: Badge[];
  stats: UserStats;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt?: Date;
  progress?: number; // 0-100 para badges progresivos
  requirement: string;
}

export interface UserStats {
  totalStars: number;
  totalLevelsCompleted: number;
  totalTimeSpent: number; // en minutos
  averageScore: number;
  streak: number; // días consecutivos
  lastActivityDate: Date;
  perfectLevels: number; // niveles con 100%
  totalExercisesCompleted: number;
  storyModeCompletions: number;
}

export interface Achievement {
  badgeId: string;
  title: string;
  message: string;
  timestamp: Date;
}

// Para el certificado final
export interface Certificate {
  userName: string;
  completedAt: Date;
  totalStars: number;
  averageScore: number;
  levelsCompleted: number;
  certificateId: string;
}

// Para localStorage
export interface StorageData {
  version: string; // para migraciones futuras
  progress: UserProgress;
  settings: UserSettings;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  animationsEnabled: boolean;
  language: 'es' | 'en';
}

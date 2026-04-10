import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  UserProgress,
  UserProfile,
  LevelProgress,
  Badge,
  Achievement,
  ExerciseResult,
} from '@/types';

interface ProgressContextType {
  progress: UserProgress | null;
  isLoading: boolean;
  
  // Acciones de perfil
  createProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  
  // Acciones de nivel
  updateLevelProgress: (levelId: number, progress: Partial<LevelProgress>) => void;
  getLevelProgress: (levelId: number) => LevelProgress | undefined;
  isLevelUnlocked: (levelId: number) => boolean;
  completeLevel: (levelId: number, score: number, timeSpent: number) => void;
  saveExerciseResult: (result: ExerciseResult) => void;
  
  // Acciones de badges
  checkAndAwardBadges: () => Achievement[];
  
  // Utilidades
  resetProgress: () => void;
  exportProgress: () => string;
  importProgress: (data: string) => boolean;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const STORAGE_KEY = 'learn-teacher-progress';
const STORAGE_VERSION = '1.0.0';

const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const isYesterday = (reference: Date, previous: Date): boolean => {
  const yesterday = new Date(reference);
  yesterday.setHours(0, 0, 0, 0);
  yesterday.setDate(yesterday.getDate() - 1);

  return (
    previous.getFullYear() === yesterday.getFullYear() &&
    previous.getMonth() === yesterday.getMonth() &&
    previous.getDate() === yesterday.getDate()
  );
};

const calculateStreak = (lastActivityDate: Date, currentStreak: number): number => {
  if (currentStreak === 0) {
    return 1;
  }

  const now = new Date();
  if (isSameDay(now, lastActivityDate)) {
    return currentStreak;
  }

  if (isYesterday(now, lastActivityDate)) {
    return currentStreak + 1;
  }

  return 1;
};

const getInitialProgress = (): UserProgress => ({
  profile: {
    name: '',
    createdAt: new Date(),
    lastActiveAt: new Date(),
  },
  levels: {},
  exercises: {},
  badges: [],
  stats: {
    totalStars: 0,
    totalLevelsCompleted: 0,
    totalTimeSpent: 0,
    averageScore: 0,
    streak: 0,
    lastActivityDate: new Date(),
    perfectLevels: 0,
    totalExercisesCompleted: 0,
    storyModeCompletions: 0,
  },
});

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar progreso al iniciar
  useEffect(() => {
    const loadProgress = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const data = JSON.parse(stored);
          if (data.version === STORAGE_VERSION) {
            // Convertir fechas de string a Date
            const progress = data.progress;
            progress.profile.createdAt = new Date(progress.profile.createdAt);
            progress.profile.lastActiveAt = new Date(progress.profile.lastActiveAt);
            progress.stats.lastActivityDate = new Date(progress.stats.lastActivityDate);
            progress.exercises = progress.exercises || {};
            progress.stats.streak = progress.stats.streak || 0;
            progress.stats.totalExercisesCompleted = progress.stats.totalExercisesCompleted || 0;
            progress.stats.storyModeCompletions = progress.stats.storyModeCompletions || 0;
            
            // Convertir fechas en levels
            Object.values(progress.levels).forEach((level: any) => {
              if (level.completedAt) {
                level.completedAt = new Date(level.completedAt);
              }
            });

            Object.values(progress.exercises).forEach((exercise: any) => {
              if (exercise.completedAt) {
                exercise.completedAt = new Date(exercise.completedAt);
              }
            });
            
            // Convertir fechas en badges
            progress.badges.forEach((badge: any) => {
              if (badge.earnedAt) {
                badge.earnedAt = new Date(badge.earnedAt);
              }
            });
            
            setProgress(progress);
          } else {
            setProgress(getInitialProgress());
          }
        } else {
          setProgress(getInitialProgress());
        }
      } catch (error) {
        console.error('Error loading progress:', error);
        setProgress(getInitialProgress());
      } finally {
        setIsLoading(false);
      }
    };

    loadProgress();
  }, []);

  // Guardar progreso cuando cambie
  useEffect(() => {
    if (progress && !isLoading) {
      try {
        const data = {
          version: STORAGE_VERSION,
          progress,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (error) {
        console.error('Error saving progress:', error);
      }
    }
  }, [progress, isLoading]);

  const createProfile = useCallback((profile: UserProfile) => {
    setProgress(prev => ({
      ...getInitialProgress(),
      profile: {
        ...profile,
        createdAt: new Date(),
        lastActiveAt: new Date(),
      },
    }));
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setProgress(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          ...updates,
          lastActiveAt: new Date(),
        },
      };
    });
  }, []);

  const updateLevelProgress = useCallback((levelId: number, levelProgress: Partial<LevelProgress>) => {
    setProgress(prev => {
      if (!prev) return prev;
      
      const currentProgress = prev.levels[levelId] || {
        levelId,
        status: 'unlocked',
        stars: 0,
        score: 0,
        attempts: 0,
        timeSpent: 0,
      };
      
      return {
        ...prev,
        levels: {
          ...prev.levels,
          [levelId]: {
            ...currentProgress,
            ...levelProgress,
          },
        },
        profile: {
          ...prev.profile,
          lastActiveAt: new Date(),
        },
      };
    });
  }, []);

  const saveExerciseResult = useCallback((result: ExerciseResult) => {
    setProgress(prev => {
      if (!prev) return prev;

      const now = new Date();
      const previousResult = prev.exercises[result.exerciseId];
      const isFirstCompletion = !previousResult;

      const nextStats = { ...prev.stats };
      if (isFirstCompletion) {
        nextStats.totalExercisesCompleted += 1;
      }

      if (result.exerciseType === 'story_mode' && result.passed) {
        nextStats.storyModeCompletions += 1;
      }
      nextStats.streak = calculateStreak(prev.stats.lastActivityDate, prev.stats.streak);
      nextStats.lastActivityDate = now;

      return {
        ...prev,
        exercises: {
          ...prev.exercises,
          [result.exerciseId]: {
            ...result,
            completedAt: result.completedAt || now,
          },
        },
        stats: nextStats,
        profile: {
          ...prev.profile,
          lastActiveAt: now,
        },
      };
    });
  }, []);

  const getLevelProgress = useCallback((levelId: number): LevelProgress | undefined => {
    return progress?.levels[levelId];
  }, [progress]);

  const isLevelUnlocked = useCallback((levelId: number): boolean => {
    if (!progress) return false;
    
    // Nivel 1 siempre está desbloqueado
    if (levelId === 1) return true;
    
    const levelProgress = progress.levels[levelId];
    if (levelProgress) {
      return levelProgress.status !== 'locked';
    }
    
    // Verificar si el nivel anterior está completado
    const previousLevel = progress.levels[levelId - 1];
    return previousLevel?.status === 'completed' && previousLevel.stars >= 1;
  }, [progress]);

  const completeLevel = useCallback((levelId: number, score: number, timeSpent: number) => {
    setProgress(prev => {
      if (!prev) return prev;
      
      const stars = score >= 90 ? 3 : score >= 75 ? 2 : score >= 60 ? 1 : 0;
      const currentProgress = prev.levels[levelId];
      const isFirstCompletion = !currentProgress || currentProgress.status !== 'completed';
      const now = new Date();
      
      const newLevelProgress: LevelProgress = {
        levelId,
        status: 'completed',
        stars,
        score: Math.max(score, currentProgress?.score || 0),
        completedAt: now,
        attempts: (currentProgress?.attempts || 0) + 1,
        timeSpent: (currentProgress?.timeSpent || 0) + timeSpent,
      };
      
      const newStats = { ...prev.stats };
      
      if (isFirstCompletion) {
        newStats.totalLevelsCompleted += 1;
        newStats.totalStars += stars;
      } else {
        // Actualizar estrellas si mejoró
        const oldStars = currentProgress?.stars || 0;
        if (stars > oldStars) {
          newStats.totalStars += (stars - oldStars);
        }
      }
      
      newStats.totalTimeSpent += timeSpent;
      
      // Recalcular promedio
      const allScores = Object.values({ ...prev.levels, [levelId]: newLevelProgress })
        .filter(l => l.status === 'completed')
        .map(l => l.score);
      newStats.averageScore = allScores.reduce((a, b) => a + b, 0) / allScores.length;
      
      if (score === 100) {
        newStats.perfectLevels += isFirstCompletion ? 1 : 0;
      }
      
      newStats.streak = calculateStreak(prev.stats.lastActivityDate, prev.stats.streak);
      newStats.lastActivityDate = now;
      
      // Desbloquear siguiente nivel
      const updatedLevels = {
        ...prev.levels,
        [levelId]: newLevelProgress,
      };

      newStats.perfectLevels = Object.values(updatedLevels).filter(
        (level) => level.status === 'completed' && level.score === 100,
      ).length;
      
      if (stars >= 1 && !updatedLevels[levelId + 1]) {
        updatedLevels[levelId + 1] = {
          levelId: levelId + 1,
          status: 'unlocked',
          stars: 0,
          score: 0,
          attempts: 0,
          timeSpent: 0,
        };
      }
      
      return {
        ...prev,
        levels: updatedLevels,
        stats: newStats,
        profile: {
          ...prev.profile,
          lastActiveAt: now,
        },
      };
    });
  }, []);

  const checkAndAwardBadges = useCallback((): Achievement[] => {
    if (!progress) return [];
    
    const achievements: Achievement[] = [];
    const newBadges: Badge[] = [...progress.badges];
    
    // Lógica de badges (simplificada, se expandirá en gamification)
    const badgeChecks = [
      {
        id: 'aprendiz',
        name: 'Aprendiz',
        description: 'Completar los primeros 3 niveles',
        icon: '🎓',
        requirement: 'Completa los primeros 3 niveles',
        check: () => progress.stats.totalLevelsCompleted >= 3,
      },
      {
        id: 'explorador',
        name: 'Explorador',
        description: 'Completar 5 niveles con 3 estrellas',
        icon: '🚀',
        requirement: 'Obtén 3 estrellas en 5 niveles',
        check: () => {
          const threeStarLevels = Object.values(progress.levels).filter(l => l.stars === 3).length;
          return threeStarLevels >= 5;
        },
      },
      {
        id: 'innovador',
        name: 'Innovador',
        description: 'Creaste un prompt original que obtuvo calificación perfecta',
        icon: '💡',
        requirement: 'Obtén 100% en un ejercicio de prompt evaluator',
        check: () =>
          Object.values(progress.exercises).some(
            (exercise) =>
              exercise.exerciseType === 'prompt_evaluator' && exercise.score === 100,
          ),
      },
      {
        id: 'educador',
        name: 'Educador',
        description: 'Completaste todos los niveles pedagógicos (13-15)',
        icon: '📚',
        requirement: 'Completa los niveles 13, 14 y 15',
        check: () => [13, 14, 15].every((levelId) => progress.levels[levelId]?.status === 'completed'),
      },
      {
        id: 'maestro',
        name: 'Maestro del Prompt',
        description: 'Completaste todos los 15 niveles con 3 estrellas',
        icon: '🌟',
        requirement: 'Obtén 3 estrellas en todos los niveles',
        check: () => Array.from({ length: 15 }, (_, i) => i + 1).every((levelId) => progress.levels[levelId]?.stars === 3),
      },
      {
        id: 'perfeccionista',
        name: 'Perfeccionista',
        description: 'Obtuviste 100% de puntuación en 5 niveles',
        icon: '🎯',
        requirement: 'Obtén 100% en 5 niveles diferentes',
        check: () => progress.stats.perfectLevels >= 5,
      },
      {
        id: 'racha',
        name: 'Constante',
        description: 'Practicaste 5 días consecutivos',
        icon: '🔥',
        requirement: 'Practica durante 5 días seguidos',
        check: () => progress.stats.streak >= 5,
      },
      {
        id: 'creativo',
        name: 'Narrador Creativo',
        description: 'Completaste 10 ejercicios en modo historia',
        icon: '🎨',
        requirement: 'Completa 10 ejercicios de story mode',
        check: () =>
          progress.stats.storyModeCompletions >= 10,
      },
    ];
    
    badgeChecks.forEach(badgeCheck => {
      const alreadyEarned = newBadges.some(b => b.id === badgeCheck.id && b.earnedAt);
      if (!alreadyEarned && badgeCheck.check()) {
        const badge: Badge = {
          ...badgeCheck,
          earnedAt: new Date(),
        };
        newBadges.push(badge);
        achievements.push({
          badgeId: badge.id,
          title: `¡${badge.name} desbloqueado!`,
          message: badge.description,
          timestamp: new Date(),
        });
      }
    });
    
    if (achievements.length > 0) {
      setProgress(prev => prev ? { ...prev, badges: newBadges } : prev);
    }
    
    return achievements;
  }, [progress]);

  const resetProgress = useCallback(() => {
    const confirmed = window.confirm('¿Estás segura de que quieres reiniciar todo tu progreso?');
    if (confirmed) {
      setProgress(getInitialProgress());
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const exportProgress = useCallback((): string => {
    if (!progress) return '';
    return JSON.stringify({ version: STORAGE_VERSION, progress }, null, 2);
  }, [progress]);

  const importProgress = useCallback((data: string): boolean => {
    try {
      const parsed = JSON.parse(data);
      if (parsed.version === STORAGE_VERSION && parsed.progress) {
        setProgress(parsed.progress);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  const value: ProgressContextType = {
    progress,
    isLoading,
    createProfile,
    updateProfile,
    updateLevelProgress,
    getLevelProgress,
    isLevelUnlocked,
    completeLevel,
    saveExerciseResult,
    checkAndAwardBadges,
    resetProgress,
    exportProgress,
    importProgress,
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return context;
}

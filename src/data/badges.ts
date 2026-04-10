import type { Badge } from '@/types';

const isPromptEvaluatorExercise = (exercise: any): boolean =>
  exercise?.exerciseType === 'prompt_evaluator' ||
  String(exercise?.exerciseId || '').includes('evaluator');

const isStoryModeExercise = (exercise: any): boolean =>
  exercise?.exerciseType === 'story_mode' ||
  String(exercise?.exerciseId || '').includes('story');

// Sistema de badges con requisitos específicos
export const badges: Badge[] = [
  {
    id: 'aprendiz',
    name: 'Aprendiz',
    description: 'Completaste los primeros 3 niveles',
    icon: '🎓',
    requirement: 'Completa los primeros 3 niveles',
  },
  {
    id: 'explorador',
    name: 'Explorador',
    description: 'Obtuviste 3 estrellas en 5 niveles diferentes',
    icon: '🚀',
    requirement: 'Obtén 3 estrellas en 5 niveles',
  },
  {
    id: 'innovador',
    name: 'Innovador',
    description: 'Creaste un prompt original que obtuvo calificación perfecta',
    icon: '💡',
    requirement: 'Obtén 100% en un ejercicio de prompt evaluator',
  },
  {
    id: 'educador',
    name: 'Educador',
    description: 'Completaste todos los niveles pedagógicos (13-15)',
    icon: '📚',
    requirement: 'Completa los niveles 13, 14 y 15',
  },
  {
    id: 'maestro',
    name: 'Maestro del Prompt',
    description: 'Completaste todos los 15 niveles con 3 estrellas',
    icon: '🌟',
    requirement: 'Obtén 3 estrellas en todos los niveles',
  },
  {
    id: 'perfeccionista',
    name: 'Perfeccionista',
    description: 'Obtuviste 100% de puntuación en 5 niveles',
    icon: '🎯',
    requirement: 'Obtén 100% en 5 niveles diferentes',
  },
  {
    id: 'racha',
    name: 'Constante',
    description: 'Practicaste 5 días consecutivos',
    icon: '🔥',
    requirement: 'Practica durante 5 días seguidos',
  },
  {
    id: 'creativo',
    name: 'Narrador Creativo',
    description: 'Completaste 10 ejercicios en modo historia',
    icon: '🎨',
    requirement: 'Completa 10 ejercicios de story mode',
  },
];

// Función para verificar si un badge debe ser otorgado
export const checkBadgeEligibility = (badgeId: string, userProgress: any): boolean => {
  const badge = badges.find(b => b.id === badgeId);
  if (!badge) return false;

  const { levels, exercises, stats } = userProgress;

  switch (badgeId) {
    case 'aprendiz':
      return stats.totalLevelsCompleted >= 3;

    case 'explorador': {
      const threeStarLevels = Object.values(levels).filter((l: any) => l.stars === 3).length;
      return threeStarLevels >= 5;
    }

    case 'innovador': {
      const perfectPromptEvaluator = Object.values(exercises).some(
        (e: any) => isPromptEvaluatorExercise(e) && e.score === 100
      );
      return perfectPromptEvaluator;
    }

    case 'educador': {
      const pedagogicalLevels = [13, 14, 15];
      return pedagogicalLevels.every(levelId => 
        levels[levelId]?.status === 'completed'
      );
    }

    case 'maestro': {
      const allLevels = Array.from({ length: 15 }, (_, i) => i + 1);
      return allLevels.every(levelId => levels[levelId]?.stars === 3);
    }

    case 'perfeccionista':
      return stats.perfectLevels >= 5;

    case 'racha':
      return stats.streak >= 5;

    case 'creativo': {
      const storyModeCompletions =
        stats.storyModeCompletions ||
        Object.values(exercises).filter((e: any) => isStoryModeExercise(e) && e.passed)
          .length;
      return storyModeCompletions >= 10;
    }

    default:
      return false;
  }
};

// Obtener progreso de un badge específico (para badges progresivos)
export const getBadgeProgress = (badgeId: string, userProgress: any): number => {
  const { levels, exercises, stats } = userProgress;

  switch (badgeId) {
    case 'aprendiz':
      return Math.min(100, (stats.totalLevelsCompleted / 3) * 100);

    case 'explorador': {
      const threeStarLevels = Object.values(levels).filter((l: any) => l.stars === 3).length;
      return Math.min(100, (threeStarLevels / 5) * 100);
    }

    case 'educador': {
      const pedagogicalCompleted = [13, 14, 15].filter(
        levelId => levels[levelId]?.status === 'completed'
      ).length;
      return Math.min(100, (pedagogicalCompleted / 3) * 100);
    }

    case 'maestro': {
      const allLevels = Array.from({ length: 15 }, (_, i) => i + 1);
      const threeStarCount = allLevels.filter(levelId => levels[levelId]?.stars === 3).length;
      return Math.min(100, (threeStarCount / 15) * 100);
    }

    case 'perfeccionista':
      return Math.min(100, (stats.perfectLevels / 5) * 100);

    case 'racha':
      return Math.min(100, (stats.streak / 5) * 100);

    case 'creativo': {
      const storyModeCompletions =
        stats.storyModeCompletions ||
        Object.values(exercises).filter((e: any) => isStoryModeExercise(e) && e.passed)
          .length;
      return Math.min(100, (storyModeCompletions / 10) * 100);
    }

    default:
      return 0;
  }
};

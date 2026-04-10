import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProgress } from '@/contexts';
import { getLevelById } from '@/data/levels';
import { getExercisesForLevel } from '@/data/exercises';
import { LevelDetail, LevelComplete } from '@/components/levels';
import {
  MultipleChoice,
  PromptBuilder,
  PromptEvaluator,
  StoryMode,
  PromptIdentification,
  PromptCorrection,
} from '@/components/exercises';
import { evaluationService } from '@/services';
import { LoadingSpinner, ErrorMessage } from '@/components/shared';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { ExerciseResult } from '@/types';
import { toast } from 'sonner';

export function LevelPage() {
  const { levelId } = useParams<{ levelId: string }>();
  const navigate = useNavigate();
  const {
    progress,
    isLoading,
    updateLevelProgress,
    completeLevel,
    saveExerciseResult,
    isLevelUnlocked,
    checkAndAwardBadges,
  } = useProgress();

  const [phase, setPhase] = useState<'theory' | 'exercises' | 'complete'>('theory');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exerciseResults, setExerciseResults] = useState<ExerciseResult[]>([]);
  const [finalLevelScore, setFinalLevelScore] = useState<number | null>(null);
  const [previousBestScore, setPreviousBestScore] = useState(0);
  const [badgesChecked, setBadgesChecked] = useState(false);
  const [completionRequestedAt, setCompletionRequestedAt] = useState<number | null>(null);
  const [startTime] = useState(Date.now());

  const numericLevelId = parseInt(levelId || '1', 10);
  const level = getLevelById(numericLevelId);
  const exercises = getExercisesForLevel(numericLevelId);

  // Verificar si el nivel está desbloqueado
  useEffect(() => {
    if (isLoading || !level) {
      return;
    }

    if (!isLevelUnlocked(numericLevelId)) {
      toast.error('Este nivel está bloqueado');
      navigate('/levels');
    }
  }, [isLoading, level, numericLevelId, isLevelUnlocked, navigate]);

  // Marcar nivel como en progreso
  useEffect(() => {
    if (level && phase === 'exercises') {
      updateLevelProgress(numericLevelId, { status: 'in_progress' });
    }
  }, [level, phase, numericLevelId, updateLevelProgress]);

  useEffect(() => {
    if (phase !== 'complete' || badgesChecked || completionRequestedAt === null) {
      return;
    }

    const levelProgress = progress?.levels[numericLevelId];
    const completedAt = levelProgress?.completedAt;

    if (levelProgress?.status !== 'completed' || !completedAt) {
      return;
    }

    if (completedAt.getTime() < completionRequestedAt) {
      return;
    }

    const newBadges = checkAndAwardBadges();
    if (newBadges.length > 0) {
      newBadges.forEach((badge) => {
        toast.success(`🎉 ¡Badge desbloqueado: ${badge.title}!`);
      });
    }

    setBadgesChecked(true);
  }, [
    phase,
    badgesChecked,
    completionRequestedAt,
    progress,
    numericLevelId,
    checkAndAwardBadges,
  ]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <LoadingSpinner text="Cargando progreso..." />
      </div>
    );
  }

  if (!level) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage
          title="Nivel no encontrado"
          message="No se pudo encontrar este nivel."
          onRetry={() => navigate('/levels')}
        />
      </div>
    );
  }

  const handleStartExercises = () => {
    if (exercises.length === 0) {
      // Si no hay ejercicios, completar automáticamente
      handleLevelComplete(100);
    } else {
      setPhase('exercises');
    }
  };

  const handleExerciseComplete = (
    exerciseId: string,
    score: number,
    userAnswer: string | string[],
    feedbackOverride?: string,
  ) => {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    if (!exercise) return;

    const result: ExerciseResult = {
      exerciseId,
      exerciseType: exercise.type,
      score,
      passed: score >= 60,
      userAnswer: Array.isArray(userAnswer) ? userAnswer.join(', ') : userAnswer,
      feedback: feedbackOverride || (score >= 60 ? '¡Bien hecho!' : 'Intenta mejorar'),
      completedAt: new Date(),
      timeSpent: 0,
    };

    saveExerciseResult(result);

    const newResults = [...exerciseResults, result];
    setExerciseResults(newResults);

    // Si hay más ejercicios, pasar al siguiente
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      toast.success('Ejercicio completado');
    } else {
      // Todos los ejercicios completados
      const levelScore = evaluationService.calculateLevelScore(newResults);
      handleLevelComplete(levelScore);
    }
  };

  const handleLevelComplete = (score: number) => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000 / 60); // en minutos
    const completionTimestamp = Date.now();

    setPreviousBestScore(progress?.levels[numericLevelId]?.score || 0);
    setFinalLevelScore(score);
    setBadgesChecked(false);
    setCompletionRequestedAt(completionTimestamp);
    
    completeLevel(numericLevelId, score, timeSpent);

    setPhase('complete');
  };

  const currentExercise = exercises[currentExerciseIndex];
  const exerciseProgress = exercises.length > 0 
    ? ((currentExerciseIndex + 1) / exercises.length) * 100 
    : 100;

  // Fase de teoría
  if (phase === 'theory') {
    return (
      <div className="container mx-auto px-4 py-8">
        <LevelDetail level={level} onStartExercises={handleStartExercises} />
      </div>
    );
  }

  // Fase de ejercicios
  if (phase === 'exercises' && currentExercise) {
    return (
      <div className="container mx-auto px-4 py-8">
        {/* Progreso de ejercicios */}
        <Card className="mb-6 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">
              Ejercicio {currentExerciseIndex + 1} de {exercises.length}
            </span>
            <span className="text-sm text-muted-foreground">
              Nivel {level.id}: {level.title}
            </span>
          </div>
          <Progress value={exerciseProgress} className="h-2" />
        </Card>

        {/* Renderizar ejercicio actual */}
        <Card key={currentExercise.id} className="p-6">
          {currentExercise.type === 'multiple_choice' && (
            <MultipleChoice
              exercise={currentExercise}
              onComplete={(selectedId) => {
                const result = evaluationService.evaluateMultipleChoice(
                  currentExercise,
                  selectedId
                );
                handleExerciseComplete(
                  currentExercise.id,
                  result.score,
                  selectedId
                );
              }}
            />
          )}

          {currentExercise.type === 'prompt_builder' && (
            <PromptBuilder
              exercise={currentExercise}
              onComplete={(userPrompt) => {
                const { score } = evaluationService.validatePromptBuilder(
                  userPrompt,
                  currentExercise.successCriteria
                );
                handleExerciseComplete(currentExercise.id, score, userPrompt);
              }}
            />
          )}

          {currentExercise.type === 'prompt_evaluator' && (
            <PromptEvaluator
              exercise={currentExercise}
              onComplete={(score, userPrompt) => {
                handleExerciseComplete(currentExercise.id, score, userPrompt);
              }}
            />
          )}

          {currentExercise.type === 'story_mode' && (
            <StoryMode
              exercise={currentExercise}
              onComplete={(response) => {
                const result = evaluationService.evaluateStoryMode(response);
                handleExerciseComplete(
                  currentExercise.id,
                  result.score,
                  response,
                  result.feedback,
                );
              }}
            />
          )}

          {currentExercise.type === 'identification' && (
            <PromptIdentification
              exercise={currentExercise}
              onComplete={(answers) => {
                const result = evaluationService.evaluateIdentification(
                  currentExercise,
                  answers,
                );
                const answerSummary = Object.entries(answers).map(
                  ([promptId, isGood]) =>
                    `${promptId}:${isGood ? 'bueno' : 'mejorable'}`,
                );
                handleExerciseComplete(
                  currentExercise.id,
                  result.score,
                  answerSummary,
                  result.feedback,
                );
              }}
            />
          )}

          {currentExercise.type === 'correction' && (
            <PromptCorrection
              exercise={currentExercise}
              onComplete={(correctedPrompt, identifiedIssues) => {
                const result = evaluationService.evaluateCorrection(
                  currentExercise,
                  correctedPrompt,
                  identifiedIssues,
                );
                handleExerciseComplete(
                  currentExercise.id,
                  result.score,
                  correctedPrompt,
                  result.feedback,
                );
              }}
            />
          )}

          {(currentExercise.type !== 'multiple_choice' &&
            currentExercise.type !== 'prompt_builder' &&
            currentExercise.type !== 'prompt_evaluator' &&
            currentExercise.type !== 'story_mode' &&
            currentExercise.type !== 'identification' &&
            currentExercise.type !== 'correction') && (
            <ErrorMessage
              title="Tipo de ejercicio no soportado"
              message="Este ejercicio aún no tiene una vista implementada."
            />
          )}
        </Card>
      </div>
    );
  }

  // Fase de completitud
  if (phase === 'complete') {
    const levelScore = finalLevelScore ?? evaluationService.calculateLevelScore(exerciseResults);
    const stars = evaluationService.calculateStars(levelScore);
    const isNewRecord = levelScore > previousBestScore;

    return (
      <div className="container mx-auto px-4 py-8">
        <LevelComplete
          levelId={numericLevelId}
          score={levelScore}
          stars={stars}
          isNewRecord={isNewRecord}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <LoadingSpinner text="Cargando nivel..." />
    </div>
  );
}

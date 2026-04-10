import type {
  ExerciseResult,
  MultipleChoiceExercise,
  IdentificationExercise,
  CorrectionExercise,
} from '@/types';

class EvaluationService {
  // Evaluar ejercicio de opción múltiple
  evaluateMultipleChoice(exercise: MultipleChoiceExercise, selectedOptionId: string): ExerciseResult {
    const selectedOption = exercise.options.find(opt => opt.id === selectedOptionId);
    
    if (!selectedOption) {
      return {
        exerciseId: exercise.id,
        score: 0,
        passed: false,
        userAnswer: selectedOptionId,
        feedback: 'Opción inválida seleccionada.',
        completedAt: new Date(),
        timeSpent: 0,
      };
    }

    const score = selectedOption.isCorrect ? 100 : 0;
    
    return {
      exerciseId: exercise.id,
      score,
      passed: selectedOption.isCorrect,
      userAnswer: selectedOptionId,
      feedback: selectedOption.feedback,
      completedAt: new Date(),
      timeSpent: 0,
    };
  }

  // Evaluar ejercicio de identificación (bueno/malo)
  evaluateIdentification(
    exercise: IdentificationExercise,
    answers: Record<string, boolean>,
  ): {
    score: number;
    correctCount: number;
    total: number;
    feedback: string;
  } {
    const total = exercise.prompts.length;
    if (total === 0) {
      return {
        score: 0,
        correctCount: 0,
        total: 0,
        feedback: 'Este ejercicio no tiene prompts para evaluar.',
      };
    }

    const correctCount = exercise.prompts.reduce((acc, prompt) => {
      return answers[prompt.id] === prompt.isGood ? acc + 1 : acc;
    }, 0);

    const score = Math.round((correctCount / total) * 100);

    if (score >= 90) {
      return {
        score,
        correctCount,
        total,
        feedback: '¡Excelente análisis! Identificaste correctamente casi todos los prompts.',
      };
    }

    if (score >= 70) {
      return {
        score,
        correctCount,
        total,
        feedback: 'Buen trabajo. Vas por buen camino identificando calidad de prompts.',
      };
    }

    return {
      score,
      correctCount,
      total,
      feedback: 'Revisa los criterios de calidad y vuelve a intentarlo para mejorar.',
    };
  }

  // Evaluar ejercicio de corrección de prompts
  evaluateCorrection(
    exercise: CorrectionExercise,
    correctedPrompt: string,
    identifiedIssues: string[],
  ): {
    score: number;
    missingIssues: string[];
    feedback: string;
  } {
    const uniqueIssues = Array.from(new Set(identifiedIssues));
    const missingIssues = exercise.issues.filter(
      (issue) => !uniqueIssues.includes(issue),
    );
    const issueCoverage =
      exercise.issues.length === 0
        ? 1
        : (exercise.issues.length - missingIssues.length) / exercise.issues.length;

    const text = correctedPrompt.trim();
    const words = text.split(/\s+/).filter(Boolean).length;

    let qualityScore = 0;
    if (words >= 15) qualityScore += 15;
    if (words >= 25) qualityScore += 10;
    if (/para|dirigido|estudiantes|audiencia|nivel/i.test(text)) qualityScore += 15;
    if (/\d+|paso|lista|tabla|formato|estructura|incluye/i.test(text)) qualityScore += 15;
    if (/actua|actúa|rol|objetivo|contexto/i.test(text)) qualityScore += 10;

    const score = Math.min(100, Math.round(issueCoverage * 35 + qualityScore + 15));

    let feedback =
      score >= 85
        ? '¡Muy buena corrección! Tu versión mejora claramente el prompt original.'
        : score >= 65
          ? 'Buena corrección. Hay mejoras visibles, pero todavía puedes afinarlo más.'
          : 'La corrección inicial está bien, pero necesita más especificidad y estructura.';

    if (missingIssues.length > 0) {
      feedback += ` Revisa también estos puntos: ${missingIssues.join(', ')}.`;
    }

    return {
      score,
      missingIssues,
      feedback,
    };
  }

  // Evaluación heurística para story mode
  evaluateStoryMode(response: string): {
    score: number;
    feedback: string;
  } {
    const text = response.trim();
    if (!text) {
      return {
        score: 0,
        feedback: 'Debes escribir una respuesta para completar la historia.',
      };
    }

    const words = text.split(/\s+/).filter(Boolean).length;

    let score = 30;
    if (words >= 15) score += 20;
    if (words >= 30) score += 15;
    if (/para|estudiantes|audiencia|nivel|objetivo|contexto/i.test(text)) score += 20;
    if (/\d+|paso|estructura|formato|incluye|ejemplo/i.test(text)) score += 15;

    score = Math.min(100, score);

    if (score >= 85) {
      return {
        score,
        feedback: 'Gran respuesta narrativa: clara, específica y aplicable al contexto educativo.',
      };
    }

    if (score >= 65) {
      return {
        score,
        feedback: 'Buena respuesta. Puedes mejorarla agregando más contexto y precisión.',
      };
    }

    return {
      score,
      feedback: 'Vas bien, pero intenta estructurar mejor la respuesta y ser más específica.',
    };
  }

  // Calcular estrellas basado en score
  calculateStars(score: number): number {
    if (score >= 90) return 3;
    if (score >= 75) return 2;
    if (score >= 60) return 1;
    return 0;
  }

  // Calcular score de nivel basado en ejercicios completados
  calculateLevelScore(exerciseResults: ExerciseResult[]): number {
    if (exerciseResults.length === 0) return 0;
    
    const totalPoints = exerciseResults.reduce((sum, result) => sum + result.score, 0);
    return Math.round(totalPoints / exerciseResults.length);
  }

  // Determinar si un nivel está aprobado
  isLevelPassed(score: number): boolean {
    return score >= 60;
  }

  // Generar feedback motivador basado en score
  generateFeedback(score: number, stars: number): string {
    if (stars === 3) {
      return '¡Excelente trabajo! 🌟 Has demostrado dominio completo de este nivel. ¡Sigue así!';
    } else if (stars === 2) {
      return '¡Muy bien! ⭐⭐ Tienes un buen entendimiento. Puedes reintentar para mejorar tu puntuación.';
    } else if (stars === 1) {
      return '¡Buen esfuerzo! ⭐ Has pasado el nivel, pero hay espacio para mejorar. ¡Sigue practicando!';
    } else {
      return 'Aún no has alcanzado el mínimo. No te desanimes, revisa el contenido y vuelve a intentarlo. ¡Tú puedes! 💪';
    }
  }

  // Comparar puntuaciones (para ver mejora)
  compareScores(previousScore: number, newScore: number): {
    improved: boolean;
    difference: number;
    message: string;
  } {
    const difference = newScore - previousScore;
    
    if (difference > 0) {
      return {
        improved: true,
        difference,
        message: `¡Mejoraste ${difference} puntos! 📈`,
      };
    } else if (difference < 0) {
      return {
        improved: false,
        difference,
        message: `Bajaste ${Math.abs(difference)} puntos. No te preocupes, sigue practicando.`,
      };
    } else {
      return {
        improved: false,
        difference: 0,
        message: 'Mantuviste la misma puntuación.',
      };
    }
  }

  // Validar respuesta de prompt builder
  validatePromptBuilder(userPrompt: string, requiredElements: string[]): {
    score: number;
    missingElements: string[];
    feedback: string;
  } {
    const lowerPrompt = userPrompt.toLowerCase();
    const missingElements: string[] = [];
    
    let elementsFound = 0;
    requiredElements.forEach(element => {
      if (!lowerPrompt.includes(element.toLowerCase())) {
        missingElements.push(element);
      } else {
        elementsFound++;
      }
    });
    
    const score = Math.round((elementsFound / requiredElements.length) * 100);
    
    let feedback = '';
    if (score === 100) {
      feedback = '¡Perfecto! Incluiste todos los elementos necesarios.';
    } else if (score >= 70) {
      feedback = `Buen trabajo. Te faltaron: ${missingElements.join(', ')}.`;
    } else {
      feedback = `Necesitas incluir más elementos: ${missingElements.join(', ')}.`;
    }
    
    return { score, missingElements, feedback };
  }

  // Calcular tiempo promedio por ejercicio
  calculateAverageTime(results: ExerciseResult[]): number {
    if (results.length === 0) return 0;
    
    const totalTime = results.reduce((sum, result) => sum + result.timeSpent, 0);
    return Math.round(totalTime / results.length);
  }

  // Determinar nivel de dificultad recomendado
  recommendDifficulty(averageScore: number): 'beginner' | 'intermediate' | 'advanced' {
    if (averageScore >= 85) return 'advanced';
    if (averageScore >= 65) return 'intermediate';
    return 'beginner';
  }
}

export const evaluationService = new EvaluationService();

// Tipos relacionados con ejercicios y actividades

export type ExerciseType = 
  | 'multiple_choice' 
  | 'prompt_builder' 
  | 'prompt_evaluator' 
  | 'story_mode'
  | 'identification'
  | 'correction';

export interface BaseExercise {
  id: string;
  type: ExerciseType;
  levelId: number;
  title: string;
  instruction: string;
  points: number;
  timeLimit?: number; // en segundos, opcional
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple_choice';
  question: string;
  options: MultipleChoiceOption[];
  explanation: string;
}

export interface MultipleChoiceOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface PromptBuilderExercise extends BaseExercise {
  type: 'prompt_builder';
  scenario: string;
  steps: BuilderStep[];
  successCriteria: string[];
}

export interface BuilderStep {
  id: string;
  instruction: string;
  hint?: string;
  placeholder: string;
}

export interface PromptEvaluatorExercise extends BaseExercise {
  type: 'prompt_evaluator';
  scenario: string;
  evaluationCriteria: EvaluationCriterion[];
  minScore: number; // mínimo para aprobar
  useRealAI: boolean;
}

export interface EvaluationCriterion {
  id: string;
  name: string;
  description: string;
  weight: number; // 0-1
}

export interface StoryModeExercise extends BaseExercise {
  type: 'story_mode';
  storyId: string;
}

export interface IdentificationExercise extends BaseExercise {
  type: 'identification';
  prompts: PromptToIdentify[];
}

export interface PromptToIdentify {
  id: string;
  prompt: string;
  isGood: boolean;
  reason: string;
}

export interface CorrectionExercise extends BaseExercise {
  type: 'correction';
  badPrompt: string;
  issues: string[];
  hints: string[];
  goodPromptExample: string;
}

export type Exercise = 
  | MultipleChoiceExercise 
  | PromptBuilderExercise 
  | PromptEvaluatorExercise 
  | StoryModeExercise
  | IdentificationExercise
  | CorrectionExercise;

export interface ExerciseResult {
  exerciseId: string;
  exerciseType?: ExerciseType;
  score: number; // 0-100
  passed: boolean;
  userAnswer: string | string[];
  feedback: string;
  completedAt: Date;
  timeSpent: number; // en segundos
}

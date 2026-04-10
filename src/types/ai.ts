// Tipos relacionados con integración de IA

export type AIProvider = 'openai' | 'anthropic' | 'openrouter';

export type AIModel = 
  | 'gpt-4' 
  | 'gpt-4-turbo' 
  | 'gpt-3.5-turbo'
  | 'claude-3-5-sonnet'
  | 'claude-3-opus'
  | 'openai/gpt-4'
  | 'openai/gpt-4-turbo'
  | 'openai/gpt-3.5-turbo'
  | 'anthropic/claude-3.5-sonnet'
  | 'anthropic/claude-3-opus'
  | 'google/gemini-pro'
  | string; // Permite cualquier modelo de OpenRouter

export interface AIConfig {
  provider: AIProvider;
  model: AIModel;
  apiKey: string;
  maxTokens?: number;
  temperature?: number;
  timeout?: number; // en ms
}

export interface AIRequest {
  prompt: string;
  systemPrompt?: string;
  context?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface AIResponse {
  content: string;
  usage?: TokenUsage;
  finishReason: string;
  model: string;
  timestamp: Date;
}

export interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface AIError {
  code: string;
  message: string;
  details?: string;
  retryable: boolean;
}

// Para evaluación de prompts del usuario
export interface PromptEvaluation {
  score: number; // 0-100
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  criteriaScores: Record<string, number>; // criterio -> score
  overallFeedback: string;
}

// Para caché de respuestas (optimización de costos)
export interface CachedResponse {
  promptHash: string;
  response: AIResponse;
  timestamp: Date;
  expiresAt: Date;
}

export interface AIServiceStatus {
  isOnline: boolean;
  lastChecked: Date;
  rateLimit?: RateLimit;
  error?: AIError;
}

export interface RateLimit {
  remaining: number;
  limit: number;
  resetAt: Date;
}

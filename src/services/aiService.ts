import OpenAI from "openai";
import type {
  AIConfig,
  AIRequest,
  AIResponse,
  AIError,
  PromptEvaluation,
} from "@/types";

class AIService {
  private client: OpenAI | null = null;
  private config: AIConfig | null = null;

  // Inicializar cliente (OpenRouter o OpenAI directo)
  initialize(
    apiKey: string,
    provider: "openrouter" | "openai" = "openrouter",
    model?: string,
  ) {
    const defaultModel =
      provider === "openrouter"
        ? process.env.BUN_PUBLIC_OPENROUTER_MODEL || "openai/gpt-4"
        : "gpt-4";

    this.config = {
      provider,
      model: model || defaultModel,
      apiKey,
      maxTokens: 1000,
      temperature: 0.7,
      timeout: 30000,
    };

    if (provider === "openrouter") {
      // Configurar cliente para OpenRouter
      this.client = new OpenAI({
        apiKey,
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
        defaultHeaders: {
          "HTTP-Referer": window.location.origin,
          "X-Title": "Prompt Teacher",
        },
      });
    } else {
      // Configurar cliente para OpenAI directo
      this.client = new OpenAI({
        apiKey,
        dangerouslyAllowBrowser: true,
      });
    }
  }

  // Verificar si está inicializado
  isInitialized(): boolean {
    return this.client !== null;
  }

  // Enviar prompt a la IA
  async sendPrompt(request: AIRequest): Promise<AIResponse> {
    if (!this.client || !this.config) {
      throw this.createError(
        "AI service not initialized",
        "NOT_INITIALIZED",
        false,
      );
    }

    try {
      const response = await this.client.chat.completions.create({
        model: this.config.model,
        messages: [
          ...(request.systemPrompt
            ? [{ role: "system" as const, content: request.systemPrompt }]
            : []),
          ...(request.context
            ? [
                {
                  role: "system" as const,
                  content: `Contexto: ${request.context}`,
                },
              ]
            : []),
          { role: "user" as const, content: request.prompt },
        ],
        max_tokens: request.maxTokens || this.config.maxTokens,
        temperature: request.temperature || this.config.temperature,
      });

      const choice = response.choices[0];
      if (!choice || !choice.message) {
        throw this.createError("No response from AI", "NO_RESPONSE", true);
      }

      return {
        content: choice.message.content || "",
        usage: response.usage
          ? {
              promptTokens: response.usage.prompt_tokens,
              completionTokens: response.usage.completion_tokens,
              totalTokens: response.usage.total_tokens,
            }
          : undefined,
        finishReason: choice.finish_reason,
        model: response.model,
        timestamp: new Date(),
      };
    } catch (error: any) {
      if (error.status === 429) {
        throw this.createError("Rate limit exceeded", "RATE_LIMIT", true);
      } else if (error.status === 401) {
        throw this.createError("Invalid API key", "INVALID_KEY", false);
      } else if (error.code === "ECONNABORTED") {
        throw this.createError("Request timeout", "TIMEOUT", true);
      }

      throw this.createError(error.message || "Unknown error", "UNKNOWN", true);
    }
  }

  // Evaluar un prompt del usuario
  async evaluatePrompt(
    userPrompt: string,
    criteria: Array<{
      id: string;
      name: string;
      description: string;
      weight: number;
    }>,
  ): Promise<PromptEvaluation> {
    const systemPrompt = `Eres un experto en prompt engineering educativo. Tu tarea es evaluar la calidad de prompts creados por docentes que están aprendiendo.

Criterios de evaluación:
${criteria.map((c) => `- ${c.name}: ${c.description} (peso: ${c.weight * 100}%)`).join("\n")}

Evalúa el siguiente prompt y proporciona:
1. Una puntuación de 0-100 para cada criterio
2. Lista de fortalezas (2-3 puntos)
3. Lista de debilidades (2-3 puntos)
4. Sugerencias específicas de mejora (2-3 puntos)
5. Feedback general motivador

Responde en formato JSON:
{
  "criteriaScores": { "criterioId": puntuación },
  "strengths": ["fortaleza1", "fortaleza2"],
  "weaknesses": ["debilidad1", "debilidad2"],
  "suggestions": ["sugerencia1", "sugerencia2"],
  "overallFeedback": "texto motivador"
}`;

    try {
      const response = await this.sendPrompt({
        prompt: `Evalúa este prompt:\n\n"${userPrompt}"`,
        systemPrompt,
        temperature: 0.3, // Más determinístico para evaluaciones
      });

      // Parsear respuesta JSON
      const jsonMatch = response.content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("Invalid evaluation response format");
      }

      const evaluation = JSON.parse(jsonMatch[0]);

      // Calcular score ponderado
      let totalScore = 0;
      for (const criterion of criteria) {
        const score = evaluation.criteriaScores[criterion.id] || 0;
        totalScore += score * criterion.weight;
      }

      return {
        score: Math.round(totalScore),
        strengths: evaluation.strengths || [],
        weaknesses: evaluation.weaknesses || [],
        suggestions: evaluation.suggestions || [],
        criteriaScores: evaluation.criteriaScores || {},
        overallFeedback: evaluation.overallFeedback || "",
      };
    } catch (error: any) {
      console.error("Error evaluating prompt:", error);

      // Fallback: evaluación básica sin IA
      return this.basicEvaluation(userPrompt, criteria);
    }
  }

  // Evaluación básica sin IA (fallback)
  private basicEvaluation(
    prompt: string,
    criteria: Array<{ id: string; weight: number }>,
  ): PromptEvaluation {
    const wordCount = prompt.trim().split(/\s+/).length;
    const hasNumbers = /\d+/.test(prompt);
    const hasContext = /para|sobre|dirigido|estudiantes|nivel/i.test(prompt);

    let baseScore = 40;
    if (wordCount >= 10) baseScore += 20;
    if (hasNumbers) baseScore += 15;
    if (hasContext) baseScore += 25;

    const criteriaScores: Record<string, number> = {};
    criteria.forEach((c) => {
      criteriaScores[c.id] = baseScore;
    });

    return {
      score: Math.min(100, baseScore),
      strengths: wordCount >= 15 ? ["El prompt tiene suficiente detalle"] : [],
      weaknesses: wordCount < 10 ? ["El prompt podría ser más específico"] : [],
      suggestions: [
        "Intenta agregar más contexto sobre la audiencia",
        "Especifica el formato deseado",
      ],
      criteriaScores,
      overallFeedback: "¡Buen intento! Sigue practicando para mejorar.",
    };
  }

  // Crear error estandarizado
  private createError(
    message: string,
    code: string,
    retryable: boolean,
  ): AIError {
    return {
      code,
      message,
      retryable,
    };
  }

  // Limpiar configuración
  cleanup() {
    this.client = null;
    this.config = null;
  }
}

export const aiService = new AIService();

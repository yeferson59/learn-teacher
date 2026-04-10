import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { LoadingSpinner } from "@/components/shared";
import type { PromptEvaluatorExercise, PromptEvaluation } from "@/types";
import { aiService } from "@/services/aiService";
import { Sparkles, CheckCircle2, AlertCircle, Lightbulb } from "lucide-react";
import { toast } from "sonner";

interface PromptEvaluatorProps {
  exercise: PromptEvaluatorExercise;
  onComplete: (score: number, userPrompt: string) => void;
}

export function PromptEvaluator({
  exercise,
  onComplete,
}: PromptEvaluatorProps) {
  const [userPrompt, setUserPrompt] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [evaluation, setEvaluation] = useState<PromptEvaluation | null>(null);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);

  // Verificar si hay API key configurada (priorizar OpenRouter)
  useEffect(() => {
    const openRouterKey = process.env.BUN_PUBLIC_OPENROUTER_API_KEY;
    const model = process.env.BUN_PUBLIC_OPENROUTER_MODEL;
    const openAIKey = process.env.BUN_PUBLIC_OPENAI_API_KEY;

    if (openRouterKey && openRouterKey !== "tu_api_key_aqui") {
      aiService.initialize(openRouterKey, "openrouter", model);
      setHasApiKey(true);
    } else if (openAIKey && openAIKey !== "tu_api_key_aqui") {
      aiService.initialize(openAIKey, "openai");
      setHasApiKey(true);
    } else {
      setHasApiKey(false);
    }

    return () => {
      aiService.cleanup();
    };
  }, []);

  const handleEvaluate = async () => {
    if (!userPrompt.trim()) {
      toast.error("Por favor escribe un prompt primero");
      return;
    }

    setIsEvaluating(true);
    setEvaluation(null);
    setAiResponse(null);

    try {
      // Evaluar el prompt
      const result = await aiService.evaluatePrompt(
        userPrompt,
        exercise.evaluationCriteria,
      );

      setEvaluation(result);

      // Si usa IA real y está configurada, generar respuesta
      if (exercise.useRealAI && hasApiKey) {
        setIsGenerating(true);
        const response = await aiService.sendPrompt({
          prompt: userPrompt,
          systemPrompt: "Eres un asistente educativo amigable y útil.",
        });
        setAiResponse(response.content);
      }
    } catch (error: any) {
      console.error("Error evaluating prompt:", error);
      toast.error(error.message || "Error al evaluar el prompt");
    } finally {
      setIsEvaluating(false);
      setIsGenerating(false);
    }
  };

  const handleSubmit = () => {
    if (evaluation && evaluation.score >= exercise.minScore) {
      onComplete(evaluation.score, userPrompt);
    } else {
      toast.error(`Necesitas al menos ${exercise.minScore}% para continuar`);
    }
  };

  const handleTryAgain = () => {
    setUserPrompt("");
    setEvaluation(null);
    setAiResponse(null);
  };

  return (
    <div className="space-y-6">
      {/* Título y escenario */}
      <div>
        <h3 className="text-xl font-bold mb-2">{exercise.title}</h3>
        <p className="text-muted-foreground mb-4">{exercise.instruction}</p>

        <Card className="p-4 bg-primary/5">
          <p className="font-medium text-sm">{exercise.scenario}</p>
        </Card>
      </div>

      {/* Criterios de evaluación */}
      <Card className="p-4">
        <h4 className="font-semibold mb-3 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-green-500" />
          Criterios de Evaluación
        </h4>
        <div className="space-y-2">
          {exercise.evaluationCriteria.map((criterion) => (
            <div key={criterion.id} className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <div className="flex-1">
                <span className="font-medium">{criterion.name}</span>
                <span className="text-sm text-muted-foreground">
                  {" "}
                  - {criterion.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Input del usuario */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Tu Prompt:</label>
        <Textarea
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
          placeholder="Escribe tu prompt aquí..."
          rows={6}
          className="resize-none font-mono text-sm"
          disabled={evaluation !== null}
        />
        <p className="text-xs text-muted-foreground">
          {userPrompt.length} caracteres • Mínimo recomendado: 50
        </p>
      </div>

      {/* Botones de acción */}
      {!evaluation ? (
        <Button
          onClick={handleEvaluate}
          disabled={isEvaluating || userPrompt.trim().length < 10}
          className="w-full"
          size="lg"
        >
          {isEvaluating ? (
            <>
              <LoadingSpinner size="sm" />
              <span className="ml-2">Evaluando...</span>
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Evaluar mi Prompt
            </>
          )}
        </Button>
      ) : null}

      {/* Resultados de evaluación */}
      {evaluation && (
        <div className="space-y-4">
          {/* Score general */}
          <Card
            className={`p-6 ${evaluation.score >= exercise.minScore ? "bg-green-50 border-green-200" : "bg-yellow-50 border-yellow-200"}`}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold">Resultado</h4>
              <div className="text-3xl font-bold">{evaluation.score}%</div>
            </div>
            <Progress value={evaluation.score} className="h-3 mb-2" />
            <p className="text-sm mt-2">{evaluation.overallFeedback}</p>
          </Card>

          {/* Scores por criterio */}
          <Card className="p-6">
            <h4 className="font-semibold mb-4">Desglose por Criterio</h4>
            <div className="space-y-3">
              {exercise.evaluationCriteria.map((criterion) => {
                const score = evaluation.criteriaScores[criterion.id] || 0;
                return (
                  <div key={criterion.id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{criterion.name}</span>
                      <span className="font-semibold">{score}%</span>
                    </div>
                    <Progress value={score} className="h-2" />
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Fortalezas */}
          {evaluation.strengths.length > 0 && (
            <Card className="p-6 bg-green-50 border-green-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2 text-green-900">
                <CheckCircle2 className="h-5 w-5" />
                Fortalezas
              </h4>
              <ul className="space-y-2">
                {evaluation.strengths.map((strength, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-green-800"
                  >
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* Debilidades */}
          {evaluation.weaknesses.length > 0 && (
            <Card className="p-6 bg-yellow-50 border-yellow-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2 text-yellow-900">
                <AlertCircle className="h-5 w-5" />
                Áreas de Mejora
              </h4>
              <ul className="space-y-2">
                {evaluation.weaknesses.map((weakness, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-yellow-800"
                  >
                    <span className="text-yellow-500 mt-0.5">!</span>
                    <span>{weakness}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* Sugerencias */}
          {evaluation.suggestions.length > 0 && (
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h4 className="font-semibold mb-3 flex items-center gap-2 text-blue-900">
                <Lightbulb className="h-5 w-5" />
                Sugerencias de Mejora
              </h4>
              <ul className="space-y-2">
                {evaluation.suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-blue-800"
                  >
                    <span className="text-blue-500 mt-0.5">💡</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* Respuesta de la IA */}
          {isGenerating && (
            <Card className="p-6">
              <LoadingSpinner text="Generando respuesta con tu prompt..." />
            </Card>
          )}

          {aiResponse && (
            <Card className="p-6 bg-purple-50 border-purple-200">
              <h4 className="font-semibold mb-3 text-purple-900 flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Respuesta de la IA con tu Prompt
              </h4>
              <div className="prose prose-sm max-w-none">
                <p className="text-sm text-purple-900 whitespace-pre-wrap">
                  {aiResponse}
                </p>
              </div>
            </Card>
          )}

          {/* Botones finales */}
          <div className="flex gap-2">
            {evaluation.score >= exercise.minScore ? (
              <Button onClick={handleSubmit} className="flex-1" size="lg">
                Continuar
              </Button>
            ) : (
              <Button
                onClick={handleTryAgain}
                variant="outline"
                className="flex-1"
                size="lg"
              >
                Intentar de Nuevo
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Mensaje si no hay API key */}
      {exercise.useRealAI && !hasApiKey && !evaluation && (
        <Card className="p-4 bg-yellow-50 border-yellow-200">
          <p className="text-sm text-yellow-900">
            💡 <strong>Nota:</strong> Para usar evaluación con IA real,
            configura tu API key de OpenRouter
            ({" "}
            BUN_PUBLIC_OPENROUTER_API_KEY
            ) o OpenAI (
            BUN_PUBLIC_OPENAI_API_KEY
            ) en el archivo .env
          </p>
        </Card>
      )}
    </div>
  );
}

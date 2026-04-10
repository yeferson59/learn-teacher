import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { IdentificationExercise } from '@/types';
import { CheckCircle2, XCircle } from 'lucide-react';

interface PromptIdentificationProps {
  exercise: IdentificationExercise;
  onComplete: (answers: Record<string, boolean>) => void;
}

export function PromptIdentification({
  exercise,
  onComplete,
}: PromptIdentificationProps) {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [showFeedback, setShowFeedback] = useState(false);

  const allAnswered = useMemo(() => {
    return exercise.prompts.every((prompt) => prompt.id in answers);
  }, [exercise.prompts, answers]);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-2">{exercise.title}</h3>
        <p className="text-muted-foreground">{exercise.instruction}</p>
      </div>

      <div className="space-y-4">
        {exercise.prompts.map((prompt, index) => {
          const answer = answers[prompt.id];
          const answered = prompt.id in answers;
          const isCorrect = answered && answer === prompt.isGood;

          return (
            <Card key={prompt.id} className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold">Prompt {index + 1}</p>
                {showFeedback && answered && (
                  <span className="text-xs font-medium">
                    {isCorrect ? 'Correcto' : 'Revisar'}
                  </span>
                )}
              </div>

              <p className="text-sm font-mono bg-muted/40 rounded-md p-3">{prompt.prompt}</p>

              <div className="flex gap-2">
                <Button
                  variant={answer === true ? 'default' : 'outline'}
                  onClick={() => setAnswers((prev) => ({ ...prev, [prompt.id]: true }))}
                  disabled={showFeedback}
                >
                  Bueno
                </Button>
                <Button
                  variant={answer === false ? 'destructive' : 'outline'}
                  onClick={() => setAnswers((prev) => ({ ...prev, [prompt.id]: false }))}
                  disabled={showFeedback}
                >
                  Mejorable
                </Button>
              </div>

              {showFeedback && (
                <div
                  className={`rounded-md p-3 text-sm ${isCorrect ? 'bg-green-50 text-green-900 border border-green-200' : 'bg-yellow-50 text-yellow-900 border border-yellow-200'}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                    <span className="font-medium">
                      {prompt.isGood ? 'Este prompt es bueno.' : 'Este prompt necesita mejora.'}
                    </span>
                  </div>
                  <p>{prompt.reason}</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <div className="flex justify-end gap-2">
        {!showFeedback ? (
          <Button
            onClick={() => setShowFeedback(true)}
            disabled={!allAnswered}
            size="lg"
          >
            Revisar respuestas
          </Button>
        ) : (
          <Button onClick={() => onComplete(answers)} size="lg">
            Continuar
          </Button>
        )}
      </div>
    </div>
  );
}

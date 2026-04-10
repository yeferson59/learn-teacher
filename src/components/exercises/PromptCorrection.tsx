import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { CorrectionExercise } from '@/types';

interface PromptCorrectionProps {
  exercise: CorrectionExercise;
  onComplete: (correctedPrompt: string, identifiedIssues: string[]) => void;
}

export function PromptCorrection({
  exercise,
  onComplete,
}: PromptCorrectionProps) {
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [correctedPrompt, setCorrectedPrompt] = useState('');

  const canSubmit = useMemo(() => {
    return selectedIssues.length > 0 && correctedPrompt.trim().length >= 30;
  }, [selectedIssues, correctedPrompt]);

  const toggleIssue = (issue: string) => {
    setSelectedIssues((prev) =>
      prev.includes(issue) ? prev.filter((item) => item !== issue) : [...prev, issue],
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-2">{exercise.title}</h3>
        <p className="text-muted-foreground">{exercise.instruction}</p>
      </div>

      <Card className="p-4 bg-red-50 border-red-200">
        <h4 className="font-semibold mb-2 text-red-900">Prompt original</h4>
        <p className="text-sm font-mono text-red-900">{exercise.badPrompt}</p>
      </Card>

      <Card className="p-4 space-y-3">
        <h4 className="font-semibold">1) Marca los problemas detectados</h4>
        <div className="grid gap-2">
          {exercise.issues.map((issue) => {
            const active = selectedIssues.includes(issue);
            return (
              <button
                key={issue}
                type="button"
                onClick={() => toggleIssue(issue)}
                className={`text-left rounded-md border p-3 text-sm transition-colors ${
                  active
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {issue}
              </button>
            );
          })}
        </div>
      </Card>

      <Card className="p-4 space-y-3">
        <h4 className="font-semibold">2) Escribe una version corregida</h4>
        <Textarea
          rows={7}
          value={correctedPrompt}
          onChange={(e) => setCorrectedPrompt(e.target.value)}
          placeholder="Escribe tu prompt mejorado aqui..."
          className="resize-none"
        />
      </Card>

      {exercise.hints.length > 0 && (
        <Card className="p-4 bg-yellow-50 border-yellow-200">
          <h4 className="font-semibold mb-2 text-yellow-900">Pistas</h4>
          <ul className="space-y-1">
            {exercise.hints.map((hint, index) => (
              <li key={index} className="text-sm text-yellow-900">
                • {hint}
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="flex justify-end">
        <Button
          onClick={() => onComplete(correctedPrompt, selectedIssues)}
          disabled={!canSubmit}
          size="lg"
        >
          Evaluar correccion
        </Button>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import type { PromptBuilderExercise } from '@/types';
import { Lightbulb } from 'lucide-react';

interface PromptBuilderProps {
  exercise: PromptBuilderExercise;
  onComplete: (userPrompt: string) => void;
}

export function PromptBuilder({ exercise, onComplete }: PromptBuilderProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepInputs, setStepInputs] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);

  const currentStepData = exercise.steps[currentStep];
  if (!currentStepData) {
    return null;
  }

  const isLastStep = currentStep === exercise.steps.length - 1;

  const handleNext = () => {
    if (currentStep < exercise.steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setShowHint(false);
    } else {
      // Construir prompt final
      const finalPrompt = exercise.steps
        .map(step => stepInputs[step.id] || '')
        .filter(text => text.trim())
        .join(' ');
      onComplete(finalPrompt);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowHint(false);
    }
  };

  const currentInput = stepInputs[currentStepData.id] || '';

  return (
    <div className="space-y-6">
      {/* Título y escenario */}
      <div>
        <h3 className="text-xl font-bold mb-2">{exercise.title}</h3>
        <Card className="p-4 bg-primary/5">
          <p className="font-medium text-sm">{exercise.scenario}</p>
        </Card>
      </div>

      {/* Progress indicator */}
      <div className="flex items-center gap-2">
        {exercise.steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div
              className={`h-2 flex-1 rounded ${
                index < currentStep
                  ? 'bg-green-500'
                  : index === currentStep
                  ? 'bg-primary'
                  : 'bg-gray-200'
              }`}
            />
          </div>
        ))}
      </div>

      <div className="text-sm text-muted-foreground">
        Paso {currentStep + 1} de {exercise.steps.length}
      </div>

      {/* Current step */}
      <Card className="p-6 space-y-4">
        <div>
          <h4 className="font-semibold mb-2">{currentStepData.instruction}</h4>
          
          <Textarea
            value={currentInput}
            onChange={(e) => {
              setStepInputs({
                ...stepInputs,
                [currentStepData.id]: e.target.value,
              });
            }}
            placeholder={currentStepData.placeholder}
            rows={4}
            className="resize-none"
          />
        </div>

        {/* Hint button */}
        {currentStepData.hint && (
          <div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHint(!showHint)}
              className="text-sm"
            >
              <Lightbulb className="mr-2 h-4 w-4" />
              {showHint ? 'Ocultar pista' : 'Ver pista'}
            </Button>
            
            {showHint && (
              <div className="mt-2 rounded-lg bg-yellow-50 border border-yellow-200 p-3">
                <p className="text-sm text-yellow-900">{currentStepData.hint}</p>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Preview del prompt construido hasta ahora */}
      {currentStep > 0 && (
        <Card className="p-4 bg-gray-50">
          <h4 className="text-sm font-semibold mb-2">Tu prompt hasta ahora:</h4>
          <p className="text-sm font-mono">
            {exercise.steps
              .slice(0, currentStep + 1)
              .map(step => stepInputs[step.id])
              .filter(text => text?.trim())
              .join(' ')}
          </p>
        </Card>
      )}

      {/* Navigation buttons */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 0}
        >
          Anterior
        </Button>
        
        <Button
          onClick={handleNext}
          disabled={!currentInput.trim()}
        >
          {isLastStep ? 'Finalizar' : 'Siguiente'}
        </Button>
      </div>
    </div>
  );
}

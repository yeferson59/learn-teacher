import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { MultipleChoiceExercise } from '@/types';
import { CheckCircle, XCircle } from 'lucide-react';

interface MultipleChoiceProps {
  exercise: MultipleChoiceExercise;
  onComplete: (selectedId: string) => void;
}

export function MultipleChoice({ exercise, onComplete }: MultipleChoiceProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedOption) {
      setShowFeedback(true);
      setSubmitted(true);
    }
  };

  const handleContinue = () => {
    if (selectedOption) {
      onComplete(selectedOption);
    }
  };

  const selectedOptionData = exercise.options.find(opt => opt.id === selectedOption);

  return (
    <div className="space-y-6">
      {/* Título e instrucción */}
      <div>
        <h3 className="text-xl font-bold mb-2">{exercise.title}</h3>
        <p className="text-muted-foreground">{exercise.instruction}</p>
      </div>

      {/* Pregunta */}
      <Card className="p-6 bg-primary/5">
        <p className="font-medium">{exercise.question}</p>
      </Card>

      {/* Opciones */}
      <div className="space-y-3">
        {exercise.options.map((option) => {
          const isSelected = selectedOption === option.id;
          const showCorrect = showFeedback && option.isCorrect;
          const showIncorrect = showFeedback && isSelected && !option.isCorrect;

          return (
            <button
              key={option.id}
              onClick={() => !submitted && setSelectedOption(option.id)}
              disabled={submitted}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                isSelected && !showFeedback
                  ? 'border-primary bg-primary/5'
                  : showCorrect
                  ? 'border-green-500 bg-green-50'
                  : showIncorrect
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200 hover:border-gray-300'
              } ${submitted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                    isSelected && !showFeedback
                      ? 'border-primary bg-primary text-primary-foreground'
                      : showCorrect
                      ? 'border-green-500 bg-green-500'
                      : showIncorrect
                      ? 'border-red-500 bg-red-500'
                      : 'border-gray-300'
                  }`}
                >
                  {showCorrect && <CheckCircle className="h-4 w-4 text-white" />}
                  {showIncorrect && <XCircle className="h-4 w-4 text-white" />}
                  {!showFeedback && (
                    <span className="text-xs font-semibold">{option.id.toUpperCase()}</span>
                  )}
                </div>
                <span className="flex-1">{option.text}</span>
              </div>

              {/* Feedback */}
              {showFeedback && (isSelected || option.isCorrect) && (
                <div className={`mt-3 text-sm ${showCorrect ? 'text-green-700' : 'text-red-700'}`}>
                  {option.feedback}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Explicación general */}
      {showFeedback && (
        <Card className="p-4 bg-blue-50 border-blue-200">
          <p className="text-sm text-blue-900">
            <strong>Explicación:</strong> {exercise.explanation}
          </p>
        </Card>
      )}

      {/* Botones de acción */}
      <div className="flex justify-end gap-2">
        {!showFeedback ? (
          <Button
            onClick={handleSubmit}
            disabled={!selectedOption}
            size="lg"
          >
            Enviar Respuesta
          </Button>
        ) : (
          <Button onClick={handleContinue} size="lg">
            Continuar
          </Button>
        )}
      </div>
    </div>
  );
}

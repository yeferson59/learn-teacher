import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { StoryModeExercise } from '@/types';

interface StoryModeProps {
  exercise: StoryModeExercise;
  onComplete: (response: string) => void;
}

interface StoryTemplate {
  title: string;
  context: string;
  challenge: string;
  suggestion: string;
}

const storyTemplates: Record<string, StoryTemplate> = {
  story_classroom_conflict: {
    title: 'Caso: conflicto en clase',
    context:
      'En una clase de Comunicacion Social, dos grupos de estudiantes discuten por interpretaciones opuestas de una campana de comunicacion politica.',
    challenge:
      'Escribe un prompt para que la IA te ayude a mediar el conflicto y proponer una actividad academica de cierre con enfoque disciplinar.',
    suggestion:
      'Incluye audiencia, objetivo de aprendizaje, tono y formato de salida.',
  },
  story_media_ethics: {
    title: 'Caso: dilema de etica de la comunicacion',
    context:
      'Un contenido viral sobre un caso mediatico contiene datos no verificados y tu grupo debe decidir como analizarlo en clase sin amplificar desinformacion.',
    challenge:
      'Redacta un prompt que solicite una ruta pedagogica para abordar el caso con pensamiento critico.',
    suggestion:
      'Pide pasos secuenciales, criterios de evaluacion y productos esperados.',
  },
};

export function StoryMode({ exercise, onComplete }: StoryModeProps) {
  const [response, setResponse] = useState('');

  const template = useMemo<StoryTemplate>(() => {
    return (
      storyTemplates[exercise.storyId] ?? {
        title: exercise.title,
        context: exercise.instruction,
        challenge: 'Redacta tu mejor respuesta para resolver este caso.',
        suggestion:
          'Procura incluir contexto, audiencia, formato y criterios claros.',
      }
    );
  }, [exercise.storyId, exercise.title, exercise.instruction]);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-2">{template.title}</h3>
        <p className="text-muted-foreground">{exercise.instruction}</p>
      </div>

      <Card className="p-4 bg-primary/5 space-y-3">
        <p className="text-sm"><strong>Contexto:</strong> {template.context}</p>
        <p className="text-sm"><strong>Reto:</strong> {template.challenge}</p>
      </Card>

      <Card className="p-4 border-dashed">
        <p className="text-sm text-muted-foreground">
          <strong>Sugerencia:</strong> {template.suggestion}
        </p>
      </Card>

      <div className="space-y-2">
        <label className="text-sm font-medium">Tu respuesta</label>
        <Textarea
          rows={7}
          value={response}
          onChange={(e) => setResponse(e.target.value)}
          placeholder="Escribe tu propuesta para resolver el caso..."
          className="resize-none"
        />
      </div>

      <div className="flex justify-end">
        <Button
          onClick={() => onComplete(response)}
          disabled={response.trim().length < 20}
          size="lg"
        >
          Finalizar historia
        </Button>
      </div>
    </div>
  );
}

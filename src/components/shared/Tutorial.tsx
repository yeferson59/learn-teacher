import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface TutorialStep {
  title: string;
  description: string;
  icon: string;
  tips?: string[];
}

const tutorialSteps: TutorialStep[] = [
  {
    title: '¡Bienvenida a Prompt Teacher! 🎓',
    description:
      'Esta plataforma te enseñará prompt engineering de forma práctica y progresiva. No necesitas conocimientos técnicos previos.',
    icon: '👋',
    tips: [
      'Aprenderás a tu propio ritmo',
      'Todos los ejemplos son del mundo educativo',
      'Podrás aplicar lo aprendido en tu práctica docente',
    ],
  },
  {
    title: 'Estructura de Niveles 📚',
    description:
      'La plataforma tiene 15 niveles organizados en 5 módulos. Cada nivel construye sobre el anterior, desde conceptos básicos hasta aplicaciones avanzadas.',
    icon: '🗺️',
    tips: [
      'Nivel 1 siempre está desbloqueado',
      'Completa un nivel para desbloquear el siguiente',
      'Necesitas al menos 1 estrella para avanzar',
    ],
  },
  {
    title: 'Cómo Funciona un Nivel 📖',
    description:
      'Cada nivel tiene 3 fases: Teoría (aprende conceptos), Ejercicios (practica lo aprendido) y Completitud (celebra tu logro).',
    icon: '✨',
    tips: [
      'Lee la teoría con atención',
      'Experimenta con los ejercicios',
      'No temas equivocarte, es parte del aprendizaje',
    ],
  },
  {
    title: 'Sistema de Estrellas ⭐',
    description:
      'Tu desempeño se mide con estrellas: 1 estrella (60%+), 2 estrellas (75%+), 3 estrellas (90%+). Más estrellas = mejor dominio del concepto.',
    icon: '🌟',
    tips: [
      'Puedes repetir niveles para mejorar tu puntuación',
      'No necesitas 3 estrellas para avanzar',
      'Las estrellas reflejan tu nivel de dominio',
    ],
  },
  {
    title: 'Badges y Logros 🏆',
    description:
      'A medida que avanzas, desbloquearás badges especiales por tus logros: Aprendiz, Explorador, Maestro, y más.',
    icon: '🎖️',
    tips: [
      'Revisa tu Dashboard para ver tu progreso',
      'Algunos badges requieren constancia',
      'Cada badge celebra tu dedicación',
    ],
  },
  {
    title: 'Ejercicios con IA Real 🤖',
    description:
      'Algunos ejercicios usan IA real para evaluar tus prompts. Recibirás feedback específico sobre fortalezas y áreas de mejora.',
    icon: '💡',
    tips: [
      'La IA analiza la calidad de tus prompts',
      'Recibes sugerencias personalizadas',
      'Funciona incluso sin API key (evaluación básica)',
    ],
  },
  {
    title: '¡Todo Listo! 🚀',
    description:
      'Ya estás lista para comenzar tu viaje en prompt engineering. Recuerda: aprende a tu ritmo, experimenta sin miedo, y aplica lo aprendido en tu aula.',
    icon: '🎉',
    tips: [
      'Tu progreso se guarda automáticamente',
      'Puedes volver cuando quieras',
      'Disfruta aprendiendo y mejorando como docente',
    ],
  },
];

interface TutorialProps {
  onComplete: () => void;
  onSkip?: () => void;
}

export function Tutorial({ onComplete, onSkip }: TutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === tutorialSteps.length - 1;
  const step = tutorialSteps[currentStep];

  if (!step) {
    return null;
  }

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirstStep) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSkip = () => {
    if (onSkip) {
      onSkip();
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-2xl"
        >
          <Card className="relative p-8">
            {/* Botón cerrar */}
            <button
              onClick={handleSkip}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Progreso */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">
                  Paso {currentStep + 1} de {tutorialSteps.length}
                </span>
                <Button variant="ghost" size="sm" onClick={handleSkip}>
                  Saltar tutorial
                </Button>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${((currentStep + 1) / tutorialSteps.length) * 100}%`,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Icono */}
            <motion.div
              className="text-7xl text-center mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
            >
              {step.icon}
            </motion.div>

            {/* Contenido */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-3">{step.title}</h2>
              <p className="text-muted-foreground text-lg mb-6">
                {step.description}
              </p>

              {/* Tips */}
              {step.tips && step.tips.length > 0 && (
                <motion.div
                  className="bg-primary/5 rounded-lg p-4 text-left"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-sm font-semibold mb-2 text-primary">
                    💡 Consejos:
                  </p>
                  <ul className="space-y-2">
                    {step.tips.map((tip, index) => (
                      <motion.li
                        key={index}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>

            {/* Navegación */}
            <div className="flex items-center justify-between gap-4">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={isFirstStep}
                className="flex-1"
              >
                <ChevronLeft className="mr-2 h-4 w-4" />
                Anterior
              </Button>

              <Button onClick={handleNext} className="flex-1">
                {isLastStep ? (
                  <>
                    Comenzar <Check className="ml-2 h-4 w-4" />
                  </>
                ) : (
                  <>
                    Siguiente <ChevronRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>

            {/* Indicadores de paso */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {tutorialSteps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentStep
                      ? 'w-8 bg-primary'
                      : 'w-2 bg-muted hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

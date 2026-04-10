import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Level } from '@/types';

interface LevelDetailProps {
  level: Level;
  onStartExercises: () => void;
}

export function LevelDetail({ level, onStartExercises }: LevelDetailProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('theory');

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/levels')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-primary">Nivel {level.id}</span>
            <span
              className={`px-2 py-1 text-xs rounded-full ${
                level.difficulty === 'beginner'
                  ? 'bg-green-100 text-green-700'
                  : level.difficulty === 'intermediate'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {level.difficulty === 'beginner' && 'Principiante'}
              {level.difficulty === 'intermediate' && 'Intermedio'}
              {level.difficulty === 'advanced' && 'Avanzado'}
            </span>
          </div>
          <h1 className="text-3xl font-bold mt-1">{level.title}</h1>
          <p className="text-muted-foreground mt-1">{level.description}</p>
        </div>
      </div>

      {/* Objetivos */}
      <div className="rounded-lg border bg-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Target className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">Objetivos de Aprendizaje</h2>
        </div>
        <ul className="space-y-2">
          {level.objectives.map((objective, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Contenido con tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="theory">Teoría</TabsTrigger>
          <TabsTrigger value="examples">Ejemplos</TabsTrigger>
          <TabsTrigger value="tips">Consejos</TabsTrigger>
        </TabsList>

        <TabsContent value="theory" className="space-y-4">
          {/* Introducción */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="text-lg font-semibold mb-3">Introducción</h3>
            <p className="text-muted-foreground leading-relaxed">
              {level.theory.introduction}
            </p>
          </div>

          {/* Conceptos principales */}
          <div className="rounded-lg border bg-card p-6">
            <h3 className="text-lg font-semibold mb-4">Conceptos Clave</h3>
            <div className="space-y-4">
              {level.theory.mainConcepts.map((concept, index) => (
                <div key={index} className="flex gap-3">
                  <div className="text-2xl">{concept.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{concept.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {concept.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contexto educativo */}
          <div className="rounded-lg border bg-primary/5 p-6">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Para Docentes</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {level.theory.educationalContext}
            </p>
          </div>
        </TabsContent>

        <TabsContent value="examples" className="space-y-4">
          {/* Buenos ejemplos */}
          <div className="rounded-lg border border-green-200 bg-green-50 p-6">
            <h3 className="text-lg font-semibold text-green-900 mb-4">✅ Buenos Ejemplos</h3>
            <div className="space-y-4">
              {level.theory.goodExamples.map((example, index) => (
                <div key={index} className="space-y-2">
                  <div className="rounded bg-white p-4 border border-green-200">
                    <p className="font-mono text-sm">{example.prompt}</p>
                  </div>
                  <p className="text-sm text-green-800">
                    <strong>Por qué funciona:</strong> {example.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Malos ejemplos */}
          <div className="rounded-lg border border-red-200 bg-red-50 p-6">
            <h3 className="text-lg font-semibold text-red-900 mb-4">❌ Malos Ejemplos</h3>
            <div className="space-y-4">
              {level.theory.badExamples.map((example, index) => (
                <div key={index} className="space-y-2">
                  <div className="rounded bg-white p-4 border border-red-200">
                    <p className="font-mono text-sm">{example.prompt}</p>
                  </div>
                  <p className="text-sm text-red-800">
                    <strong>Por qué no funciona:</strong> {example.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tips" className="space-y-4">
          <div className="rounded-lg border bg-card p-6">
            <h3 className="text-lg font-semibold mb-4">Consejos Prácticos</h3>
            <ul className="space-y-3">
              {level.theory.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold">
                    {index + 1}
                  </span>
                  <span className="flex-1 pt-0.5">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>
      </Tabs>

      {/* Botón para empezar ejercicios */}
      <div className="flex justify-center pt-6">
        <Button size="lg" onClick={onStartExercises} className="px-8">
          Comenzar Ejercicios
        </Button>
      </div>
    </div>
  );
}

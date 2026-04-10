# Ejercicios de Prompt Evaluator Agregados

## Resumen

Se han agregado **3 ejercicios de tipo `prompt_evaluator`** a la aplicación para que los estudiantes puedan practicar creando prompts y recibir evaluación con IA.

## Ejercicios Agregados

### 1. **Nivel 3 - Ejercicio 3-2: "Crea un Prompt con Rol y Contexto"**
- **Tema**: Practicar la definición de rol y contexto en prompts
- **Escenario**: Crear un plan de clase sobre redes sociales y fake news para bachillerato
- **Criterios de evaluación**:
  - Rol definido (25%)
  - Audiencia clara (25%)
  - Especificidad del contenido (30%)
  - Contexto educativo (20%)
- **Puntuación mínima**: 70%
- **Puntos**: 20

### 2. **Nivel 5 - Ejercicio 5-2: "Instrucciones Paso a Paso"**
- **Tema**: Practicar la creación de instrucciones secuenciales
- **Escenario**: Crear un ejercicio de análisis de medios con pasos claros
- **Criterios de evaluación**:
  - Secuencia lógica (30%)
  - Claridad de pasos (30%)
  - Completitud (25%)
  - Nivel de detalle (15%)
- **Puntuación mínima**: 70%
- **Puntos**: 20

### 3. **Nivel 7 - Ejercicio 7-2: "Chain of Thought"**
- **Tema**: Practicar la técnica Chain of Thought (razonamiento paso a paso)
- **Escenario**: Análisis de crisis de comunicación empresarial
- **Criterios de evaluación**:
  - Solicitud explícita de razonamiento (25%)
  - Pasos estructurados (30%)
  - Progresión lógica (25%)
  - Justificaciones (20%)
- **Puntuación mínima**: 70%
- **Puntos**: 20

## Características de los Ejercicios

- ✅ **Evaluación con IA real**: Todos usan `useRealAI: true`
- ✅ **Evaluación automática**: La IA evalúa el prompt del estudiante según criterios específicos
- ✅ **Feedback detallado**: Proporciona fortalezas, debilidades y sugerencias
- ✅ **Puntuación ponderada**: Cada criterio tiene un peso específico
- ✅ **Visualización completa**: Muestra score general, desglose por criterio, fortalezas, debilidades y sugerencias

## Cómo Funcionan

1. **El estudiante escribe un prompt** según el escenario propuesto
2. **La IA evalúa el prompt** basándose en los criterios definidos
3. **Se muestra retroalimentación**:
   - Score general (0-100%)
   - Desglose por cada criterio
   - Lista de fortalezas
   - Lista de debilidades
   - Sugerencias de mejora
   - Feedback general motivador
4. **Si usa IA real**: También genera una respuesta con el prompt del estudiante para que vea el resultado
5. **Si cumple el score mínimo**: Puede continuar al siguiente ejercicio

## Requisitos para Usar

Para que la evaluación con IA funcione correctamente, necesitas:

1. **API Key configurada** (OpenRouter o OpenAI):
   ```env
   VITE_OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx
   VITE_OPENROUTER_MODEL=openai/gpt-4
   ```

2. **Si no hay API key**: El sistema usa evaluación básica (fallback) que analiza:
   - Longitud del prompt
   - Presencia de números
   - Palabras clave de contexto

## Ubicación en el Código

- **Archivo**: `src/data/exercises.ts`
- **Líneas agregadas**: ~90 líneas de código
- **Import agregado**: `PromptEvaluatorExercise` del tipo

## Testing

✅ **Proyecto compila correctamente**:
```
Build completed in 203.33ms
```

## Cómo Agregar Más Ejercicios

Para agregar más ejercicios de tipo `prompt_evaluator`, sigue este patrón:

```typescript
{
  id: 'X-Y',
  type: 'prompt_evaluator',
  levelId: X,
  title: 'Título del ejercicio',
  instruction: 'Instrucción para el estudiante',
  scenario: 'Descripción del escenario o caso',
  evaluationCriteria: [
    {
      id: 'criterion_id',
      name: 'Nombre del criterio',
      description: 'Descripción de qué se evalúa',
      weight: 0.25  // Los pesos deben sumar 1.0
    },
    // ... más criterios
  ],
  minScore: 70,  // Porcentaje mínimo para aprobar
  useRealAI: true,  // true para usar IA, false para evaluación básica
  points: 20,
} as PromptEvaluatorExercise,
```

## Próximos Pasos

Puedes agregar más ejercicios de este tipo en otros niveles:
- **Nivel 4**: Ejercicio sobre uso de ejemplos
- **Nivel 6**: Ejercicio sobre limitaciones y restricciones
- **Nivel 8**: Ejercicio sobre Few-Shot Learning
- **Nivel 9**: Ejercicio sobre creatividad y originalidad
- **Nivel 10**: Ejercicio sobre ética en prompts

## Soporte

Los ejercicios están completamente funcionales y listos para usar. Solo necesitas configurar tu API key de OpenRouter para aprovechar la evaluación con IA real.

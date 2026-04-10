import type {
  Exercise,
  MultipleChoiceExercise,
  PromptBuilderExercise,
  PromptEvaluatorExercise,
  StoryModeExercise,
  IdentificationExercise,
  CorrectionExercise,
} from '@/types';

// NIVEL 1: ¿Qué es un Prompt?
const level1Exercises: Exercise[] = [
  {
    id: '1-1',
    type: 'multiple_choice',
    levelId: 1,
    title: 'Identificar el Prompt Más Efectivo',
    instruction: 'Analiza las siguientes opciones y selecciona el prompt que generará los mejores resultados para una clase universitaria:',
    question: '¿Cuál prompt es más específico y completo para crear material educativo?',
    options: [
      { 
        id: 'a', 
        text: 'Crea contenido educativo sobre comunicación para estudiantes de primer semestre de Comunicación Social.', 
        isCorrect: false, 
        feedback: 'Demasiado vago. No especifica nivel, formato, extensión ni enfoque específico.' 
      },
      { 
        id: 'b', 
        text: 'Escribe sobre teorías de la comunicación para estudiantes universitarios.', 
        isCorrect: false, 
        feedback: 'Mejor, pero falta formato, extensión y qué teorías específicamente.' 
      },
      { 
        id: 'c', 
        text: 'Genera un resumen de 300 palabras sobre las teorías de comunicación de Lasswell y Shannon-Weaver, dirigido a estudiantes universitarios de primer semestre de Comunicación Social, con ejemplos actuales de medios digitales.', 
        isCorrect: true, 
        feedback: '¡Excelente! Especifica extensión (300 palabras), teorías concretas (Lasswell, Shannon-Weaver), audiencia (universitarios 1er semestre), y contexto (ejemplos medios digitales).' 
      },
      { 
        id: 'd', 
        text: 'Explica teorías de comunicación importantes para universitarios de Comunicación Social con ejemplos.', 
        isCorrect: false, 
        feedback: 'Incompleto. No especifica cuáles teorías, qué extensión, ni qué tipo de ejemplos.' 
      },
    ],
    points: 10,
    explanation: 'Un prompt efectivo debe especificar: audiencia, extensión/formato, tema preciso y contexto de aplicación.',
  } as MultipleChoiceExercise,
  {
    id: '1-2',
    type: 'story_mode',
    levelId: 1,
    title: 'Caso Narrativo: La Clase que se Desvió',
    instruction:
      'Lee el escenario y redacta un prompt para reconducir una clase universitaria que perdió enfoque.',
    storyId: 'story_classroom_conflict',
    points: 10,
  } as StoryModeExercise,
  {
    id: '1-3',
    type: 'identification',
    levelId: 1,
    title: 'Identifica Prompts Buenos y Mejorables',
    instruction:
      'Para cada prompt, decide si es bueno o mejorable según claridad, contexto y especificidad.',
    prompts: [
      {
        id: '1-3-a',
        prompt:
          'Explica teorias de comunicacion para estudiantes de primer semestre de Comunicacion Social.',
        isGood: false,
        reason:
          'Es muy general: no especifica nivel, formato, extension ni enfoque concreto.',
      },
      {
        id: '1-3-b',
        prompt:
          'Crea una guia de 200 palabras sobre comunicacion asertiva para estudiantes de primer semestre de Comunicacion Social, incluye 2 ejemplos en contexto universitario.',
        isGood: true,
        reason:
          'Define longitud, audiencia, tema y salida esperada. Es claro y util para obtener una respuesta aplicable.',
      },
      {
        id: '1-3-c',
        prompt:
          'Haz una actividad interesante sobre comunicacion social.',
        isGood: false,
        reason:
          'No define objetivo pedagogico, duracion, nivel del grupo ni formato de actividad.',
      },
      {
        id: '1-3-d',
        prompt:
          'Actua como docente universitario y diseña una actividad de 45 minutos sobre verificacion de fuentes para tercer semestre; incluye objetivo, pasos y criterio de evaluacion.',
        isGood: true,
        reason:
          'Incluye rol, tiempo, audiencia y estructura solicitada. Facilita una respuesta enfocada y usable.',
      },
    ],
    points: 10,
  } as IdentificationExercise,
];

// NIVEL 2: Claridad y Especificidad
const level2Exercises: Exercise[] = [
  {
    id: '2-1',
    type: 'multiple_choice',
    levelId: 2,
    title: 'Evaluar Especificidad en Prompts',
    instruction: 'Compara estos prompts para una actividad de análisis mediático:',
    question: '¿Cuál prompt proporciona la especificidad adecuada para obtener un resultado útil?',
    options: [
      { 
        id: 'a', 
        text: 'Analiza un artículo de periódico y encuentra problemas.', 
        isCorrect: false, 
        feedback: 'Muy general. ¿Qué tipo de problemas? ¿Qué aspectos analizar?' 
      },
      { 
        id: 'b', 
        text: 'Analiza el sesgo ideológico en 3 artículos de prensa colombiana sobre el proceso de paz, identificando: uso de fuentes, selección léxica y estructura narrativa. Presenta hallazgos en tabla comparativa.', 
        isCorrect: true, 
        feedback: '¡Correcto! Define claramente: tema (sesgo), cantidad (3 artículos), contexto (prensa colombiana, proceso de paz), criterios (fuentes, léxico, narrativa) y formato (tabla).' 
      },
      { 
        id: 'c', 
        text: 'Haz un análisis detallado de artículos periodísticos sobre política colombiana.', 
        isCorrect: false, 
        feedback: 'Falta cantidad de artículos, aspectos específicos a analizar y formato de entrega.' 
      },
      { 
        id: 'd', 
        text: 'Compara artículos periodísticos identificando sesgos y diferencias importantes.', 
        isCorrect: false, 
        feedback: 'No especifica cuántos artículos, qué tema, qué tipo de sesgos o formato de análisis.' 
      },
    ],
    points: 10,
    explanation: 'La especificidad incluye: cantidad, tema preciso, criterios de análisis y formato de presentación.',
  } as MultipleChoiceExercise,
];

// NIVEL 3: Contexto y Rol
const level3Exercises: Exercise[] = [
  {
    id: '3-1',
    type: 'multiple_choice',
    levelId: 3,
    title: 'Asignar Contexto y Rol Apropiados',
    instruction: 'Evalúa cómo se asigna el rol y contexto en estos prompts:',
    question: '¿Qué prompt establece mejor el rol y contexto para una evaluación académica?',
    options: [
      { 
        id: 'a', 
        text: 'Actúa como experto en comunicación y crea una rúbrica de evaluación.', 
        isCorrect: false, 
        feedback: 'El rol es vago. ¿Qué tipo de experto? ¿Para evaluar qué? ¿Con qué criterios?' 
      },
      { 
        id: 'b', 
        text: 'Eres un docente universitario creando una rúbrica para evaluar presentaciones orales de estudiantes.', 
        isCorrect: false, 
        feedback: 'Mejor, pero falta especificar el nivel, la disciplina y los criterios esperados.' 
      },
      { 
        id: 'c', 
        text: 'Actúa como docente universitario de Comunicación Social con 10 años de experiencia. Diseña una rúbrica analítica para evaluar exposiciones orales de estudiantes de 3er semestre sobre análisis de campañas publicitarias. Incluye 5 criterios: dominio conceptual, claridad expositiva, uso de recursos visuales, manejo del tiempo y capacidad argumentativa. Escala de 1-5 puntos por criterio.', 
        isCorrect: true, 
        feedback: '¡Perfecto! Define: rol específico (docente con experiencia), contexto (3er semestre, Comunicación Social), tema (campañas publicitarias), tipo de rúbrica (analítica), criterios concretos (5 específicos) y escala de evaluación.' 
      },
      { 
        id: 'd', 
        text: 'Como docente de comunicación experimentado, crea una rúbrica detallada con varios criterios para evaluar exposiciones de estudiantes universitarios.', 
        isCorrect: false, 
        feedback: 'Incompleto. No especifica tema, cuántos criterios, tipo de rúbrica ni escala de evaluación.' 
      },
    ],
    points: 10,
    explanation: 'El contexto efectivo incluye: rol específico, experiencia, nivel educativo, tema concreto y criterios detallados.',
  } as MultipleChoiceExercise,
  {
    id: '3-2',
    type: 'prompt_evaluator',
    levelId: 3,
    title: 'Practica: Crea un Prompt con Rol y Contexto',
    instruction: 'Ahora es tu turno. Crea un prompt efectivo siguiendo los principios aprendidos.',
    scenario: 'Necesitas que la IA genere un plan de clase sobre redes sociales y fake news para estudiantes universitarios de segundo semestre de Comunicación Social. El plan debe incluir objetivos, actividades y evaluación.',
    evaluationCriteria: [
      {
        id: 'role',
        name: 'Rol definido',
        description: '¿Se especifica claramente el rol del asistente (ej: docente, experto)?',
        weight: 0.25
      },
      {
        id: 'audience',
        name: 'Audiencia clara',
        description: '¿Se menciona el nivel y características de los estudiantes?',
        weight: 0.25
      },
      {
        id: 'specificity',
        name: 'Especificidad del contenido',
        description: '¿Se detalla qué debe incluir el plan de clase?',
        weight: 0.3
      },
      {
        id: 'context',
        name: 'Contexto educativo',
        description: '¿Se proporciona contexto sobre el tema y su importancia?',
        weight: 0.2
      }
    ],
    minScore: 70,
    useRealAI: true,
    points: 20,
  } as PromptEvaluatorExercise,
  {
    id: '3-3',
    type: 'correction',
    levelId: 3,
    title: 'Corrige un Prompt con Contexto y Rol',
    instruction:
      'Detecta los problemas del prompt original y escribe una version mejorada con rol y contexto educativo.',
    badPrompt:
      'Haz una rubrica para exposiciones.',
    issues: [
      'No define rol del asistente',
      'No especifica nivel educativo',
      'No incluye tema o contexto de la exposicion',
      'No define criterios ni escala de evaluacion',
      'No especifica formato de salida',
    ],
    hints: [
      'Empieza con un rol claro: Actua como...',
      'Indica para que semestre o tipo de estudiantes es la rubrica.',
      'Pide criterios concretos y una escala definida.',
    ],
    goodPromptExample:
      'Actua como docente universitario de Comunicacion Social. Diseña una rubrica analitica para evaluar exposiciones de estudiantes de tercer semestre sobre analisis de campañas publicitarias. Incluye 5 criterios (dominio conceptual, argumentacion, claridad expositiva, uso de evidencia y manejo del tiempo) con escala de 1 a 5 y descriptores por nivel. Presenta el resultado en tabla.',
    points: 15,
  } as CorrectionExercise,
];

// NIVEL 4: Ejemplos y Formatos
const level4Exercises: Exercise[] = [
  {
    id: '4-1',
    type: 'multiple_choice',
    levelId: 4,
    title: 'Uso Efectivo de Ejemplos en Prompts',
    instruction: 'Determina qué prompt usa ejemplos de manera más efectiva:',
    question: '¿Cuál prompt aprovecha mejor los ejemplos para guiar el resultado?',
    options: [
      { 
        id: 'a', 
        text: 'Crea 5 preguntas sobre propaganda política con ejemplos.', 
        isCorrect: false, 
        feedback: 'No muestra ejemplos de qué tipo de preguntas ni qué estructura seguir.' 
      },
      { 
        id: 'b', 
        text: 'Genera preguntas de análisis sobre propaganda política similares a las que usaría un docente universitario.', 
        isCorrect: false, 
        feedback: 'Menciona "similares" pero no proporciona ningún ejemplo concreto para guiar el estilo.' 
      },
      { 
        id: 'c', 
        text: 'Crea 5 preguntas de análisis crítico sobre propaganda política para universitarios. Ejemplo de estructura deseada:\n"Analiza el uso de falacias ad populum en [campaña X]. ¿Qué recursos retóricos refuerzan este argumento y por qué son efectivos con la audiencia objetivo?"\n\nGenera preguntas que sigan este nivel de profundidad, incluyendo: identificación de técnicas, análisis de efectividad y evaluación de impacto.', 
        isCorrect: true, 
        feedback: '¡Excelente! Proporciona un ejemplo concreto de pregunta, explica la estructura esperada (identificación + análisis + evaluación) y especifica el nivel de profundidad requerido.' 
      },
      { 
        id: 'd', 
        text: 'Genera preguntas tipo: "¿Qué técnicas usa la propaganda?" pero más académicas y para universitarios de comunicación.', 
        isCorrect: false, 
        feedback: 'El ejemplo es demasiado básico y no muestra claramente el nivel de complejidad esperado.' 
      },
    ],
    points: 10,
    explanation: 'Los ejemplos efectivos muestran la estructura, profundidad y estilo exactos que deseas replicar.',
  } as MultipleChoiceExercise,
];

// NIVEL 5: Instrucciones Paso a Paso
const level5Exercises: Exercise[] = [
  {
    id: '5-1',
    type: 'multiple_choice',
    levelId: 5,
    title: 'Estructurar Instrucciones Secuenciales',
    instruction: 'Evalúa la claridad de las instrucciones paso a paso:',
    question: '¿Qué prompt estructura mejor una secuencia de pasos para crear un caso de estudio?',
    options: [
      { 
        id: 'a', 
        text: 'Crea un caso de estudio sobre desinformación en redes sociales. Incluye análisis, contexto y conclusiones.', 
        isCorrect: false, 
        feedback: 'No hay secuencia clara. Los elementos están mezclados sin orden lógico.' 
      },
      { 
        id: 'b', 
        text: 'Diseña un caso de estudio:\n1. Selecciona un caso de desinformación\n2. Analízalo\n3. Escribe conclusiones', 
        isCorrect: false, 
        feedback: 'Los pasos son demasiado vagos. ¿Qué analizar? ¿Qué incluir en cada paso?' 
      },
      { 
        id: 'c', 
        text: 'Desarrolla un caso de estudio sobre desinformación en redes sociales para análisis en clase:\n1. CONTEXTO: Describe un caso real de desinformación viral en Colombia (2020-2024), incluyendo fecha, plataforma y alcance\n2. ANÁLISIS: Identifica técnicas de manipulación usadas, actores involucrados y estrategias de difusión\n3. IMPACTO: Evalúa consecuencias sociales y respuesta institucional\n4. PREGUNTAS: Formula 5 preguntas de análisis crítico para estudiantes\n5. RECURSOS: Sugiere 3 fuentes académicas para profundizar', 
        isCorrect: true, 
        feedback: '¡Perfecto! Cada paso está claramente definido con un objetivo específico, contenido esperado y estructura lógica que construye sobre el paso anterior.' 
      },
      { 
        id: 'd', 
        text: 'Paso 1: Busca información sobre desinformación. Paso 2: Organiza los datos. Paso 3: Redacta el caso. Paso 4: Agrega preguntas.', 
        isCorrect: false, 
        feedback: 'Pasos demasiado genéricos sin especificar qué información, cómo organizar o qué tipo de preguntas.' 
      },
    ],
    points: 10,
    explanation: 'Instrucciones efectivas tienen pasos específicos, secuenciales y con objetivos claros en cada etapa.',
  } as MultipleChoiceExercise,
  {
    id: '5-2',
    type: 'prompt_evaluator',
    levelId: 5,
    title: 'Practica: Instrucciones Paso a Paso',
    instruction: 'Crea un prompt con instrucciones claras y secuenciales.',
    scenario: 'Necesitas que la IA cree un ejercicio de análisis de medios para tus estudiantes universitarios. El ejercicio debe guiarlos a analizar un artículo de prensa paso a paso.',
    evaluationCriteria: [
      {
        id: 'sequential',
        name: 'Secuencia lógica',
        description: '¿Los pasos siguen un orden lógico y progresivo?',
        weight: 0.3
      },
      {
        id: 'clarity',
        name: 'Claridad de pasos',
        description: '¿Cada paso tiene instrucciones claras y específicas?',
        weight: 0.3
      },
      {
        id: 'completeness',
        name: 'Completitud',
        description: '¿Incluye todos los elementos necesarios para el análisis?',
        weight: 0.25
      },
      {
        id: 'detail',
        name: 'Nivel de detalle',
        description: '¿Cada paso especifica qué hacer y cómo hacerlo?',
        weight: 0.15
      }
    ],
    minScore: 70,
    useRealAI: true,
    points: 20,
  } as PromptEvaluatorExercise,
];

// NIVEL 6: Limitaciones y Restricciones
const level6Exercises: Exercise[] = [
  {
    id: '6-1',
    type: 'multiple_choice',
    levelId: 6,
    title: 'Aplicar Restricciones Efectivas',
    instruction: 'Identifica qué prompt establece restricciones claras y útiles:',
    question: '¿Cuál prompt balancea mejor las restricciones sin ser demasiado limitante?',
    options: [
      { 
        id: 'a', 
        text: 'Explica la teoría del framing sin usar palabras complicadas.', 
        isCorrect: false, 
        feedback: '"Palabras complicadas" es subjetivo. No define nivel de lenguaje ni extensión.' 
      },
      { 
        id: 'b', 
        text: 'Explica framing: máximo 200 palabras, nivel universitario, con 1 ejemplo, sin citas textuales, tono académico informal, para estudiantes de 2do semestre.', 
        isCorrect: true, 
        feedback: '¡Correcto! Define claramente: extensión (200 palabras), nivel (universitario 2do semestre), requisitos (1 ejemplo, sin citas), y tono (académico informal). Las restricciones son específicas pero no excesivas.' 
      },
      { 
        id: 'c', 
        text: 'Explica framing brevemente usando lenguaje sencillo con algún ejemplo contemporáneo.', 
        isCorrect: false, 
        feedback: '"Brevemente" y "sencillo" son ambiguos. No hay límite de palabras ni nivel específico.' 
      },
      { 
        id: 'd', 
        text: 'Explica framing en exactamente 200 palabras, usa solo términos de McCombs (1972), incluye 2 ejemplos de Colombia, excluye metáforas, evita primera persona, menciona Goffman, nivel avanzado pero accesible, tono serio.', 
        isCorrect: false, 
        feedback: 'Demasiadas restricciones específicas que se contradicen (avanzado pero accesible) y pueden limitar la calidad del resultado.' 
      },
    ],
    points: 10,
    explanation: 'Las restricciones deben ser claras y medibles, pero no tan específicas que limiten innecesariamente la respuesta.',
  } as MultipleChoiceExercise,
];

// NIVEL 7: Chain of Thought
const level7Exercises: Exercise[] = [
  {
    id: '7-1',
    type: 'multiple_choice',
    levelId: 7,
    title: 'Solicitar Razonamiento Explícito',
    instruction: 'Determina qué prompt mejor solicita razonamiento paso a paso:',
    question: '¿Cuál prompt implementa efectivamente la técnica Chain of Thought?',
    options: [
      { 
        id: 'a', 
        text: 'Analiza por qué esta campaña publicitaria fue efectiva.', 
        isCorrect: false, 
        feedback: 'Pide el resultado final pero no solicita mostrar el proceso de razonamiento.' 
      },
      { 
        id: 'b', 
        text: 'Explica detalladamente por qué esta campaña fue efectiva, mostrando tu análisis.', 
        isCorrect: false, 
        feedback: 'Menciona "mostrar análisis" pero no estructura cómo debe ser ese razonamiento.' 
      },
      { 
        id: 'c', 
        text: 'Analiza esta campaña publicitaria. Piensa paso a paso:\n1. Primero identifica el público objetivo y justifica tu conclusión\n2. Luego analiza los recursos persuasivos usados y explica por qué cada uno es apropiado para ese público\n3. Después evalúa el mensaje central y cómo se conecta con las necesidades del público\n4. Finalmente, concluye sobre la efectividad general basándote en tu análisis previo', 
        isCorrect: true, 
        feedback: '¡Excelente! Solicita explícitamente "piensa paso a paso" y estructura el razonamiento en etapas lógicas donde cada paso construye sobre el anterior.' 
      },
      { 
        id: 'd', 
        text: 'Antes de concluir si la campaña fue efectiva, analiza diferentes aspectos y luego da tu respuesta.', 
        isCorrect: false, 
        feedback: 'Sugiere análisis previo pero no especifica qué aspectos ni cómo estructurar el razonamiento.' 
      },
    ],
    points: 10,
    explanation: 'Chain of Thought requiere solicitar explícitamente el razonamiento paso a paso con etapas definidas.',
  } as MultipleChoiceExercise,
  {
    id: '7-2',
    type: 'prompt_evaluator',
    levelId: 7,
    title: 'Practica: Chain of Thought',
    instruction: 'Crea un prompt que solicite razonamiento explícito paso a paso.',
    scenario: 'Necesitas que la IA ayude a tus estudiantes a analizar un caso de crisis de comunicación empresarial. El análisis debe mostrar el proceso de razonamiento, no solo conclusiones.',
    evaluationCriteria: [
      {
        id: 'explicit_thinking',
        name: 'Solicitud explícita de razonamiento',
        description: '¿Se pide explícitamente "pensar paso a paso" o similar?',
        weight: 0.25
      },
      {
        id: 'structured_steps',
        name: 'Pasos estructurados',
        description: '¿Se definen etapas claras de razonamiento?',
        weight: 0.3
      },
      {
        id: 'logical_progression',
        name: 'Progresión lógica',
        description: '¿Cada paso construye sobre el anterior?',
        weight: 0.25
      },
      {
        id: 'justification',
        name: 'Justificaciones',
        description: '¿Se solicita justificar conclusiones en cada paso?',
        weight: 0.2
      }
    ],
    minScore: 70,
    useRealAI: true,
    points: 20,
  } as PromptEvaluatorExercise,
];

// NIVEL 8: Few-Shot Learning
const level8Exercises: Exercise[] = [
  {
    id: '8-1',
    type: 'multiple_choice',
    levelId: 8,
    title: 'Aplicar Few-Shot Learning',
    instruction: 'Identifica el uso correcto de few-shot learning:',
    question: '¿Qué prompt usa ejemplos múltiples de manera efectiva para enseñar un patrón?',
    options: [
      { 
        id: 'a', 
        text: 'Genera titulares de noticias como los que escribiría un periodista profesional.', 
        isCorrect: false, 
        feedback: 'No proporciona ningún ejemplo para mostrar el patrón deseado.' 
      },
      { 
        id: 'b', 
        text: 'Genera titulares tipo: "Crisis política en Colombia" pero mejores y más específicos.', 
        isCorrect: false, 
        feedback: 'Solo un ejemplo y muy vago. No muestra un patrón claro.' 
      },
      { 
        id: 'c', 
        text: 'Genera titulares informativos siguiendo estos ejemplos:\n\nEjemplo 1: "Reforma tributaria: 60% de colombianos rechaza propuesta según encuesta Invamer"\nEjemplo 2: "Deforestación en Amazonía aumenta 23% en primer trimestre de 2024"\nEjemplo 3: "Universidad Nacional lanza programa de becas para 500 estudiantes de bajos recursos"\n\nPatrón: [Tema específico] + [dato numérico concreto] + [contexto relevante]\n\nAhora genera 3 titulares nuevos siguiendo exactamente este formato sobre temas de educación superior en Colombia.', 
        isCorrect: true, 
        feedback: '¡Perfecto! Proporciona múltiples ejemplos (3), identifica explícitamente el patrón, y solicita replicar ese patrón específico.' 
      },
      { 
        id: 'd', 
        text: 'Mira estos titulares:\n"Crisis en salud pública"\n"Problemas económicos nacionales"\nGenera más titulares similares.', 
        isCorrect: false, 
        feedback: 'Los ejemplos son pobres (vagos, sin estructura clara) y no se explica qué patrón seguir.' 
      },
    ],
    points: 10,
    explanation: 'Few-shot efectivo requiere: múltiples ejemplos de calidad, patrón identificable y solicitud explícita de replicar ese patrón.',
  } as MultipleChoiceExercise,
];

// NIVEL 9: Persona y Tono
const level9Exercises: Exercise[] = [
  {
    id: '9-1',
    type: 'multiple_choice',
    levelId: 9,
    title: 'Definir Persona y Tono Apropiados',
    instruction: 'Evalúa cómo se define la persona y el tono:',
    question: '¿Qué prompt mejor define persona y tono para el contexto académico?',
    options: [
      { 
        id: 'a', 
        text: 'Explica las teorías de comunicación de manera apropiada para universitarios.', 
        isCorrect: false, 
        feedback: '"Apropiada" es vago. No especifica qué tono ni desde qué perspectiva.' 
      },
      { 
        id: 'b', 
        text: 'Como docente, explica teorías de comunicación en tono académico pero accesible.', 
        isCorrect: false, 
        feedback: 'Mejor, pero "académico pero accesible" puede ser contradictorio sin más contexto.' 
      },
      { 
        id: 'c', 
        text: 'Adopta el rol de docente universitario de Comunicación Social con 8 años de experiencia. Tu audiencia son estudiantes de tercer semestre que ya conocen conceptos básicos. Explica la teoría del Agenda Setting usando un tono conversacional académico: mantén rigor conceptual pero usa ejemplos cotidianos de medios colombianos actuales. Evita jerga excesiva pero usa terminología disciplinar clave (gatekeeping, priming, framing) definiéndola brevemente. Tono: cercano pero respetando el nivel universitario.', 
        isCorrect: true, 
        feedback: '¡Excelente! Define claramente: rol específico (docente con experiencia), audiencia y su nivel (3er semestre con conocimientos previos), tono exacto (conversacional académico), equilibrio (rigor + accesibilidad), contexto (medios colombianos) y tratamiento de terminología.' 
      },
      { 
        id: 'd', 
        text: 'Eres un profesor explicando teorías comunicacionales. Usa lenguaje académico apropiado con ejemplos actuales en tono profesional pero no aburrido.', 
        isCorrect: false, 
        feedback: '"No aburrido" es subjetivo. Falta especificar nivel de audiencia y qué significa "académico apropiado".' 
      },
    ],
    points: 10,
    explanation: 'Definir persona y tono requiere especificar: rol detallado, audiencia, nivel de formalidad, uso de terminología y estilo de ejemplos.',
  } as MultipleChoiceExercise,
];

// NIVEL 10: Prompts para Creatividad
const level10Exercises: Exercise[] = [
  {
    id: '10-1',
    type: 'multiple_choice',
    levelId: 10,
    title: 'Estimular Creatividad Controlada',
    instruction: 'Identifica el prompt que mejor balancea creatividad y estructura:',
    question: '¿Cuál prompt promueve creatividad sin perder el enfoque académico?',
    options: [
      { 
        id: 'a', 
        text: 'Crea un ejercicio creativo sobre narrativas transmedia.', 
        isCorrect: false, 
        feedback: 'Demasiado abierto. Sin parámetros, puede resultar en algo no aplicable.' 
      },
      { 
        id: 'b', 
        text: 'Diseña un ejercicio interesante y original sobre narrativas transmedia para universitarios.', 
        isCorrect: false, 
        feedback: '"Interesante" y "original" son subjetivos. Faltan criterios concretos.' 
      },
      { 
        id: 'c', 
        text: 'Diseña un ejercicio innovador sobre narrativas transmedia para universitarios de 5to semestre:\n\nParámetros fijos:\n- Duración: 90 minutos\n- Objetivo: Analizar expansión narrativa cross-media\n- Debe incluir trabajo en equipos de 4\n\nEspacio creativo (sé innovador aquí):\n- Formato de presentación (puede ser: podcast, infografía interactiva, video-ensayo, otra propuesta)\n- Caso de estudio a analizar (sugiere uno no tradicional)\n- Dinámica de trabajo (propón metodología activa)\n\nIncluye rúbrica de evaluación alineada con tu propuesta.', 
        isCorrect: true, 
        feedback: '¡Perfecto! Balancea restricciones necesarias (duración, objetivo, equipos) con libertad creativa específica (formato, caso, dinámica). Define claramente dónde puede ser creativo y dónde debe seguir parámetros.' 
      },
      { 
        id: 'd', 
        text: 'Crea un ejercicio sobre narrativas transmedia. Puedes ser creativo con el formato pero mantenlo académico y apropiado.', 
        isCorrect: false, 
        feedback: 'No da suficiente estructura. "Académico y apropiado" sin parámetros específicos.' 
      },
    ],
    points: 10,
    explanation: 'Creatividad efectiva requiere: parámetros fijos claros + áreas específicas donde se permite innovación.',
  } as MultipleChoiceExercise,
];

// NIVEL 11: Análisis y Evaluación
const level11Exercises: Exercise[] = [
  {
    id: '11-1',
    type: 'multiple_choice',
    levelId: 11,
    title: 'Solicitar Análisis Crítico Profundo',
    instruction: 'Evalúa qué prompt solicita el análisis más riguroso:',
    question: '¿Cuál prompt mejor estructura una evaluación crítica completa?',
    options: [
      { 
        id: 'a', 
        text: 'Evalúa críticamente este plan de clase sobre semiótica.', 
        isCorrect: false, 
        feedback: 'No especifica criterios, profundidad ni estructura del análisis.' 
      },
      { 
        id: 'b', 
        text: 'Analiza este plan de clase identificando fortalezas y debilidades.', 
        isCorrect: false, 
        feedback: 'Muy básico. No define qué aspectos evaluar ni con qué fundamento.' 
      },
      { 
        id: 'c', 
        text: 'Realiza una evaluación crítica de este syllabus de "Semiótica de la Imagen" usando estos criterios:\n\n1. COHERENCIA CURRICULAR (20%):\n   - Alineación con competencias del programa\n   - Progresión conceptual lógica\n   - Prerequisitos adecuados\n\n2. FUNDAMENTACIÓN TEÓRICA (25%):\n   - Balance autores clásicos/contemporáneos\n   - Representación de escuelas semióticas\n   - Bibliografía actualizada (últimos 5 años: mín. 30%)\n\n3. ESTRATEGIAS PEDAGÓGICAS (25%):\n   - Variedad metodológica\n   - Participación activa estudiantil\n   - Integración teoría-práctica\n\n4. EVALUACIÓN (20%):\n   - Diversidad de instrumentos\n   - Alineación con objetivos\n   - Criterios de evaluación claros\n\n5. PERTINENCIA (10%):\n   - Relevancia contexto colombiano\n   - Actualidad de ejemplos\n\nPara cada criterio: identifica fortalezas específicas, señala debilidades con evidencia y sugiere mejoras concretas y viables.', 
        isCorrect: true, 
        feedback: '¡Excelente! Establece criterios específicos con peso porcentual, sub-criterios detallados, métricas claras (ej: 30% bibliografía reciente) y estructura de análisis (fortalezas + debilidades + mejoras) para cada aspecto.' 
      },
      { 
        id: 'd', 
        text: 'Evalúa este syllabus considerando: contenidos, metodología, evaluación, bibliografía. Indica qué funciona y qué no, con sugerencias.', 
        isCorrect: false, 
        feedback: 'Criterios muy generales sin definir qué buscar en cada uno ni cómo estructurar el análisis.' 
      },
    ],
    points: 10,
    explanation: 'Análisis crítico efectivo requiere: criterios específicos, sub-criterios detallados, métricas cuando posible y estructura clara de evaluación.',
  } as MultipleChoiceExercise,
];

// NIVEL 12: Diseño de Actividades Educativas
const level12Exercises: Exercise[] = [
  {
    id: '12-1',
    type: 'multiple_choice',
    levelId: 12,
    title: 'Diseñar Actividades Pedagógicas Completas',
    instruction: 'Determina qué prompt genera la actividad más completa y aplicable:',
    question: '¿Cuál prompt solicita todos los componentes necesarios para una actividad universitaria?',
    options: [
      { 
        id: 'a', 
        text: 'Diseña una actividad sobre análisis de discurso para estudiantes de Comunicación Social de cuarto semestre.', 
        isCorrect: false, 
        feedback: 'Extremadamente incompleto. No especifica nada sobre duración, nivel, objetivos ni metodología.' 
      },
      { 
        id: 'b', 
        text: 'Crea una actividad de 120 minutos sobre análisis crítico del discurso para estudiantes de 4to semestre. Incluye objetivos, procedimiento y evaluación.', 
        isCorrect: false, 
        feedback: 'Mejor, pero falta mucho detalle en cada componente y no especifica marco teórico ni materiales.' 
      },
      { 
        id: 'c', 
        text: 'Diseña una sesión académica completa de 120 minutos sobre análisis crítico del discurso (ACD) para estudiantes de Comunicación Social, 4to semestre:\n\n**COMPONENTES REQUERIDOS:**\n\n1. Marco teórico (100 palabras):\n   - Enfoque específico de ACD (Van Dijk, Fairclough u otro)\n   - Conceptos clave a trabajar\n\n2. Objetivo de aprendizaje:\n   - Redactado con taxonomía de Bloom (nivel: aplicar/analizar)\n   - Competencia disciplinar específica\n\n3. Materiales:\n   - Corpus: 2-3 textos discursivos específicos (identifica fuentes)\n   - Recursos de apoyo necesarios\n\n4. Procedimiento detallado:\n   - Desglose minuto a minuto (120 min total)\n   - Mínimo 3 momentos: activación, desarrollo, cierre\n   - Especifica metodología activa\n   - Organización: individual, parejas, equipos\n\n5. Evaluación formativa:\n   - Instrumento específico durante la sesión\n   - Rúbrica analítica (mínimo 4 criterios)\n   - Escala 1-5 con descriptores por nivel\n\n6. Diferenciación:\n   - Adaptación para estudiantes avanzados\n   - Apoyo para estudiantes con dificultades\n\n7. Referencias (formato APA):\n   - Mínimo 3 fuentes académicas recientes', 
        isCorrect: true, 
        feedback: '¡Perfecto! Solicita todos los componentes esenciales de planificación pedagógica universitaria con especificaciones claras: marco teórico fundamentado, objetivo con taxonomía, materiales específicos, procedimiento detallado, evaluación con rúbrica, diferenciación y referencias académicas.' 
      },
      { 
        id: 'd', 
        text: 'Crea una clase completa de análisis del discurso: incluye introducción teórica, actividad práctica con textos, trabajo en grupos, evaluación con rúbrica y bibliografía de apoyo. Duración: 2 horas.', 
        isCorrect: false, 
        feedback: 'Menciona componentes pero sin especificar qué teoría, qué textos, qué tipo de rúbrica, ni detalles de ejecución.' 
      },
    ],
    points: 10,
    explanation: 'Una actividad completa requiere: marco teórico, objetivos específicos, materiales concretos, procedimiento detallado, evaluación con instrumentos, diferenciación y referencias.',
  } as MultipleChoiceExercise,
];

// NIVEL 13: Generación de Material Didáctico
const level13Exercises: Exercise[] = [
  {
    id: '13-1',
    type: 'multiple_choice',
    levelId: 13,
    title: 'Generar Material Didáctico de Calidad',
    instruction: 'Evalúa qué prompt producirá el mejor material didáctico:',
    question: '¿Cuál prompt está mejor estructurado para crear material de apoyo efectivo?',
    options: [
      { 
        id: 'a', 
        text: 'Crea una guía de estudio sobre teorías de la comunicación.', 
        isCorrect: false, 
        feedback: 'Demasiado general. No especifica qué teorías, formato, extensión ni nivel.' 
      },
      { 
        id: 'b', 
        text: 'Diseña una guía didáctica sobre teorías de la comunicación para estudiantes universitarios con definiciones, ejemplos y ejercicios.', 
        isCorrect: false, 
        feedback: 'Mejor, pero no especifica cuáles teorías, cuántos ejemplos, qué tipo de ejercicios ni extensión.' 
      },
      { 
        id: 'c', 
        text: 'Desarrolla una guía didáctica de 2500 palabras sobre teorías funcionalistas de la comunicación para estudiantes universitarios de 2do semestre:\n\n**ESTRUCTURA:**\n\n1. Introducción (300 palabras):\n   - Contexto histórico (años 40-60)\n   - Principales exponentes\n   - Relevancia actual\n\n2. Marco conceptual (900 palabras):\n   - Teoría de Lasswell: 5W + ejemplo actual medios colombianos\n   - Modelo Shannon-Weaver: componentes + caso comunicación organizacional\n   - Funciones de los medios (Wright): explicación + ejemplo por función\n\n3. Cuadro comparativo (tabla):\n   - Comparar las 3 teorías: año, autores, enfoque, fortalezas, limitaciones\n\n4. Aplicación práctica (500 palabras):\n   - 2 casos de análisis resueltos paso a paso\n   - Explicación de cómo aplicar cada teoría\n\n5. Ejercicios (400 palabras):\n   - 5 preguntas de análisis (NO de memorización)\n   - 2 casos para que el estudiante aplique las teorías\n   - Rúbrica de autoevaluación\n\n6. Recursos adicionales (400 palabras):\n   - 3 lecturas complementarias (con justificación)\n   - 2 videos académicos\n   - 1 podcast relevante\n\n**REQUISITOS:**\n- Lenguaje académico accesible\n- Ejemplos contexto colombiano/latinoamericano\n- Referencias en formato APA\n- Glosario de términos clave', 
        isCorrect: true, 
        feedback: '¡Excelente! Especifica extensión total y por sección, estructura detallada con componentes claros, cantidad y tipo de elementos (ejemplos, ejercicios, recursos), nivel de complejidad apropiado y requisitos de formato.' 
      },
      { 
        id: 'd', 
        text: 'Crea material completo sobre teorías funcionalistas con: introducción, explicación de Lasswell y Shannon-Weaver con ejemplos colombianos, cuadro comparativo, ejercicios y bibliografía. Hazlo académico pero comprensible.', 
        isCorrect: false, 
        feedback: 'Menciona componentes pero sin especificar extensiones, cantidad de ejemplos/ejercicios, estructura de comparativo ni criterios de comprensibilidad.' 
      },
    ],
    points: 10,
    explanation: 'Material didáctico efectivo especifica: extensión, estructura detallada, componentes concretos, nivel de lenguaje y formato de entrega.',
  } as MultipleChoiceExercise,
];

// NIVEL 14: Adaptación a Diferentes Niveles
const level14Exercises: Exercise[] = [
  {
    id: '14-1',
    type: 'multiple_choice',
    levelId: 14,
    title: 'Adaptar Contenido por Niveles',
    instruction: 'Identifica el prompt que mejor diferencia por niveles académicos:',
    question: '¿Cuál prompt especifica mejor las diferencias entre niveles?',
    options: [
      { 
        id: 'a', 
        text: 'Explica la Teoría de Usos y Gratificaciones para diferentes niveles educativos.', 
        isCorrect: false, 
        feedback: 'No especifica cuáles niveles ni cómo debe diferenciarse la explicación.' 
      },
      { 
        id: 'b', 
        text: 'Explica Usos y Gratificaciones de tres formas: simple, intermedia y avanzada.', 
        isCorrect: false, 
        feedback: '"Simple", "intermedia" y "avanzada" son términos vagos sin criterios específicos.' 
      },
      { 
        id: 'c', 
        text: 'Desarrolla 3 versiones de explicación sobre la Teoría de Usos y Gratificaciones:\n\n**VERSIÓN 1 - Pregrado inicial (1er-2do semestre):**\n- Extensión: 200 palabras\n- Lenguaje: Introducir términos clave (audiencia activa, gratificaciones) con definición inmediata\n- Conceptos: Idea central de la teoría solamente\n- Ejemplo: Caso concreto de uso de redes sociales por jóvenes colombianos\n- Autores: Mencionar solo Katz y Blumler\n- Evitar: Debates epistemológicos, críticas teóricas\n\n**VERSIÓN 2 - Pregrado avanzado (6to-8vo semestre):**\n- Extensión: 400 palabras\n- Lenguaje: Terminología disciplinar completa (gratificaciones buscadas vs obtenidas, consumo selectivo)\n- Conceptos: Teoría completa + evolución histórica + aplicaciones\n- Ejemplo: Análisis comparativo de consumo mediático en 2 contextos diferentes\n- Autores: Katz, Blumler, Gurevitch, McQuail + sus aportes específicos\n- Incluir: Comparación con modelo hipodérmico\n\n**VERSIÓN 3 - Posgrado:**\n- Extensión: 600 palabras\n- Lenguaje: Académico especializado con debates actuales\n- Conceptos: Teoría + críticas + reformulaciones contemporáneas + estado del arte\n- Ejemplo: Caso que requiera análisis epistemológico del paradigma\n- Autores: Fundadores + críticos (Curran, Elliott) + investigadores recientes (últimos 5 años)\n- Incluir: Limitaciones paradigmáticas, propuestas de integración teórica, agenda de investigación\n\nCada versión debe ser autónoma y apropiada para ese nivel específico.', 
        isCorrect: true, 
        feedback: '¡Perfecto! Define explícitamente para cada nivel: extensión exacta, vocabulario apropiado, profundidad conceptual, tipo de ejemplos, autores a incluir y qué incluir/evitar. Las diferencias son claras y fundamentadas pedagógicamente.' 
      },
      { 
        id: 'd', 
        text: 'Explica la teoría en 3 niveles: básico (200 palabras, simple, 1 ejemplo), intermedio (400 palabras, más autores, 2 ejemplos), avanzado (600 palabras, todo detallado, críticas).', 
        isCorrect: false, 
        feedback: 'Especifica extensiones pero los criterios de diferenciación son vagos: ¿qué significa "simple"? ¿"todo detallado"? ¿qué tipo de críticas?' 
      },
    ],
    points: 10,
    explanation: 'Adaptación efectiva por niveles requiere especificar para cada uno: extensión, vocabulario, profundidad conceptual, tipo de ejemplos y qué incluir/excluir.',
  } as MultipleChoiceExercise,
];

// NIVEL 15: Proyecto Final
const level15Exercises: Exercise[] = [
  {
    id: '15-1',
    type: 'multiple_choice',
    levelId: 15,
    title: 'Integración de Todas las Técnicas',
    instruction: 'Evalúa el prompt más completo que integra todas las técnicas aprendidas:',
    question: '¿Cuál prompt mejor demuestra dominio de todas las técnicas de prompt engineering?',
    options: [
      { 
        id: 'a', 
        text: 'Diseña un plan de clase completo sobre ética de la comunicación digital para estudiantes universitarios de Comunicación Social.', 
        isCorrect: false, 
        feedback: 'Extremadamente básico. No usa ninguna técnica avanzada de prompting.' 
      },
      { 
        id: 'b', 
        text: 'Crea un plan completo de 16 semanas sobre ética de la comunicación digital para 7mo semestre de Comunicación Social. Incluye objetivos, temas semanales, actividades, lecturas y evaluaciones.', 
        isCorrect: false, 
        feedback: 'Menciona componentes pero sin técnicas avanzadas: no hay contexto detallado, ejemplos, estructura paso a paso ni criterios específicos.' 
      },
      { 
        id: 'c', 
        text: 'CONTEXTO Y ROL:\nActúa como docente universitaria de Comunicación Social con 12 años de experiencia en pedagogía y medios digitales. Diseñarás un programa completo para "Ética de la Comunicación Digital" (7mo semestre, 3 créditos, 16 semanas).\n\nOBJETIVO DEL PROGRAMA:\nDesarrollar pensamiento ético crítico en estudiantes de Comunicación Social, integrando dilemas contemporáneos (desinformación, algoritmos, viralización y sesgos).\n\nTAREA PASO A PASO:\n\n1. FUNDAMENTACIÓN (300 palabras):\n   - Justificación del curso en contexto colombiano actual\n   - Competencias disciplinares a desarrollar\n   - Articulación con perfil de egreso del programa\n\n2. ESTRUCTURA TEMÁTICA (usar tabla):\n   Semana | Tema | Autores clave | Caso de estudio colombiano/latinoamericano\n   [Completar 16 semanas con progresión conceptual lógica]\n\n3. METODOLOGÍA:\n   Describe 3 estrategias pedagógicas activas que usarás, explicando para cada una:\n   - Fundamento pedagógico\n   - Implementación específica en este curso\n   - Frecuencia de uso\n   \n   Ejemplo de estructura deseada:\n   "Estudios de caso reales: Basado en el aprendizaje situado de Lave & Wenger, los estudiantes analizarán semanalmente un dilema ético actual..."\n\n4. EVALUACIÓN (usar Chain of Thought):\n   Diseña el sistema de evaluación pensando paso a paso:\n   - Primero, identifica qué evidencias demostrarían pensamiento ético crítico\n   - Luego, propón 4 instrumentos de evaluación alineados con esas evidencias\n   - Después, asigna pesos porcentuales justificando cada uno\n   - Finalmente, describe 1 rúbrica analítica detallada para el componente principal\n\n5. LECTURAS (aplicar Few-Shot):\n   Selecciona 12 lecturas obligatorias siguiendo este patrón:\n   \n   Ejemplo 1: Scolari (2018). "Narrativas transmedia" Cap. 2 [Ecosistema digital]\n   Ejemplo 2: Jenkins (2008). "Convergence Culture" [Participación y cultura digital]\n   Ejemplo 3: Martín-Barbero (2003). "De los medios a las mediaciones" [Contexto latinoamericano]\n   \n   Patrón: [Autor] + [Año reciente] + [Título específico] + [Enfoque temático]\n   Balance: 40% teoría ética clásica + 40% ética digital contemporánea + 20% contexto colombiano\n\n6. PLAN DE UNA SESIÓN COMPLETA (Semana 8):\n   Desarrolla la clase sobre "Ética de la algoritmización de noticias" con:\n   - Desglose minuto a minuto (180 min)\n   - Materiales específicos con URLs/referencias\n   - Diferenciación para niveles diversos\n   - Actividad principal con instrucciones detalladas\n\n7. ADAPTACIÓN:\n   Explica cómo adaptarías este programa para:\n   - Modalidad virtual (cambios necesarios)\n   - Estudiantes de posgrado (qué profundizar)\n\nRESTRICCIONES:\n- Total: máximo 3500 palabras\n- Usa terminología disciplinar pero define términos complejos\n- Todos los autores citados deben ser verificables\n- Referencias en formato APA 7\n- Tono: académico profesional pero aplicado\n\nFORMATO DE SALIDA:\n- Usa encabezados claros\n- Tablas para estructuras complejas\n- Viñetas para listas\n- Negritas para términos clave', 
        isCorrect: true, 
        feedback: '¡PERFECTO! Este prompt integra TODAS las técnicas: \n✓ Contexto y rol específico\n✓ Claridad en objetivo y audiencia\n✓ Instrucciones paso a paso detalladas\n✓ Chain of Thought para evaluación\n✓ Few-Shot Learning para lecturas\n✓ Ejemplos de formato\n✓ Restricciones claras y medibles\n✓ Especificación de tono y persona\n✓ Solicitud de creatividad controlada (sesión completa)\n✓ Análisis (adaptación)\n✓ Formato de salida definido\nEs un prompt de nivel maestro que demuestra dominio completo.' 
      },
      { 
        id: 'd', 
        text: 'Diseña detalladamente un programa de 16 semanas de Ética de la Comunicación Digital para 7mo semestre de Comunicación Social. Incluye: justificación, objetivos, contenidos semanales con lecturas y actividades, metodología pedagógica, sistema de evaluación con rúbricas, plan de una clase completa y adaptaciones. Máximo 3500 palabras, tono académico, referencias APA.', 
        isCorrect: false, 
        feedback: 'Lista componentes pero no estructura HOW: no da ejemplos, no solicita razonamiento paso a paso, no define patrones para lecturas, no especifica nivel de detalle en cada sección. Es un prompt tradicional, no integra técnicas avanzadas.' 
      },
    ],
    points: 10,
    explanation: 'Un prompt maestro integra: contexto/rol, claridad, pasos, ejemplos, chain of thought, few-shot, restricciones claras, tono definido y formato específico.',
  } as MultipleChoiceExercise,
];

const additionalExercisesByLevel: Record<number, Exercise[]> = {
  2: [
    {
      id: '2-2',
      type: 'identification',
      levelId: 2,
      title: 'Detecta Especificidad en Solicitudes Docentes',
      instruction:
        'Marca cada prompt como bueno o mejorable segun nivel de precision para clases de Comunicacion Social.',
      prompts: [
        {
          id: '2-2-a',
          prompt: 'Crea una actividad sobre medios.',
          isGood: false,
          reason: 'No define curso, semestre, objetivo ni formato de entrega.',
        },
        {
          id: '2-2-b',
          prompt:
            'Diseña una actividad de 60 minutos para estudiantes de tercer semestre de Comunicacion Social sobre analisis de framing en noticias digitales. Incluye objetivo, pasos y criterio de evaluacion.',
          isGood: true,
          reason: 'Especifica duracion, audiencia, tema, estructura y evaluacion.',
        },
        {
          id: '2-2-c',
          prompt: 'Explica teoria de comunicacion de forma clara.',
          isGood: false,
          reason: 'Es ambiguo: no define teoria, profundidad ni contexto de uso.',
        },
        {
          id: '2-2-d',
          prompt:
            'Genera una explicacion de 250 palabras sobre Agenda Setting para estudiantes de primer semestre de Comunicacion Social con un ejemplo de medios colombianos y un mini ejercicio final.',
          isGood: true,
          reason: 'Define longitud, teoria, nivel del curso, contexto y actividad de aplicacion.',
        },
      ],
      points: 10,
    } as IdentificationExercise,
  ],
  4: [
    {
      id: '4-2',
      type: 'correction',
      levelId: 4,
      title: 'Corrige un Prompt sin Ejemplos ni Formato',
      instruction:
        'Mejora el prompt agregando ejemplo guia y formato de salida para obtener material didactico utilizable.',
      badPrompt:
        'Haz preguntas sobre analisis de discurso para mis estudiantes.',
      issues: [
        'No define cantidad de preguntas',
        'No aporta ejemplo del estilo esperado',
        'No especifica formato de salida',
        'No define nivel academico del grupo',
      ],
      hints: [
        'Incluye al menos un ejemplo de pregunta con nivel universitario.',
        'Pide formato de tabla con columnas claras.',
        'Indica semestre y curso de Comunicacion Social.',
      ],
      goodPromptExample:
        'Actua como docente universitaria de Comunicacion Social. Crea 6 preguntas de analisis de discurso para estudiantes de cuarto semestre. Usa este ejemplo de estructura: "Identifica la estrategia argumentativa principal y explica su efecto en la audiencia". Presenta el resultado en tabla con columnas: pregunta, habilidad evaluada y nivel de complejidad.',
      points: 15,
    } as CorrectionExercise,
  ],
  5: [
    {
      id: '5-3',
      type: 'correction',
      levelId: 5,
      title: 'Optimiza Secuencia Paso a Paso',
      instruction:
        'Reescribe el prompt para que las instrucciones sean secuenciales, claras y aplicables en clase.',
      badPrompt:
        'Ayudame a hacer un taller de analisis mediatico con todo lo necesario.',
      issues: [
        'No divide el proceso en pasos',
        'No define entregables por etapa',
        'No especifica tiempos ni organizacion del grupo',
      ],
      hints: [
        'Usa una secuencia numerada (1,2,3...).',
        'Define que produce el estudiante en cada paso.',
        'Incluye duracion y forma de trabajo (individual/equipos).',
      ],
      goodPromptExample:
        'Diseña un taller de 90 minutos para cuarto semestre de Comunicacion Social. Paso 1: selecciona dos piezas mediaticas y define criterios de analisis. Paso 2: guia analisis en equipos con una matriz comparativa. Paso 3: realiza plenaria con conclusiones y retroalimentacion. Incluye objetivo, tiempos, productos esperados y rubrica breve.',
      points: 15,
    } as CorrectionExercise,
  ],
  6: [
    {
      id: '6-2',
      type: 'identification',
      levelId: 6,
      title: 'Evalua Restricciones Bien Diseñadas',
      instruction:
        'Identifica si cada prompt establece restricciones utiles para una docente de Comunicacion Social.',
      prompts: [
        {
          id: '6-2-a',
          prompt: 'Explica framing de manera breve y facil.',
          isGood: false,
          reason: 'Restricciones ambiguas: "breve" y "facil" no son medibles.',
        },
        {
          id: '6-2-b',
          prompt:
            'Explica framing en maximo 220 palabras para segundo semestre de Comunicacion Social; incluye un ejemplo colombiano y evita citas textuales largas.',
          isGood: true,
          reason: 'Restricciones claras y aplicables: extension, audiencia, requisito y limitacion.',
        },
        {
          id: '6-2-c',
          prompt:
            'Explica framing con exactamente 220 palabras, 7 terminos tecnicos, dos analogias, sin verbos en primera persona, con tono formal y cercano a la vez.',
          isGood: false,
          reason: 'Sobre-restringido y potencialmente contradictorio para calidad pedagogica.',
        },
      ],
      points: 10,
    } as IdentificationExercise,
  ],
  7: [
    {
      id: '7-3',
      type: 'prompt_builder',
      levelId: 7,
      title: 'Construye un Prompt con Razonamiento Guiado',
      instruction:
        'Completa los pasos para crear un prompt de analisis paso a paso sobre un caso de comunicacion institucional.',
      scenario:
        'Necesitas que la IA ayude a tus estudiantes de sexto semestre de Comunicacion Social a analizar una crisis comunicativa de una universidad.',
      steps: [
        {
          id: 'rol',
          instruction: 'Define el rol experto de la IA.',
          placeholder: 'Ej: Actua como analista de comunicacion institucional...',
        },
        {
          id: 'audiencia',
          instruction: 'Especifica a quien va dirigida la actividad.',
          placeholder: 'Ej: para estudiantes de sexto semestre...',
        },
        {
          id: 'pasos',
          instruction: 'Solicita razonamiento en pasos explicitos.',
          placeholder: 'Ej: 1) identificar actores 2) analizar mensajes...',
        },
        {
          id: 'formato',
          instruction: 'Define formato de salida.',
          placeholder: 'Ej: presenta en tabla con hallazgos y recomendaciones.',
        },
      ],
      successCriteria: [
        'Incluye rol claro',
        'Define audiencia universitaria',
        'Solicita pasos de razonamiento',
        'Especifica formato final',
      ],
      points: 20,
    } as PromptBuilderExercise,
  ],
  8: [
    {
      id: '8-2',
      type: 'correction',
      levelId: 8,
      title: 'Mejora un Prompt de Few-Shot',
      instruction:
        'Corrige el prompt para que use ejemplos multiples de calidad y patron explicito.',
      badPrompt:
        'Genera preguntas como estas: "Que opinas del tema?" y "Analiza esto".',
      issues: [
        'Ejemplos pobres y poco academicos',
        'No se identifica patron',
        'No especifica contexto disciplinar',
      ],
      hints: [
        'Agrega 2-3 ejemplos robustos y comparables.',
        'Escribe el patron que debe replicar la IA.',
        'Indica curso/semestre de Comunicacion Social.',
      ],
      goodPromptExample:
        'Genera preguntas de analisis critico para quinto semestre de Comunicacion Social siguiendo estos ejemplos: 1) "Identifica el encuadre dominante y su efecto en la audiencia" 2) "Contrasta fuentes y evalua equilibrio informativo" 3) "Relaciona recursos retoricos con posicion ideologica". Patron: identificar tecnica + justificar impacto + conectar con contexto mediatico. Crea 5 preguntas nuevas.',
      points: 15,
    } as CorrectionExercise,
  ],
  9: [
    {
      id: '9-2',
      type: 'identification',
      levelId: 9,
      title: 'Persona y Tono para Docencia Universitaria',
      instruction:
        'Clasifica los prompts segun definan adecuadamente persona y tono en Comunicacion Social.',
      prompts: [
        {
          id: '9-2-a',
          prompt: 'Explica semiosis para estudiantes.',
          isGood: false,
          reason: 'No define tono, nivel concreto ni rol del asistente.',
        },
        {
          id: '9-2-b',
          prompt:
            'Actua como docente universitaria de Comunicacion Social y explica semiosis en tono academico accesible para primer semestre, con ejemplos de medios digitales colombianos.',
          isGood: true,
          reason: 'Define rol, tono, audiencia y contexto disciplinar.',
        },
        {
          id: '9-2-c',
          prompt: 'Explica semiosis con tono formal y divertido y muy tecnico a la vez.',
          isGood: false,
          reason: 'Tono contradictorio y sin especificacion de audiencia.',
        },
      ],
      points: 10,
    } as IdentificationExercise,
  ],
  10: [
    {
      id: '10-2',
      type: 'story_mode',
      levelId: 10,
      title: 'Caso Narrativo: Innovar sin Perder Rigor',
      instruction:
        'Redacta un prompt creativo para una actividad innovadora en Comunicacion Social manteniendo objetivo, evaluacion y estructura.',
      storyId: 'story_media_ethics',
      points: 10,
    } as StoryModeExercise,
  ],
  11: [
    {
      id: '11-2',
      type: 'prompt_builder',
      levelId: 11,
      title: 'Construye un Prompt de Evaluacion Critica',
      instruction:
        'Construye un prompt para evaluar criticamente una guia didactica de Comunicacion Social.',
      scenario:
        'Debes analizar si una guia didactica sobre comunicacion politica cumple rigor teorico, pertinencia contextual y validez evaluativa.',
      steps: [
        {
          id: 'criterios',
          instruction: 'Define criterios de evaluacion.',
          placeholder: 'Ej: coherencia curricular, marco teorico, evaluacion formativa...',
        },
        {
          id: 'evidencia',
          instruction: 'Pide evidencia para cada juicio.',
          placeholder: 'Ej: para cada criterio incluye fortaleza, debilidad y evidencia...',
        },
        {
          id: 'mejoras',
          instruction: 'Solicita mejoras concretas.',
          placeholder: 'Ej: propone acciones viables para mejorar cada aspecto...',
        },
      ],
      successCriteria: [
        'Incluye criterios claros',
        'Solicita evidencia por criterio',
        'Pide recomendaciones accionables',
      ],
      points: 20,
    } as PromptBuilderExercise,
  ],
  12: [
    {
      id: '12-2',
      type: 'prompt_builder',
      levelId: 12,
      title: 'Diseña Actividad Didactica Completa',
      instruction:
        'Completa el prompt para solicitar a la IA una actividad universitaria implementable en Comunicacion Social.',
      scenario:
        'Necesitas una sesion de 120 minutos sobre analisis de narrativas mediaticas para cuarto semestre.',
      steps: [
        {
          id: 'objetivo',
          instruction: 'Define objetivo de aprendizaje y competencia.',
          placeholder: 'Ej: al finalizar, el estudiante analizara...',
        },
        {
          id: 'metodologia',
          instruction: 'Pide metodologia y secuencia temporal.',
          placeholder: 'Ej: activacion, desarrollo y cierre con tiempos...',
        },
        {
          id: 'evaluacion',
          instruction: 'Especifica evaluacion e instrumento.',
          placeholder: 'Ej: rubrica analitica con 4 criterios y escala 1-5...',
        },
      ],
      successCriteria: [
        'Objetivo y competencia claros',
        'Secuencia metodologica con tiempos',
        'Instrumento de evaluacion definido',
      ],
      points: 20,
    } as PromptBuilderExercise,
  ],
  13: [
    {
      id: '13-2',
      type: 'correction',
      levelId: 13,
      title: 'Corrige un Prompt de Guia Didactica',
      instruction:
        'Mejora el prompt para que la IA genere material didactico de calidad para Comunicacion Social.',
      badPrompt:
        'Haz una guia sobre teorias de comunicacion.',
      issues: [
        'No define extension ni estructura',
        'No indica nivel del curso',
        'No solicita actividades ni evaluacion',
      ],
      hints: [
        'Define secciones obligatorias de la guia.',
        'Incluye ejemplos en contexto colombiano.',
        'Pide ejercicios y rubrica de apoyo.',
      ],
      goodPromptExample:
        'Diseña una guia didactica de 1800 palabras para segundo semestre de Comunicacion Social sobre teorias funcionalistas. Incluye introduccion, marco conceptual, ejemplos de medios colombianos, actividades aplicadas, autoevaluacion con rubrica y referencias APA.',
      points: 15,
    } as CorrectionExercise,
  ],
  14: [
    {
      id: '14-2',
      type: 'prompt_builder',
      levelId: 14,
      title: 'Prompt Multinivel para Comunicacion Social',
      instruction:
        'Construye un prompt que pida tres versiones adaptadas del mismo contenido para distintos niveles.',
      scenario:
        'Debes explicar teoria de mediaciones para: primer semestre, semestres avanzados y posgrado.',
      steps: [
        {
          id: 'niveles',
          instruction: 'Define los tres niveles de audiencia.',
          placeholder: 'Ej: 1er semestre, 7mo semestre, posgrado...',
        },
        {
          id: 'diferencias',
          instruction: 'Especifica que cambia en cada version.',
          placeholder: 'Ej: vocabulario, profundidad teorica, tipo de ejemplo...',
        },
        {
          id: 'formato',
          instruction: 'Define extension y estructura comparable.',
          placeholder: 'Ej: 200 palabras por version + un ejemplo por nivel...',
        },
      ],
      successCriteria: [
        'Niveles claramente delimitados',
        'Criterios de diferenciacion explicitos',
        'Formato comparable entre versiones',
      ],
      points: 20,
    } as PromptBuilderExercise,
  ],
  15: [
    {
      id: '15-2',
      type: 'prompt_evaluator',
      levelId: 15,
      title: 'Proyecto Final: Prompt Maestro Docente',
      instruction:
        'Redacta un prompt integral para crear una unidad didactica completa en Comunicacion Social.',
      scenario:
        'Necesitas una unidad de 4 semanas para sexto semestre sobre desinformacion y alfabetizacion mediatica con objetivos, secuencia de sesiones, actividades, instrumentos de evaluacion y bibliografia.',
      evaluationCriteria: [
        {
          id: 'integration',
          name: 'Integracion de tecnicas',
          description: 'Integra contexto, rol, pasos, formato, restricciones y ejemplos.',
          weight: 0.3,
        },
        {
          id: 'pedagogical_value',
          name: 'Valor pedagogico',
          description: 'La salida es util para implementacion real en aula universitaria.',
          weight: 0.25,
        },
        {
          id: 'specificity',
          name: 'Especificidad disciplinar',
          description: 'Define con precision audiencia, curso y contexto de Comunicacion Social.',
          weight: 0.25,
        },
        {
          id: 'assessment',
          name: 'Evaluacion y evidencia',
          description: 'Solicita instrumentos evaluativos y evidencias de aprendizaje.',
          weight: 0.2,
        },
      ],
      minScore: 75,
      useRealAI: true,
      points: 25,
    } as PromptEvaluatorExercise,
  ],
};

export const exercisesByLevel: Record<number, Exercise[]> = {
  1: [...level1Exercises, ...(additionalExercisesByLevel[1] || [])],
  2: [...level2Exercises, ...(additionalExercisesByLevel[2] || [])],
  3: [...level3Exercises, ...(additionalExercisesByLevel[3] || [])],
  4: [...level4Exercises, ...(additionalExercisesByLevel[4] || [])],
  5: [...level5Exercises, ...(additionalExercisesByLevel[5] || [])],
  6: [...level6Exercises, ...(additionalExercisesByLevel[6] || [])],
  7: [...level7Exercises, ...(additionalExercisesByLevel[7] || [])],
  8: [...level8Exercises, ...(additionalExercisesByLevel[8] || [])],
  9: [...level9Exercises, ...(additionalExercisesByLevel[9] || [])],
  10: [...level10Exercises, ...(additionalExercisesByLevel[10] || [])],
  11: [...level11Exercises, ...(additionalExercisesByLevel[11] || [])],
  12: [...level12Exercises, ...(additionalExercisesByLevel[12] || [])],
  13: [...level13Exercises, ...(additionalExercisesByLevel[13] || [])],
  14: [...level14Exercises, ...(additionalExercisesByLevel[14] || [])],
  15: [...level15Exercises, ...(additionalExercisesByLevel[15] || [])],
};

export const getExercisesForLevel = (levelId: number): Exercise[] => {
  return exercisesByLevel[levelId] || [];
};

export const getExerciseById = (exerciseId: string): Exercise | undefined => {
  for (const exercises of Object.values(exercisesByLevel)) {
    const exercise = exercises.find(ex => ex.id === exerciseId);
    if (exercise) return exercise;
  }
  return undefined;
};

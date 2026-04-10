import type { Level, Module } from '@/types';

// Definición de los 5 módulos principales
export const modules: Module[] = [
  {
    id: 1,
    title: 'Fundamentos',
    description: 'Aprende los conceptos básicos de prompt engineering',
    icon: '🎯',
    color: '#3B82F6',
    levels: [1, 2, 3],
  },
  {
    id: 2,
    title: 'Técnicas Básicas',
    description: 'Domina las técnicas esenciales para crear mejores prompts',
    icon: '🛠️',
    color: '#10B981',
    levels: [4, 5, 6],
  },
  {
    id: 3,
    title: 'Técnicas Intermedias',
    description: 'Explora técnicas más avanzadas de comunicación con IA',
    icon: '🚀',
    color: '#8B5CF6',
    levels: [7, 8, 9],
  },
  {
    id: 4,
    title: 'Técnicas Avanzadas',
    description: 'Aprende a crear prompts sofisticados y creativos',
    icon: '⭐',
    color: '#F59E0B',
    levels: [10, 11, 12],
  },
  {
    id: 5,
    title: 'Aplicaciones Pedagógicas',
    description: 'Aplica todo lo aprendido en tu práctica docente',
    icon: '📚',
    color: '#EF4444',
    levels: [13, 14, 15],
  },
];

// Definición de los 15 niveles
export const levels: Level[] = [
  // MÓDULO 1: FUNDAMENTOS
  {
    id: 1,
    moduleId: 1,
    title: '¿Qué es un Prompt?',
    description: 'Descubre qué es un prompt y por qué es importante',
    difficulty: 'beginner',
    objectives: [
      'Entender qué es un prompt',
      'Reconocer la diferencia entre prompts buenos y malos',
      'Crear tu primer prompt efectivo',
    ],
    theory: {
      introduction: 'Un prompt es como una instrucción que le das a un asistente inteligente. Imagina que le estás pidiendo ayuda a un colega muy capaz, pero que necesita instrucciones claras para entender exactamente qué necesitas.',
      mainConcepts: [
        {
          title: 'Claridad',
          explanation: 'Un buen prompt es claro y específico. Piensa en lo que necesitas y exprésalo directamente.',
          icon: '💡',
        },
        {
          title: 'Contexto',
          explanation: 'Proporciona información relevante. Si le dices a la IA para quién es tu contenido, obtendrás mejores resultados.',
          icon: '📝',
        },
      ],
      goodExamples: [
        {
          prompt: 'Escribe un párrafo de 150 palabras sobre la importancia de la comunicación organizacional en el contexto profesional, dirigido a estudiantes universitarios de Comunicación Social.',
          explanation: 'Es específico en: tema, longitud, audiencia y propósito.',
        },
      ],
      badExamples: [
        {
          prompt: 'Habla sobre comunicación.',
          explanation: 'Es demasiado vago. No especifica qué aspecto, para quién, ni qué formato.',
        },
      ],
      tips: [
        'Sé específico sobre lo que necesitas',
        'Menciona a quién va dirigido',
        'Indica el formato deseado (párrafo, lista, diálogo, etc.)',
      ],
      educationalContext: 'Como docente universitaria de comunicación social, piensa en los prompts como si estuvieras dando instrucciones precisas para un trabajo académico: mientras más claro y específico seas, mejores serán los resultados que obtengas de la IA.',
    },
    exercises: ['1-1', '1-2', '1-3'],
    estimatedTime: 10,
  },
  {
    id: 2,
    moduleId: 1,
    title: 'Claridad y Especificidad',
    description: 'Aprende a ser claro y específico en tus instrucciones',
    difficulty: 'beginner',
    objectives: [
      'Transformar prompts vagos en específicos',
      'Identificar elementos clave de un buen prompt',
      'Practicar con ejemplos del ámbito educativo',
    ],
    theory: {
      introduction: 'La claridad y especificidad son la base de la comunicación efectiva con IA. Cuanto más preciso seas, mejores y más útiles serán las respuestas que recibas.',
      mainConcepts: [
        {
          title: 'Especificidad',
          explanation: 'Define exactamente qué quieres: ¿Un resumen? ¿Ejemplos? ¿Una explicación? ¿Preguntas?',
          icon: '🎯',
        },
        {
          title: 'Detalles Relevantes',
          explanation: 'Incluye detalles que importan: nivel educativo, tema específico, extensión, formato.',
          icon: '📊',
        },
      ],
      goodExamples: [
        {
          prompt: 'Genera 5 preguntas de análisis crítico sobre la obra "Crónica de una muerte anunciada" de Gabriel García Márquez para estudiantes universitarios de Comunicación Social. Enfoca las preguntas en técnicas narrativas periodísticas y estructura del relato. Incluye respuestas fundamentadas.',
          explanation: 'Especifica cantidad (5), tipo (análisis crítico), obra y autor, nivel (universitario), enfoque (técnicas narrativas), y formato (con respuestas fundamentadas).',
        },
      ],
      badExamples: [
        {
          prompt: 'Dame preguntas sobre un libro.',
          explanation: 'No especifica cuál libro, qué tipo de preguntas, para qué nivel, ni cuántas.',
        },
      ],
      tips: [
        'Usa números cuando sea posible (5 ejemplos, 200 palabras)',
        'Especifica el nivel educativo de tu audiencia',
        'Define el formato de salida que necesitas',
      ],
      educationalContext: 'En educación, la precisión es clave. Así como diseñas rúbricas claras para tus estudiantes, tus prompts deben ser igualmente precisos.',
    },
    exercises: ['2-1', '2-2'],
    estimatedTime: 12,
    unlockRequirement: 1,
  },
  {
    id: 3,
    moduleId: 1,
    title: 'Contexto y Rol',
    description: 'Dale contexto y asigna roles para mejores respuestas',
    difficulty: 'beginner',
    objectives: [
      'Proporcionar contexto efectivo',
      'Asignar roles apropiados a la IA',
      'Aplicar contexto educativo en prompts',
    ],
    theory: {
      introduction: 'Darle contexto y un rol específico a la IA es como decirle "actúa como un experto en..." Esto ayuda a obtener respuestas más apropiadas y útiles para tu situación.',
      mainConcepts: [
        {
          title: 'Contexto',
          explanation: 'Explica la situación: ¿Para qué necesitas esto? ¿Cuál es el objetivo? ¿Qué limitaciones hay?',
          icon: '🌍',
        },
        {
          title: 'Rol',
          explanation: 'Asigna un rol: "Actúa como profesor de literatura", "Como experto en comunicación oral".',
          icon: '🎭',
        },
      ],
      goodExamples: [
        {
          prompt: 'Actúa como una docente universitaria de Comunicación Social con 10 años de experiencia. Necesito un plan de clase de 45 minutos sobre técnicas de oratoria para estudiantes de primer semestre. El objetivo es que fortalezcan su seguridad escénica para exposiciones académicas.',
          explanation: 'Define rol (docente universitaria), duración (45 min), tema (oratoria), audiencia (primer semestre de Comunicación Social) y objetivo formativo (mejorar desempeño en exposiciones).',
        },
      ],
      badExamples: [
        {
          prompt: 'Dame un plan de clase sobre hablar en público.',
          explanation: 'No hay contexto sobre nivel, duración, objetivos específicos ni situación.',
        },
      ],
      tips: [
        'Inicia con "Actúa como..." para definir el rol',
        'Explica el propósito de tu solicitud',
        'Menciona limitaciones importantes (tiempo, recursos, nivel)',
      ],
      educationalContext: 'Como docente, siempre contextualizas tus lecciones. Aplica el mismo principio con la IA: dale el contexto educativo completo.',
    },
    exercises: ['3-1', '3-2', '3-3'],
    estimatedTime: 15,
    unlockRequirement: 2,
  },

  // MÓDULO 2: TÉCNICAS BÁSICAS
  {
    id: 4,
    moduleId: 2,
    title: 'Ejemplos y Formatos',
    description: 'Usa ejemplos para guiar la respuesta de la IA',
    difficulty: 'beginner',
    objectives: [
      'Proporcionar ejemplos efectivos',
      'Especificar formatos de salida',
      'Crear plantillas reutilizables',
    ],
    theory: {
      introduction: 'Mostrar ejemplos de lo que quieres es una forma poderosa de comunicar tus expectativas. Es como mostrar un modelo a tus estudiantes antes de que hagan una tarea.',
      mainConcepts: [
        {
          title: 'Ejemplos Guía',
          explanation: 'Muestra uno o dos ejemplos del tipo de respuesta que esperas.',
          icon: '📝',
        },
        {
          title: 'Formato Estructurado',
          explanation: 'Define la estructura: tabla, lista numerada, párrafos, diálogo, etc.',
          icon: '📋',
        },
      ],
      goodExamples: [
        {
          prompt: 'Crea 3 ejercicios de análisis de discurso similares a este ejemplo:\n\nEjemplo: Analiza el siguiente fragmento identificando: 1) Audiencia objetivo, 2) Propósito comunicativo, 3) Recursos retóricos usados.\n\nFragmento: "Queridos estudiantes, hoy iniciaremos un viaje..."',
          explanation: 'Proporciona un ejemplo claro del formato y estructura esperados.',
        },
      ],
      badExamples: [
        {
          prompt: 'Crea ejercicios de análisis.',
          explanation: 'No especifica formato, cantidad, ni muestra qué tipo de ejercicio quiere.',
        },
      ],
      tips: [
        'Incluye un ejemplo concreto de lo que esperas',
        'Especifica el formato: tabla, JSON, lista, etc.',
        'Usa plantillas cuando hagas solicitudes repetitivas',
      ],
      educationalContext: 'Piensa en esto como crear rúbricas o modelos de trabajos para tus estudiantes: les muestras qué esperas.',
    },
    exercises: ['4-1', '4-2'],
    estimatedTime: 15,
    unlockRequirement: 3,
  },
  {
    id: 5,
    moduleId: 2,
    title: 'Instrucciones Paso a Paso',
    description: 'Divide tareas complejas en pasos claros',
    difficulty: 'beginner',
    objectives: [
      'Estructurar instrucciones secuenciales',
      'Dividir tareas complejas',
      'Crear procesos claros',
    ],
    theory: {
      introduction: 'Para tareas complejas, divide tu solicitud en pasos numerados. Esto ayuda a la IA a entender el proceso y genera respuestas más organizadas.',
      mainConcepts: [
        {
          title: 'Secuencia Clara',
          explanation: 'Usa números o viñetas para indicar orden: Primero..., Luego..., Finalmente...',
          icon: '🔢',
        },
        {
          title: 'Una Tarea por Paso',
          explanation: 'Cada paso debe tener un objetivo claro y específico.',
          icon: '✅',
        },
      ],
      goodExamples: [
        {
          prompt: 'Ayúdame a diseñar una actividad de debate académico sobre ética de la comunicación digital:\n1. Propón un tema controversial relevante para estudiantes universitarios de Comunicación Social\n2. Define las dos posiciones principales con fundamentación teórica\n3. Crea 5 argumentos académicos para cada posición con referencias conceptuales\n4. Sugiere criterios de evaluación basados en competencias comunicativas profesionales',
          explanation: 'Cada paso es claro, secuencial y apropiado para nivel universitario. La IA sabe exactamente qué hacer y con qué nivel de profundidad.',
        },
      ],
      badExamples: [
        {
          prompt: 'Ayúdame a diseñar una actividad de debate con todo lo necesario.',
          explanation: 'No especifica qué incluir ni en qué orden.',
        },
      ],
      tips: [
        'Numera los pasos claramente',
        'Mantén cada paso simple y específico',
        'El orden importa: organiza lógicamente',
      ],
      educationalContext: 'Como docente, diseñas planes de clase paso a paso. Aplica la misma metodología al crear prompts complejos.',
    },
    exercises: ['5-1', '5-2', '5-3'],
    estimatedTime: 12,
    unlockRequirement: 4,
  },
  {
    id: 6,
    moduleId: 2,
    title: 'Limitaciones y Restricciones',
    description: 'Establece límites y restricciones claras',
    difficulty: 'beginner',
    objectives: [
      'Definir restricciones efectivas',
      'Establecer límites apropiados',
      'Controlar el alcance de las respuestas',
    ],
    theory: {
      introduction: 'A veces es tan importante decir qué NO quieres como decir qué quieres. Las restricciones ayudan a enfocar la respuesta.',
      mainConcepts: [
        {
          title: 'Límites Claros',
          explanation: 'Especifica longitud, alcance, complejidad: "No más de 200 palabras", "Solo 3 opciones".',
          icon: '⚖️',
        },
        {
          title: 'Restricciones de Contenido',
          explanation: 'Indica qué evitar: "Sin tecnicismos", "Lenguaje simple", "No incluir ejemplos históricos".',
          icon: '🚫',
        },
      ],
      goodExamples: [
        {
          prompt: 'Explica el concepto de "agenda setting" para estudiantes universitarios de Comunicación Social. Usa máximo 200 palabras, incluye terminología académica apropiada (McCombs, Chapel Hill), y proporciona un ejemplo contemporáneo de medios digitales, no solo teoría clásica.',
          explanation: 'Define límites claros: longitud, nivel académico apropiado, inclusión de autores clave, y aplicación contemporánea.',
        },
      ],
      badExamples: [
        {
          prompt: 'Explica el ruido comunicativo.',
          explanation: 'Sin límites, podría dar una respuesta muy técnica o muy larga.',
        },
      ],
      tips: [
        'Define límites de extensión cuando sea relevante',
        'Especifica nivel de complejidad del lenguaje',
        'Indica qué NO incluir si es importante',
      ],
      educationalContext: 'Las restricciones son como las rúbricas: definen el marco de trabajo y ayudan a obtener resultados apropiados.',
    },
    exercises: ['6-1', '6-2'],
    estimatedTime: 12,
    unlockRequirement: 5,
  },

  // MÓDULO 3: TÉCNICAS INTERMEDIAS
  {
    id: 7,
    moduleId: 3,
    title: 'Chain of Thought',
    description: 'Pide a la IA que "piense en voz alta"',
    difficulty: 'intermediate',
    objectives: [
      'Solicitar razonamiento paso a paso',
      'Obtener explicaciones más profundas',
      'Aplicar pensamiento crítico',
    ],
    theory: {
      introduction: 'Chain of Thought significa "cadena de pensamiento". Es pedirle a la IA que explique su razonamiento paso a paso, como cuando le pides a un estudiante que muestre su trabajo.',
      mainConcepts: [
        {
          title: 'Razonamiento Explícito',
          explanation: 'Pide que muestre su proceso: "Explica paso a paso cómo llegas a esa conclusión".',
          icon: '🧠',
        },
        {
          title: 'Pensamiento Estructurado',
          explanation: 'Solicita análisis ordenado: "Primero analiza X, luego considera Y, finalmente concluye Z".',
          icon: '🔗',
        },
      ],
      goodExamples: [
        {
          prompt: 'Analiza este discurso político siguiendo estos pasos: 1) Identifica la audiencia objetivo y explica cómo lo sabes, 2) Detecta las técnicas persuasivas usadas, 3) Evalúa la efectividad de cada técnica, 4) Concluye sobre la estrategia general. Muestra tu razonamiento en cada paso.',
          explanation: 'Solicita análisis estructurado con justificación en cada etapa.',
        },
      ],
      badExamples: [
        {
          prompt: 'Analiza este discurso político.',
          explanation: 'No pide razonamiento ni estructura en el análisis.',
        },
      ],
      tips: [
        'Usa frases como "explica tu razonamiento", "muestra cómo llegaste a eso"',
        'Divide el análisis en pasos lógicos',
        'Pide justificación de cada conclusión',
      ],
      educationalContext: 'En educación, valoras el proceso tanto como el resultado. Chain of Thought te permite ver el "trabajo" de la IA.',
    },
    exercises: ['7-1', '7-2', '7-3'],
    estimatedTime: 18,
    unlockRequirement: 6,
  },
  {
    id: 8,
    moduleId: 3,
    title: 'Few-Shot Learning',
    description: 'Enseña con ejemplos múltiples',
    difficulty: 'intermediate',
    objectives: [
      'Usar ejemplos múltiples efectivamente',
      'Crear patrones reconocibles',
      'Entrenar la IA con tus ejemplos',
    ],
    theory: {
      introduction: 'Few-Shot significa "pocos ejemplos". Es como mostrarle varios ejemplos a la IA para que entienda el patrón que buscas.',
      mainConcepts: [
        {
          title: 'Múltiples Ejemplos',
          explanation: 'Proporciona 2-5 ejemplos del resultado que esperas.',
          icon: '📚',
        },
        {
          title: 'Patrón Consistente',
          explanation: 'Tus ejemplos deben seguir el mismo formato y estilo.',
          icon: '🎨',
        },
      ],
      goodExamples: [
        {
          prompt: 'Crea 3 preguntas de análisis más siguiendo este patrón:\n\nEjemplo 1: ¿Qué técnicas narrativas usa el autor en el primer párrafo y cómo afectan al lector?\nEjemplo 2: ¿Cómo contrasta el lenguaje usado en el diálogo versus las descripciones?\nEjemplo 3: ¿Qué elementos del texto revelan el contexto histórico de la obra?',
          explanation: 'Muestra el patrón claramente: todas empiezan con "¿Qué/Cómo..." y piden análisis específico.',
        },
      ],
      badExamples: [
        {
          prompt: 'Crea preguntas como estas: ¿Quién es el protagonista? ¿Dónde ocurre?',
          explanation: 'Los ejemplos son muy básicos y no muestran un patrón claro de análisis.',
        },
      ],
      tips: [
        'Usa 2-4 ejemplos (no solo uno)',
        'Mantén consistencia en formato y estilo',
        'Los ejemplos deben ser representativos de lo que quieres',
      ],
      educationalContext: 'Como cuando muestras varios ejemplos de ensayos bien escritos antes de que tus estudiantes escriban el suyo.',
    },
    exercises: ['8-1', '8-2'],
    estimatedTime: 20,
    unlockRequirement: 7,
  },
  {
    id: 9,
    moduleId: 3,
    title: 'Persona y Tono',
    description: 'Controla el estilo y personalidad de las respuestas',
    difficulty: 'intermediate',
    objectives: [
      'Definir tono apropiado',
      'Ajustar nivel de formalidad',
      'Crear voces consistentes',
    ],
    theory: {
      introduction: 'El tono y la persona son cruciales en comunicación. Puedes pedirle a la IA que adopte diferentes estilos según tu audiencia y propósito.',
      mainConcepts: [
        {
          title: 'Tono',
          explanation: 'Define el estilo: formal, casual, motivador, técnico, humorístico, etc.',
          icon: '🎤',
        },
        {
          title: 'Audiencia',
          explanation: 'Adapta el lenguaje a quién va dirigido: estudiantes de distintos semestres de Comunicación Social, docentes universitarios y grupos de investigación.',
          icon: '👥',
        },
      ],
      goodExamples: [
        {
          prompt: 'Explica qué es la comunicación asertiva en un tono académico pero accesible, como si fueras una docente universitaria experta hablando a estudiantes de primer semestre de Comunicación Social. Usa terminología apropiada del campo y ejemplos de contextos profesionales y mediáticos contemporáneos.',
          explanation: 'Define tono (académico accesible), rol (docente universitaria experta), audiencia (primer semestre de Comunicación Social) y contexto (profesional/mediático).',
        },
      ],
      badExamples: [
        {
          prompt: 'Explica la comunicación asertiva.',
          explanation: 'Sin indicaciones de tono, la respuesta podría ser muy técnica o inapropiada para la audiencia.',
        },
      ],
      tips: [
        'Especifica el tono: formal, casual, amigable, profesional',
        'Define la relación comunicativa: docente-estudiante, colega-colega o tutora-investigador en formación',
        'Menciona la edad y contexto de tu audiencia',
      ],
      educationalContext: 'Adaptar el tono es fundamental en la educación universitaria. El lenguaje que usas con estudiantes de primer semestre difiere del que empleas con estudiantes de último año o en contextos de investigación.',
    },
    exercises: ['9-1', '9-2'],
    estimatedTime: 15,
    unlockRequirement: 8,
  },

  // MÓDULO 4: TÉCNICAS AVANZADAS
  {
    id: 10,
    moduleId: 4,
    title: 'Prompts para Creatividad',
    description: 'Genera contenido creativo e innovador',
    difficulty: 'advanced',
    objectives: [
      'Fomentar respuestas creativas',
      'Balancear libertad y estructura',
      'Generar contenido original',
    ],
    theory: {
      introduction: 'Para contenido creativo, necesitas dar libertad pero también dirección. Es como dar una consigna creativa a tus estudiantes: suficiente estructura para guiar, suficiente libertad para innovar.',
      mainConcepts: [
        {
          title: 'Libertad Guiada',
          explanation: 'Da parámetros pero permite exploración: "Sé creativo dentro de estos límites...".',
          icon: '🎨',
        },
        {
          title: 'Inspiración',
          explanation: 'Proporciona elementos inspiradores: temas, estilos, referencias.',
          icon: '💫',
        },
      ],
      goodExamples: [
        {
          prompt: 'Crea un ejercicio creativo de análisis discursivo para estudiantes universitarios de Comunicación Social que integre teorías de la comunicación verbal y no verbal. El ejercicio debe ser desafiante intelectualmente, realizarse en equipos de 3-4 personas, durar 45 minutos, y aplicar conceptos de semiología. Sé creativo con el formato, puede incluir análisis de medios contemporáneos.',
          explanation: 'Da parámetros claros (nivel universitario, duración, objetivo académico, marco teórico) pero libertad en la creatividad del formato.',
        },
      ],
      badExamples: [
        {
          prompt: 'Inventa algo creativo sobre comunicación.',
          explanation: 'Demasiado abierto, sin dirección ni propósito claro.',
        },
      ],
      tips: [
        'Combina restricciones con libertad creativa',
        'Usa palabras como "creativo", "innovador", "original"',
        'Proporciona inspiración: estilos, temas, referencias',
      ],
      educationalContext: 'Las mejores actividades creativas tienen estructura. Aplica este balance en tus prompts creativos.',
    },
    exercises: ['10-1', '10-2'],
    estimatedTime: 20,
    unlockRequirement: 9,
  },
  {
    id: 11,
    moduleId: 4,
    title: 'Análisis y Evaluación',
    description: 'Pide análisis crítico y evaluaciones profundas',
    difficulty: 'advanced',
    objectives: [
      'Solicitar análisis profundo',
      'Pedir evaluación crítica',
      'Comparar y contrastar',
    ],
    theory: {
      introduction: 'La IA puede realizar análisis sofisticados si le das criterios claros. Es como crear una rúbrica de evaluación: defines qué analizar y cómo.',
      mainConcepts: [
        {
          title: 'Criterios de Análisis',
          explanation: 'Define dimensiones de análisis: efectividad, coherencia, audiencia, impacto.',
          icon: '🔍',
        },
        {
          title: 'Evaluación Crítica',
          explanation: 'Pide fortalezas, debilidades, oportunidades de mejora.',
          icon: '⚖️',
        },
      ],
      goodExamples: [
        {
          prompt: 'Analiza este syllabus de curso sobre teorías de la comunicación para universitarios evaluando: 1) Alineación con competencias disciplinares, 2) Progresión conceptual y complejidad creciente, 3) Balance entre teoría clásica y enfoques contemporáneos, 4) Estrategias de evaluación formativa y sumativa, 5) Bibliografía actualizada y relevante. Para cada criterio, identifica fortalezas y áreas de mejora desde una perspectiva pedagógica universitaria.',
          explanation: 'Define criterios académicos específicos y pide evaluación balanceada apropiada para nivel universitario.',
        },
      ],
      badExamples: [
        {
          prompt: 'Evalúa este plan de clase.',
          explanation: 'Sin criterios, la evaluación será vaga y poco útil.',
        },
      ],
      tips: [
        'Define criterios específicos de evaluación',
        'Pide análisis balanceado: fortalezas Y áreas de mejora',
        'Solicita evidencia o justificación',
      ],
      educationalContext: 'Como cuando evalúas trabajos con rúbricas detalladas: claros criterios llevan a mejores evaluaciones.',
    },
    exercises: ['11-1', '11-2'],
    estimatedTime: 20,
    unlockRequirement: 10,
  },
  {
    id: 12,
    moduleId: 4,
    title: 'Diseño de Actividades',
    description: 'Crea actividades educativas completas',
    difficulty: 'advanced',
    objectives: [
      'Diseñar actividades pedagógicas completas',
      'Integrar múltiples elementos',
      'Crear materiales listos para usar',
    ],
    theory: {
      introduction: 'Ahora que dominas las técnicas, puedes pedir a la IA que diseñe actividades educativas completas y profesionales.',
      mainConcepts: [
        {
          title: 'Diseño Integral',
          explanation: 'Incluye objetivos, materiales, procedimiento, evaluación.',
          icon: '📐',
        },
        {
          title: 'Alineación Pedagógica',
          explanation: 'Asegura que actividad, objetivos y evaluación estén alineados.',
          icon: '🎯',
        },
      ],
      goodExamples: [
        {
          prompt: 'Diseña una sesión académica completa de 120 minutos sobre análisis crítico del discurso mediático para estudiantes universitarios de Comunicación Social (tercer semestre). Incluye: 1) Objetivo de aprendizaje alineado con competencias disciplinares, 2) Marco teórico de referencia (Van Dijk, Fairclough), 3) Corpus de análisis (selección de textos mediáticos contemporáneos), 4) Procedimiento metodológico paso a paso con tiempos, 5) Estrategias de evaluación con rúbrica académica, 6) Referencias bibliográficas. El enfoque debe combinar teoría y práctica analítica.',
          explanation: 'Solicita todos los componentes de una sesión universitaria profesional con nivel académico apropiado y fundamentos teóricos.',
        },
      ],
      badExamples: [
        {
          prompt: 'Dame una actividad sobre medios de comunicación.',
          explanation: 'Falta especificidad en duración, nivel, componentes pedagógicos.',
        },
      ],
      tips: [
        'Pide todos los componentes pedagógicos clave',
        'Especifica duración, nivel y enfoque',
        'Solicita materiales listos para usar',
      ],
      educationalContext: 'Aquí es donde todo se integra: estás usando prompt engineering para crear material docente profesional.',
    },
    exercises: ['12-1', '12-2'],
    estimatedTime: 25,
    unlockRequirement: 11,
  },

  // MÓDULO 5: APLICACIONES PEDAGÓGICAS
  {
    id: 13,
    moduleId: 5,
    title: 'Material Didáctico',
    description: 'Genera material educativo de calidad',
    difficulty: 'advanced',
    objectives: [
      'Crear guías de estudio',
      'Generar ejercicios variados',
      'Desarrollar recursos visuales',
    ],
    theory: {
      introduction: 'Usa la IA como asistente para crear material didáctico profesional que realmente uses con tus estudiantes.',
      mainConcepts: [
        {
          title: 'Material Profesional',
          explanation: 'Solicita contenido listo para imprimir o distribuir.',
          icon: '📄',
        },
        {
          title: 'Variedad de Recursos',
          explanation: 'Guías, ejercicios, evaluaciones, presentaciones.',
          icon: '🎁',
        },
      ],
      goodExamples: [
        {
          prompt: 'Crea una guía de estudio de 2 páginas sobre "Barreras de la Comunicación" para estudiantes universitarios de Comunicación Social. Debe incluir: definiciones claras, 4 tipos principales con ejemplos reales del ámbito profesional, 2 casos de estudio para analizar, y 5 preguntas de reflexión. Formato profesional, listo para imprimir.',
          explanation: 'Especifica formato, contenido, audiencia y uso práctico.',
        },
      ],
      badExamples: [
        {
          prompt: 'Dame información sobre barreras de comunicación.',
          explanation: 'No especifica formato educativo ni aplicación práctica.',
        },
      ],
      tips: [
        'Especifica "listo para usar/imprimir"',
        'Define longitud y formato exacto',
        'Pide elementos pedagógicos concretos',
      ],
      educationalContext: 'Transforma la IA en tu asistente de creación de materiales educativos.',
    },
    exercises: ['13-1', '13-2'],
    estimatedTime: 25,
    unlockRequirement: 12,
  },
  {
    id: 14,
    moduleId: 5,
    title: 'Adaptación a Niveles',
    description: 'Adapta contenido para diferentes audiencias',
    difficulty: 'advanced',
    objectives: [
      'Adaptar complejidad del contenido',
      'Diferenciar para diversos niveles',
      'Crear versiones múltiples',
    ],
    theory: {
      introduction: 'Un mismo concepto puede enseñarse a diferentes niveles. Aprende a pedir a la IA que adapte contenido para distintas audiencias.',
      mainConcepts: [
        {
          title: 'Diferenciación',
          explanation: 'Adapta complejidad, vocabulario y ejemplos según el nivel.',
          icon: '📊',
        },
        {
          title: 'Múltiples Versiones',
          explanation: 'Crea variantes del mismo contenido para diferentes grupos.',
          icon: '🔄',
        },
      ],
      goodExamples: [
        {
          prompt: 'Explica el concepto de "economía política de la comunicación" en tres versiones: 1) Para estudiantes de primer semestre de Comunicación Social, usando lenguaje accesible y ejemplos de concentración mediática contemporánea, 2) Para estudiantes de semestres avanzados (6to-8vo), con marco conceptual y autores clave (Mosco, McChesney), 3) Para estudiantes de posgrado o semilleros de investigación, con profundidad teórica, debates epistemológicos y aplicaciones metodológicas. Cada versión en máximo 200 palabras.',
          explanation: 'Solicita adaptación específica a tres niveles académicos diferentes con profundidad progresiva apropiada.',
        },
      ],
      badExamples: [
        {
          prompt: 'Explica comunicación no verbal para diferentes edades.',
          explanation: 'No especifica niveles, características ni extensión.',
        },
      ],
      tips: [
        'Define claramente cada nivel/audiencia',
        'Especifica cómo debe diferir cada versión',
        'Mantén misma extensión para comparar',
      ],
      educationalContext: 'La diferenciación es clave en educación inclusiva. La IA puede ayudarte a crear versiones adaptadas rápidamente.',
    },
    exercises: ['14-1', '14-2'],
    estimatedTime: 22,
    unlockRequirement: 13,
  },
  {
    id: 15,
    moduleId: 5,
    title: 'Proyecto Final Completo',
    description: 'Diseña un plan de clase completo e integral',
    difficulty: 'advanced',
    objectives: [
      'Integrar todas las técnicas aprendidas',
      'Crear un plan de clase profesional',
      'Demostrar dominio de prompt engineering',
    ],
    theory: {
      introduction: '¡Proyecto final! Vas a crear un plan de clase completo usando todas las técnicas de prompt engineering que has aprendido. Este será un material que podrás usar realmente con tus estudiantes.',
      mainConcepts: [
        {
          title: 'Integración Total',
          explanation: 'Combina claridad, contexto, estructura, creatividad y precisión pedagógica.',
          icon: '🌟',
        },
        {
          title: 'Producto Profesional',
          explanation: 'Genera material educativo completo y de calidad profesional.',
          icon: '🎯',
        },
      ],
      goodExamples: [
        {
          prompt: 'Actúa como una experta en diseño instruccional para Comunicación Social. Diseña un plan de clase completo de 2 horas sobre "Comunicación Efectiva en Entornos Digitales" para estudiantes universitarios de cuarto semestre. Estructura el plan así:\n\n1. Información General: objetivo específico de aprendizaje (redactado en términos de lo que el estudiante podrá hacer), competencias a desarrollar\n\n2. Introducción (15 min): actividad motivadora que conecte con experiencias digitales de los estudiantes\n\n3. Desarrollo (60 min): dividido en 3 segmentos de 20 min cada uno, con actividades variadas (individual, parejas, grupo). Incluye ejemplos reales de comunicación digital (emails, redes sociales, videoconferencias)\n\n4. Práctica (30 min): actividad práctica donde apliquen lo aprendido, con instrucciones paso a paso\n\n5. Cierre (15 min): reflexión y síntesis\n\n6. Evaluación: rúbrica con 4 criterios, cada uno con 3 niveles de desempeño\n\n7. Recursos: lista de materiales necesarios\n\n8. Adaptaciones: sugerencias para estudiantes con diferentes estilos de aprendizaje\n\nUsa lenguaje profesional pero accesible. El plan debe estar listo para implementar.',
          explanation: 'Integra todas las técnicas: rol claro, estructura paso a paso, especificaciones detalladas, formato profesional, contexto educativo completo.',
        },
      ],
      badExamples: [
        {
          prompt: 'Dame un plan de clase sobre comunicación digital.',
          explanation: 'Carece de toda la especificidad y estructura profesional necesaria.',
        },
      ],
      tips: [
        'Usa TODAS las técnicas que has aprendido',
        'Sé extremadamente específico y detallado',
        'Piensa en usabilidad real del material',
        'Incluye todos los componentes pedagógicos',
      ],
      educationalContext: 'Este es el momento de brillar: crea algo que realmente usarás en tu práctica docente.',
    },
    exercises: ['15-1', '15-2'],
    estimatedTime: 45,
    unlockRequirement: 14,
  },
];

// Función helper para obtener un nivel por ID
export const getLevelById = (id: number): Level | undefined => {
  return levels.find(level => level.id === id);
};

// Función helper para obtener niveles de un módulo
export const getLevelsByModule = (moduleId: number): Level[] => {
  return levels.filter(level => level.moduleId === moduleId);
};

// Función helper para obtener módulo por ID
export const getModuleById = (id: number): Module | undefined => {
  return modules.find(module => module.id === id);
};

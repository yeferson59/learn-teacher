import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Play, Copy, RotateCcw, BookOpen, Lightbulb, Zap, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

interface Example {
  id: string;
  title: string;
  category: string;
  prompt: string;
  description: string;
}

const examples: Example[] = [
  {
    id: 'especificidad',
    title: 'Prompt Específico',
    category: 'Básico',
    prompt: 'Actúa como experto en Comunicación Social. Crea un análisis detallado de 3 artículos periodísticos colombianos sobre el proceso de paz (2016-2023). Identifica: 1) Fuentes citadas, 2) Léxico utilizado, 3) Narrativa predominante. Presenta en tabla comparativa.',
    description: 'Ejemplo de prompt con especificidad, contexto y formato claro',
  },
  {
    id: 'chain-of-thought',
    title: 'Chain of Thought',
    category: 'Avanzado',
    prompt: 'Analiza esta campaña publicitaria colombiana paso a paso:\n\n1. Primero, identifica el público objetivo\n2. Luego, analiza los elementos visuales y su significado cultural\n3. Después, evalúa el mensaje y su alineación con valores locales\n4. Finalmente, sugiere mejoras basadas en teorías de persuasión\n\nCampaña: [Descripción aquí]',
    description: 'Guía a la IA paso a paso para razonamiento complejo',
  },
  {
    id: 'few-shot',
    title: 'Few-Shot Learning',
    category: 'Avanzado',
    prompt: 'Crea titulares periodísticos impactantes siguiendo estos ejemplos:\n\nEjemplo 1:\nNoticia: Aumento del desempleo juvenil\nTitular: "Generación sin oportunidades: Desempleo juvenil alcanza cifras alarmantes"\n\nEjemplo 2:\nNoticia: Nueva política ambiental\nTitular: "Revolución verde: Gobierno anuncia plan histórico para salvar ecosistemas"\n\nAhora crea un titular para:\nNoticia: [Tu noticia aquí]',
    description: 'Enseña a la IA con ejemplos antes de la tarea real',
  },
  {
    id: 'rubrica',
    title: 'Diseño de Rúbrica',
    category: 'Docencia',
    prompt: 'Diseña una rúbrica de evaluación para estudiantes de Comunicación Social (7mo semestre) sobre análisis de discurso crítico.\n\nIncluye:\n- 5 criterios (comprensión teórica, aplicación metodológica, análisis contextual, argumentación, escritura académica)\n- 4 niveles (Excelente, Bueno, Suficiente, Insuficiente)\n- Descriptores específicos para cada nivel\n- Ponderación de cada criterio\n- Formato: tabla clara con ejemplos',
    description: 'Prompt estructurado para crear material didáctico',
  },
  {
    id: 'actividad',
    title: 'Actividad Interactiva',
    category: 'Docencia',
    prompt: 'Crea una actividad práctica de 90 minutos para estudiantes universitarios de Comunicación Social sobre "Fake News y Verificación de Hechos".\n\nDebe incluir:\n1. Objetivos de aprendizaje (3)\n2. Materiales necesarios\n3. Desarrollo paso a paso (introducción 15min, actividad grupal 45min, plenaria 30min)\n4. Casos reales colombianos para analizar\n5. Rúbrica de evaluación\n6. Recursos adicionales\n\nContexto: Estudiantes de 5to semestre, experiencia básica en análisis de ecosistemas digitales y verificación de fuentes',
    description: 'Prompt completo para planificación de sesión académica',
  },
];

const techniques = [
  { id: 'especificidad', name: 'Especificidad', icon: '🎯', color: 'from-blue-500 to-cyan-500' },
  { id: 'contexto', name: 'Contexto', icon: '📚', color: 'from-purple-500 to-pink-500' },
  { id: 'ejemplos', name: 'Ejemplos', icon: '💡', color: 'from-yellow-500 to-orange-500' },
  { id: 'pasos', name: 'Pasos', icon: '🪜', color: 'from-green-500 to-emerald-500' },
  { id: 'formato', name: 'Formato', icon: '📋', color: 'from-red-500 to-rose-500' },
];

export function Playground() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedResult, setCopiedResult] = useState(false);

  const analyzePrompt = () => {
    setIsAnalyzing(true);
    setResult('');

    // Simulación de análisis del prompt
    setTimeout(() => {
      const analysis: string[] = [];
      
      analysis.push('📊 **Análisis de tu Prompt:**\n');

      // Análisis de longitud
      if (prompt.length < 50) {
        analysis.push('⚠️ **Especificidad:** Tu prompt es muy corto. Añade más detalles sobre qué esperas exactamente.\n');
      } else if (prompt.length > 500) {
        analysis.push('✅ **Especificidad:** Excelente nivel de detalle.\n');
      } else {
        analysis.push('✓ **Especificidad:** Buen nivel de detalle.\n');
      }

      // Análisis de contexto
      if (prompt.toLowerCase().includes('actúa como') || prompt.toLowerCase().includes('eres un')) {
        analysis.push('✅ **Contexto/Rol:** Has definido un rol específico para la IA.\n');
      } else {
        analysis.push('💡 **Sugerencia:** Define un rol: "Actúa como experto en..."\n');
      }

      // Análisis de estructura
      if (prompt.includes('1.') || prompt.includes('2.') || prompt.includes('-')) {
        analysis.push('✅ **Estructura:** Tu prompt está bien organizado con pasos o listas.\n');
      } else {
        analysis.push('💡 **Sugerencia:** Usa listas numeradas para mayor claridad.\n');
      }

      // Análisis de formato
      if (prompt.toLowerCase().includes('tabla') || prompt.toLowerCase().includes('formato') || prompt.toLowerCase().includes('presenta')) {
        analysis.push('✅ **Formato:** Has especificado cómo quieres el resultado.\n');
      } else {
        analysis.push('💡 **Sugerencia:** Define el formato de salida (tabla, lista, párrafos, etc.)\n');
      }

      // Análisis de contexto educativo
      if (prompt.toLowerCase().includes('estudiantes') || prompt.toLowerCase().includes('universitario') || prompt.toLowerCase().includes('semestre')) {
        analysis.push('✅ **Contexto Educativo:** Incluye información sobre el nivel académico.\n');
      }

      // Análisis de ejemplos
      if (prompt.toLowerCase().includes('ejemplo') || prompt.includes('Ejemplo')) {
        analysis.push('✅ **Few-Shot:** Estás usando ejemplos para guiar la IA.\n');
      }

      analysis.push('\n🎯 **Puntuación General:** ');
      const score = Math.min(100, Math.floor((analysis.filter(a => a.includes('✅')).length / 6) * 100) + 20);
      analysis.push(`${score}/100\n\n`);

      if (score >= 80) {
        analysis.push('🌟 ¡Excelente prompt! Está bien estructurado y específico.\n');
      } else if (score >= 60) {
        analysis.push('👍 Buen prompt, pero puede mejorar. Revisa las sugerencias.\n');
      } else {
        analysis.push('📚 Este prompt necesita más trabajo. Añade contexto, estructura y especificidad.\n');
      }

      analysis.push('\n---\n\n**Prompt Mejorado:**\n\n');
      
      // Generar versión mejorada
      let improved = prompt;
      
      if (!prompt.toLowerCase().includes('actúa como')) {
        improved = 'Actúa como experto en Comunicación Social y educación universitaria. ' + improved;
      }
      
      if (!prompt.includes('1.') && !prompt.includes('-')) {
        improved += '\n\nPresenta tu respuesta en pasos claros:\n1. [Primer punto]\n2. [Segundo punto]\n3. [Conclusión]';
      }

      analysis.push(improved);

      setResult(analysis.join(''));
      setIsAnalyzing(false);
      toast.success('Análisis completado');
    }, 1500);
  };

  const loadExample = (example: Example) => {
    setPrompt(example.prompt);
    setResult('');
    toast.success(`Ejemplo cargado: ${example.title}`);
  };

  const copyToClipboard = async (text: string, type: 'prompt' | 'result') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'prompt') {
        setCopiedPrompt(true);
        setTimeout(() => setCopiedPrompt(false), 2000);
      } else {
        setCopiedResult(true);
        setTimeout(() => setCopiedResult(false), 2000);
      }
      toast.success('Copiado al portapapeles');
    } catch (error) {
      toast.error('Error al copiar');
    }
  };

  const resetPlayground = () => {
    setPrompt('');
    setResult('');
    toast.info('Playground reiniciado');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="h-8 w-8 text-accent" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Playground Interactivo
          </h1>
          <motion.div
            animate={{ rotate: [0, -360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <Zap className="h-8 w-8 text-secondary" />
          </motion.div>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Experimenta, prueba y perfecciona tus prompts en tiempo real. Aprende con ejemplos y análisis instantáneo.
        </p>
      </motion.div>

      {/* Técnicas rápidas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
          <Lightbulb className="h-4 w-4" />
          Técnicas para aplicar
        </h3>
        <div className="flex flex-wrap gap-2">
          {techniques.map((tech) => (
            <Badge
              key={tech.id}
              variant="secondary"
              className="cursor-help hover:scale-105 transition-transform"
              title={`Usa ${tech.name} en tu prompt`}
            >
              <span className="mr-1">{tech.icon}</span>
              {tech.name}
            </Badge>
          ))}
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Área principal de trabajo */}
        <div className="lg:col-span-2 space-y-6">
          {/* Editor de Prompt */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      Tu Prompt
                    </CardTitle>
                    <CardDescription>
                      Escribe tu prompt aquí y analízalo
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(prompt, 'prompt')}
                      disabled={!prompt}
                    >
                      {copiedPrompt ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={resetPlayground}
                    >
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ej: Actúa como experto en Comunicación Social. Crea un análisis detallado de..."
                  className="min-h-[300px] font-mono text-sm"
                />
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {prompt.length} caracteres
                  </span>
                  <Button
                    onClick={analyzePrompt}
                    disabled={!prompt || isAnalyzing}
                    className="gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Play className="h-4 w-4" />
                        </motion.div>
                        Analizando...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        Analizar Prompt
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Resultado del análisis */}
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-primary/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-accent" />
                      Análisis y Sugerencias
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(result, 'result')}
                    >
                      {copiedResult ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed bg-muted/50 p-4 rounded-lg">
                      {result}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>

        {/* Sidebar con ejemplos */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-1"
        >
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="text-lg">Ejemplos de Prompts</CardTitle>
              <CardDescription>
                Carga ejemplos para aprender
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="todos" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="todos">Todos</TabsTrigger>
                  <TabsTrigger value="basico">Básico</TabsTrigger>
                  <TabsTrigger value="avanzado">Pro</TabsTrigger>
                </TabsList>
                
                <TabsContent value="todos" className="space-y-3 mt-4">
                  {examples.map((example) => (
                    <Card
                      key={example.id}
                      className="cursor-pointer hover:border-primary/50 transition-all hover:shadow-lg"
                      onClick={() => loadExample(example)}
                    >
                      <CardHeader className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <CardTitle className="text-sm mb-1">
                              {example.title}
                            </CardTitle>
                            <CardDescription className="text-xs">
                              {example.description}
                            </CardDescription>
                          </div>
                          <Badge variant="outline" className="text-xs shrink-0">
                            {example.category}
                          </Badge>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="basico" className="space-y-3 mt-4">
                  {examples
                    .filter((e) => e.category === 'Básico' || e.category === 'Docencia')
                    .map((example) => (
                      <Card
                        key={example.id}
                        className="cursor-pointer hover:border-primary/50 transition-all hover:shadow-lg"
                        onClick={() => loadExample(example)}
                      >
                        <CardHeader className="p-4">
                          <CardTitle className="text-sm mb-1">
                            {example.title}
                          </CardTitle>
                          <CardDescription className="text-xs">
                            {example.description}
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    ))}
                </TabsContent>

                <TabsContent value="avanzado" className="space-y-3 mt-4">
                  {examples
                    .filter((e) => e.category === 'Avanzado')
                    .map((example) => (
                      <Card
                        key={example.id}
                        className="cursor-pointer hover:border-primary/50 transition-all hover:shadow-lg"
                        onClick={() => loadExample(example)}
                      >
                        <CardHeader className="p-4">
                          <CardTitle className="text-sm mb-1">
                            {example.title}
                          </CardTitle>
                          <CardDescription className="text-xs">
                            {example.description}
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Tips al final */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8"
      >
        <Card className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-accent" />
              Tips para Prompts Efectivos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid md:grid-cols-2 gap-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Sé específico:</strong> Detalla exactamente qué necesitas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">•</span>
                <span><strong>Define el rol:</strong> "Actúa como experto en..."</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Usa ejemplos:</strong> Muestra lo que esperas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span><strong>Estructura en pasos:</strong> Facilita el seguimiento</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary font-bold">•</span>
                <span><strong>Define el formato:</strong> Tabla, lista, párrafos...</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">•</span>
                <span><strong>Contexto académico:</strong> Nivel, semestre, objetivos</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

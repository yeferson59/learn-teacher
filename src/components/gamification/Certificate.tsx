import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Award, Star, Sparkles, Trophy, Zap, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';

interface CertificateProps {
  userName: string;
  completionDate: Date;
  totalStars: number;
  badges: number;
  onClose?: () => void;
}

export function Certificate({
  userName,
  completionDate,
  totalStars,
  badges,
  onClose,
}: CertificateProps) {
  const certificateRef = useRef<HTMLDivElement>(null);
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  // Generar confetti al montar
  useEffect(() => {
    const particles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setConfetti(particles);
  }, []);

  const handleDownload = async () => {
    if (!certificateRef.current) return;

    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2, // Calidad alta pero no excesiva
        logging: false,
        useCORS: true,
        allowTaint: false,
        foreignObjectRendering: false,
      });

      const link = document.createElement('a');
      link.download = `certificado-prompt-teacher-${userName.replace(/\s+/g, '-').toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
      
      toast.success('¡Certificado descargado exitosamente!');
    } catch (error) {
      console.error('Error al generar certificado:', error);
      toast.error('Hubo un error al generar el certificado. Por favor intenta de nuevo.');
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      {/* Confetti animado de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {confetti.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ y: -20, opacity: 0 }}
            animate={{
              y: ['0vh', '100vh'],
              opacity: [0, 1, 1, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: `${particle.x}%` }}
            className="absolute"
          >
            <div className="w-2 h-2 rounded-full bg-gradient-to-br from-primary via-secondary to-accent" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="w-full max-w-4xl relative z-10 my-8"
      >
        <Card className="p-4 md:p-6 shadow-2xl bg-background/95 backdrop-blur">
          {/* Certificado para descargar */}
          <div
            ref={certificateRef}
            className="relative overflow-hidden p-6 md:p-10 rounded-2xl mb-4"
            style={{
              background: 'linear-gradient(135deg, #1e1b4b 0%, #1a1625 50%, #1e1b4b 100%)',
            }}
          >
            {/* Patrón decorativo de fondo */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-5 left-5 w-24 h-24 rounded-full bg-primary/20 blur-2xl" />
              <div className="absolute top-10 right-10 w-28 h-28 rounded-full bg-secondary/20 blur-2xl" />
              <div className="absolute bottom-5 left-1/3 w-24 h-24 rounded-full bg-accent/20 blur-2xl" />
            </div>

            {/* Borde decorativo animado */}
            <div className="absolute inset-0 rounded-2xl border-4 border-transparent"
              style={{
                background: 'linear-gradient(135deg, oklch(0.55 0.28 245), oklch(0.70 0.25 290), oklch(0.72 0.22 40)) border-box',
                WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />

            {/* Contenido del certificado */}
            <div className="relative z-10">
              {/* Decoración superior con iconos */}
              <div className="flex items-center justify-center gap-3 mb-4">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Trophy className="h-12 w-12 md:h-16 md:w-16 text-primary" />
                </motion.div>
                <motion.div
                  animate={{ rotate: [0, -360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <Zap className="h-5 w-5 md:h-6 md:w-6 text-secondary" />
                </motion.div>
              </div>

              {/* Título con gradiente */}
              <div className="text-center mb-3">
                <h1 
                  className="text-3xl md:text-4xl lg:text-5xl font-black mb-2"
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  ¡CERTIFICADO DE MAESTRÍA!
                </h1>
                <div className="flex items-center justify-center gap-2">
                  <div className="h-1 w-16 md:w-20 rounded-full bg-gradient-to-r from-primary via-secondary to-accent" />
                  <Star className="h-4 w-4 md:h-5 md:w-5 text-accent fill-accent animate-pulse" />
                  <div className="h-1 w-16 md:w-20 rounded-full bg-gradient-to-l from-primary via-secondary to-accent" />
                </div>
              </div>

              {/* Contenido principal */}
              <div className="text-center space-y-4 my-6">
                <p className="text-sm md:text-base font-medium text-white/90">
                  Se otorga este certificado de excelencia a
                </p>

                <motion.div
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <h2 
                    className="text-4xl md:text-5xl lg:text-6xl font-black py-3 px-4 rounded-xl inline-block"
                    style={{
                      background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {userName}
                  </h2>
                </motion.div>

                <div className="max-w-2xl mx-auto bg-black/20 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                  <p className="text-sm md:text-base text-white/95 leading-relaxed">
                    Por haber completado con <span className="text-accent font-bold">excelencia</span> el programa intensivo de{' '}
                    <span className="font-bold text-primary">
                      Prompt Engineering para Docentes Universitarios
                    </span>
                    , demostrando <span className="text-secondary font-bold">maestría</span> en técnicas avanzadas de Inteligencia Artificial aplicadas a la educación superior y la{' '}
                    <span className="font-semibold text-white">Comunicación Social</span>.
                  </p>
                </div>

                {/* Estadísticas gamificadas */}
                <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 pt-4">
                  <motion.div 
                    className="text-center bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur px-4 md:px-6 py-3 md:py-4 rounded-xl border-2 border-yellow-500/30"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Star className="h-5 w-5 md:h-6 md:w-6 text-yellow-400 fill-yellow-400" />
                      <span className="text-3xl md:text-4xl font-black text-yellow-400">
                        {totalStars}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-yellow-200 uppercase tracking-wide">
                      Estrellas
                    </p>
                  </motion.div>

                  <motion.div 
                    className="text-center bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur px-4 md:px-6 py-3 md:py-4 rounded-xl border-2 border-purple-500/30"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Award className="h-5 w-5 md:h-6 md:w-6 text-purple-400" />
                      <span className="text-3xl md:text-4xl font-black text-purple-400">
                        {badges}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-purple-200 uppercase tracking-wide">
                      Badges
                    </p>
                  </motion.div>

                  <motion.div 
                    className="text-center bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur px-4 md:px-6 py-3 md:py-4 rounded-xl border-2 border-blue-500/30"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Trophy className="h-5 w-5 md:h-6 md:w-6 text-blue-400" />
                      <span className="text-3xl md:text-4xl font-black text-blue-400">
                        15
                      </span>
                    </div>
                    <p className="text-xs font-bold text-blue-200 uppercase tracking-wide">
                      Niveles
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Información de firma */}
              <div className="border-t-2 border-white/20 pt-4 md:pt-6 mt-6">
                <div className="grid grid-cols-3 gap-2 md:gap-4 items-end">
                  <div className="text-left">
                    <p className="text-xs text-white/60 mb-1 uppercase tracking-wide">Fecha</p>
                    <p className="text-xs md:text-sm font-bold text-white">
                      {formatDate(completionDate)}
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="mb-2">
                      <div className="h-0.5 w-32 md:w-48 bg-gradient-to-r from-transparent via-white/40 to-transparent mx-auto" />
                    </div>
                    <p className="text-sm md:text-lg font-black text-white mb-0.5">Prompt Teacher</p>
                    <p className="text-xs text-white/70 uppercase tracking-wider">
                      Plataforma IA
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-white/60 mb-1 uppercase tracking-wide">Nivel</p>
                    <p className="text-xs md:text-sm font-black bg-gradient-to-r from-accent to-yellow-400 bg-clip-text text-transparent">
                      🏆 MAESTRO
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer decorativo */}
              <div className="text-center mt-4 md:mt-6 pt-3 md:pt-4 border-t border-white/10">
                <div className="flex items-center justify-center gap-2 text-white/50 text-xs">
                  <Sparkles className="h-3 w-3" />
                  <span className="uppercase tracking-wider font-semibold">
                    15 Niveles • Prompt Engineering
                  </span>
                  <Sparkles className="h-3 w-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={handleDownload} 
                size="lg" 
                className="gap-2 bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-2xl hover:shadow-primary/50 font-bold px-6 py-5 w-full sm:w-auto"
              >
                <Download className="h-5 w-5" />
                Descargar Certificado
              </Button>
            </motion.div>

            {onClose && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button onClick={onClose} variant="outline" size="lg" className="px-6 py-5 w-full sm:w-auto">
                  Cerrar
                </Button>
              </motion.div>
            )}
          </div>

          {/* Nota informativa */}
          <div className="text-center mt-4 space-y-1">
            <p className="text-xs md:text-sm text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
              <Sparkles className="h-3 w-3 md:h-4 md:w-4 text-accent" />
              <span>Certificado en PNG de alta calidad</span>
              <Sparkles className="h-3 w-3 md:h-4 md:w-4 text-accent" />
            </p>
            <p className="text-xs text-muted-foreground/70">
              ¡Compártelo en tus redes y celebra tu logro! 🎉
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}

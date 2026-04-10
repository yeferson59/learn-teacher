import { useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import { Star, Trophy, ArrowRight, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Certificate } from '@/components/gamification/Certificate';
import { useProgress } from '@/contexts';

interface LevelCompleteProps {
  levelId: number;
  score: number;
  stars: number;
  isNewRecord?: boolean;
}

export function LevelComplete({ levelId, score, stars, isNewRecord }: LevelCompleteProps) {
  const navigate = useNavigate();
  const { progress } = useProgress();
  const [showConfetti, setShowConfetti] = useState(true);
  const [showCertificate, setShowCertificate] = useState(false);
  
  const isLastLevel = levelId === 15;

  useEffect(() => {
    // Detener confetti después de 5 segundos
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const getMessage = () => {
    if (isLastLevel && stars >= 1) {
      return {
        title: '🎓 ¡Felicitaciones!',
        message: '¡Has completado todos los niveles del curso! Eres ahora un Maestro en Prompt Engineering.',
        emoji: '🎉',
      };
    } else if (stars === 3) {
      return {
        title: '¡Excelente Trabajo!',
        message: 'Has dominado este nivel completamente. ¡Eres increíble!',
        emoji: '🌟',
      };
    } else if (stars === 2) {
      return {
        title: '¡Muy Bien!',
        message: 'Tienes un buen entendimiento. ¡Sigue así!',
        emoji: '⭐',
      };
    } else if (stars === 1) {
      return {
        title: '¡Buen Esfuerzo!',
        message: 'Has pasado el nivel. Puedes reintentar para mejorar.',
        emoji: '✨',
      };
    } else {
      return {
        title: 'Sigue Intentando',
        message: 'No te rindas. Revisa el contenido y vuelve a intentarlo.',
        emoji: '💪',
      };
    }
  };

  const { title, message, emoji } = getMessage();

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      {showConfetti && stars >= 2 && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={stars === 3 ? 500 : 200}
        />
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        <Card className="max-w-md w-full p-8 text-center space-y-6">
          {/* Emoji grande */}
          <motion.div
            className="text-6xl"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            {emoji}
          </motion.div>

          {/* Título */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold mb-2">{title}</h2>
            <p className="text-muted-foreground">{message}</p>
          </motion.div>

          {/* Puntuación */}
          <div className="space-y-4">
            <motion.div
              className="flex items-center justify-center gap-2"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Trophy className="h-6 w-6 text-yellow-500" />
              <span className="text-3xl font-bold">{score}%</span>
            </motion.div>

            {/* Estrellas */}
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    delay: 0.5 + i * 0.1,
                    type: 'spring',
                    stiffness: 200,
                  }}
                >
                  <Star
                    className={`h-12 w-12 ${
                      i <= stars
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </motion.div>
              ))}
            </div>

            {isNewRecord && (
              <motion.div
                className="rounded-lg bg-primary/10 p-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <p className="text-sm font-semibold text-primary">
                  🎉 ¡Nuevo récord personal!
                </p>
              </motion.div>
            )}
          </div>

          {/* Botones */}
          <motion.div
            className="flex flex-col gap-2 pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {/* Botón de Certificado (solo nivel 15) */}
            {isLastLevel && stars >= 1 && progress && (
              <Button
                size="lg"
                onClick={() => setShowCertificate(true)}
                className="w-full gap-2"
                variant="default"
              >
                <Award className="h-5 w-5" />
                Ver Mi Certificado
              </Button>
            )}

            {/* Botón siguiente nivel (si no es el último) */}
            {!isLastLevel && (
              <Button
                size="lg"
                onClick={() => navigate(`/level/${levelId + 1}`)}
                disabled={stars === 0}
                className="w-full"
              >
                Siguiente Nivel <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
            
            {stars < 3 && stars > 0 && (
              <Button
                variant="outline"
                onClick={() => window.location.reload()}
                className="w-full"
              >
                Reintentar para Mejorar
              </Button>
            )}

            {stars === 0 && (
              <Button
                variant="outline"
                onClick={() => window.location.reload()}
                className="w-full"
              >
                Intentar de Nuevo
              </Button>
            )}

            <Button
              variant="ghost"
              onClick={() => navigate(isLastLevel ? '/dashboard' : '/levels')}
              className="w-full"
            >
              {isLastLevel ? 'Ir al Dashboard' : 'Volver a Niveles'}
            </Button>
          </motion.div>
        </Card>
      </motion.div>

      {/* Modal del Certificado */}
      {showCertificate && progress && (
        <Certificate
          userName={progress.profile.name}
          completionDate={new Date()}
          totalStars={progress.stats.totalStars}
          badges={progress.badges.length}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
}

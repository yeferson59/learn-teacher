import { Lock, Star, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { Level, LevelProgress } from '@/types';
import { motion } from 'framer-motion';

interface LevelCardProps {
  level: Level;
  progress?: LevelProgress;
  isUnlocked: boolean;
  onClick?: () => void;
}

export function LevelCard({ level, progress, isUnlocked, onClick }: LevelCardProps) {
  const stars = progress?.stars || 0;
  const isCompleted = progress?.status === 'completed';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: isUnlocked ? 1.05 : 1, transition: { duration: 0.2 } }}
      whileTap={{ scale: isUnlocked ? 0.98 : 1 }}
    >
      <Card
        className={`relative cursor-pointer transition-all ${
          !isUnlocked ? 'opacity-50 cursor-not-allowed' : ''
        } ${isCompleted ? 'border-green-500' : ''}`}
        onClick={isUnlocked ? onClick : undefined}
      >
        {/* Badge de completitud */}
        {isCompleted && (
          <motion.div
            className="absolute -right-2 -top-2 z-10"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <CheckCircle className="h-6 w-6 text-green-500 bg-background rounded-full" />
          </motion.div>
        )}

        {/* Badge de bloqueado */}
        {!isUnlocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-lg z-10">
            <Lock className="h-8 w-8 text-muted-foreground" />
          </div>
        )}

      <div className="p-6">
        {/* Número de nivel */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-primary">Nivel {level.id}</span>
          <span className="text-xs text-muted-foreground">{level.estimatedTime} min</span>
        </div>

        {/* Título */}
        <h3 className="text-lg font-bold mb-2">{level.title}</h3>

        {/* Descripción */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {level.description}
        </p>

        {/* Estrellas */}
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i <= stars
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Badge de dificultad */}
        <div className="mt-4">
          <span
            className={`inline-block px-2 py-1 text-xs rounded-full ${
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
      </div>
    </Card>
    </motion.div>
  );
}

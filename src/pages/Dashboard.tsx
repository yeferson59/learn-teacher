import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgress } from '@/contexts';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BadgeDisplay } from '@/components/gamification';
import { StarRating } from '@/components/gamification';
import { Certificate } from '@/components/gamification/Certificate';
import { badges, getBadgeProgress } from '@/data/badges';
import { Trophy, Star, Clock, TrendingUp, Target, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Dashboard() {
  const navigate = useNavigate();
  const { progress } = useProgress();
  const [showCertificate, setShowCertificate] = useState(false);

  if (!progress || !progress.profile.name) {
    navigate('/');
    return null;
  }

  const totalLevels = 15;
  const completedPercentage = (progress.stats.totalLevelsCompleted / totalLevels) * 100;
  const badgesWithProgress = badges.map((badge) => ({
    ...badge,
    progress: getBadgeProgress(badge.id, progress),
  }));

  // Encontrar siguiente nivel disponible
  const nextLevel = Object.values(progress.levels)
    .filter((l: any) => l.status === 'unlocked' || l.status === 'in_progress')
    .sort((a: any, b: any) => a.levelId - b.levelId)[0];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">
          ¡Hola, {progress.profile.name}! 👋
        </h1>
        <p className="text-muted-foreground">
          Aquí está tu progreso de aprendizaje en Prompt Engineering
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Trophy className="h-8 w-8 text-yellow-500" />
            <span className="text-3xl font-bold">{progress.stats.totalStars}</span>
          </div>
          <p className="text-sm text-muted-foreground">Estrellas Ganadas</p>
          <p className="text-xs text-muted-foreground mt-1">de {totalLevels * 3} posibles</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Star className="h-8 w-8 text-blue-500" />
            <span className="text-3xl font-bold">{progress.stats.totalLevelsCompleted}</span>
          </div>
          <p className="text-sm text-muted-foreground">Niveles Completados</p>
          <p className="text-xs text-muted-foreground mt-1">de {totalLevels} totales</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Clock className="h-8 w-8 text-green-500" />
            <span className="text-3xl font-bold">{progress.stats.totalTimeSpent}</span>
          </div>
          <p className="text-sm text-muted-foreground">Minutos de Práctica</p>
          <p className="text-xs text-muted-foreground mt-1">tiempo invertido</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="h-8 w-8 text-purple-500" />
            <span className="text-3xl font-bold">{Math.round(progress.stats.averageScore)}%</span>
          </div>
          <p className="text-sm text-muted-foreground">Promedio General</p>
          <p className="text-xs text-muted-foreground mt-1">puntuación media</p>
        </Card>
      </div>

      {/* Progreso General */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Tu Progreso</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Niveles completados</span>
              <span className="font-semibold">{progress.stats.totalLevelsCompleted}/{totalLevels}</span>
            </div>
            <Progress value={completedPercentage} className="h-3" />
            <p className="text-sm text-muted-foreground">
              {completedPercentage.toFixed(0)}% del camino completado
            </p>
          </div>

          {nextLevel && (
            <div className="flex items-center gap-4 pt-4 border-t">
              <Target className="h-10 w-10 text-primary" />
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Siguiente nivel</p>
                <p className="font-semibold">Nivel {(nextLevel as any).levelId}</p>
              </div>
              <Button onClick={() => navigate(`/level/${(nextLevel as any).levelId}`)}>
                Continuar
              </Button>
            </div>
          )}

          {progress.stats.totalLevelsCompleted === totalLevels && (
            <div className="text-center py-6 space-y-4">
              <div className="text-5xl">🎉</div>
              <h3 className="text-xl font-bold">¡Felicitaciones!</h3>
              <p className="text-muted-foreground">Has completado todos los niveles</p>
              <Button 
                onClick={() => setShowCertificate(true)}
                className="gap-2 mt-4"
                size="lg"
              >
                <Award className="h-5 w-5" />
                Ver Certificado
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Badges */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Tus Logros</h2>
        <BadgeDisplay badges={badgesWithProgress} userBadges={progress.badges} />
        <p className="text-sm text-muted-foreground mt-4 text-center">
          {progress.badges.length} de {badges.length} badges desbloqueados
        </p>
      </div>

      {/* Últimos Niveles */}
      {progress.stats.totalLevelsCompleted > 0 && (
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Niveles Recientes</h2>
          <div className="space-y-3">
            {Object.values(progress.levels)
              .filter((l: any) => l.status === 'completed')
              .sort((a: any, b: any) => 
                new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime()
              )
              .slice(0, 5)
              .map((level: any) => (
                <div
                  key={level.levelId}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent cursor-pointer"
                  onClick={() => navigate(`/level/${level.levelId}`)}
                >
                  <div className="flex-1">
                    <p className="font-medium">Nivel {level.levelId}</p>
                    <p className="text-sm text-muted-foreground">
                      {level.score}% • {level.timeSpent} min • {level.attempts} {level.attempts === 1 ? 'intento' : 'intentos'}
                    </p>
                  </div>
                  <StarRating stars={level.stars} size="sm" />
                </div>
              ))}
          </div>
        </Card>
      )}

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Acciones Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button variant="outline" onClick={() => navigate('/levels')} className="h-auto py-4">
            <div className="text-center w-full">
              <div className="text-2xl mb-2">📚</div>
              <div className="font-semibold">Ver Todos los Niveles</div>
            </div>
          </Button>
          
          {progress.stats.totalLevelsCompleted > 0 && (
            <Button variant="outline" onClick={() => {
              const firstIncomplete = Object.values(progress.levels)
                .filter((l: any) => l.stars < 3)
                .sort((a: any, b: any) => a.levelId - b.levelId)[0];
              if (firstIncomplete) {
                navigate(`/level/${(firstIncomplete as any).levelId}`);
              }
            }} className="h-auto py-4">
              <div className="text-center w-full">
                <div className="text-2xl mb-2">⭐</div>
                <div className="font-semibold">Mejorar Puntuaciones</div>
              </div>
            </Button>
          )}

          {progress.stats.totalLevelsCompleted === totalLevels ? (
            <Button variant="outline" onClick={() => setShowCertificate(true)} className="h-auto py-4">
              <div className="text-center w-full">
                <div className="text-2xl mb-2">🎓</div>
                <div className="font-semibold">Ver Certificado</div>
              </div>
            </Button>
          ) : (
            <Button variant="outline" onClick={() => window.location.reload()} className="h-auto py-4">
              <div className="text-center w-full">
                <div className="text-2xl mb-2">🔄</div>
                <div className="font-semibold">Actualizar Dashboard</div>
              </div>
            </Button>
          )}
        </div>
      </Card>

      {/* Certificado Modal */}
      {showCertificate && progress && (
        <Certificate
          userName={progress.profile.name}
          completionDate={
            progress.levels[totalLevels]?.completedAt || new Date()
          }
          totalStars={progress.stats.totalStars}
          badges={progress.badges.length}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
}

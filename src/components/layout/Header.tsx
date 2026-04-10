import { Link } from 'react-router-dom';
import { BookOpen, Settings, Trophy, Sparkles } from 'lucide-react';
import { useProgress } from '@/contexts';
import { Progress } from '@/components/ui/progress';

export function Header() {
  const { progress } = useProgress();

  const totalLevels = 15;
  const completedLevels = progress?.stats.totalLevelsCompleted || 0;
  const progressPercentage = (completedLevels / totalLevels) * 100;

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo y Título */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <BookOpen className="h-6 w-6 text-primary" />
          <span>Prompt Teacher</span>
        </Link>

        {/* Progreso Global */}
        {progress && progress.profile.name && (
          <div className="hidden md:flex items-center gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Progreso:</span>
                <span className="font-semibold">{completedLevels}/{totalLevels}</span>
              </div>
              <Progress value={progressPercentage} className="h-2 w-32" />
            </div>
            
            <div className="flex items-center gap-1 text-sm">
              <Trophy className="h-4 w-4 text-yellow-500" />
              <span className="font-semibold">{progress.stats.totalStars}</span>
            </div>
          </div>
        )}

        {/* Navegación */}
        <nav className="flex items-center gap-2">
          {progress && progress.profile.name && (
            <>
              <Link
                to="/dashboard"
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
              >
                Dashboard
              </Link>
              <Link
                to="/levels"
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent"
              >
                Niveles
              </Link>
              <Link
                to="/playground"
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent flex items-center gap-1 bg-gradient-to-r from-primary/10 to-secondary/10"
              >
                <Sparkles className="h-4 w-4" />
                Playground
              </Link>
            </>
          )}
          <button className="rounded-md p-2 hover:bg-accent">
            <Settings className="h-5 w-5" />
          </button>
        </nav>
      </div>
    </header>
  );
}

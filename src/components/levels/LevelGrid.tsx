import { useNavigate } from 'react-router-dom';
import { LevelCard } from './LevelCard';
import { modules } from '@/data/levels';
import { useProgress } from '@/contexts';
import { getLevelsByModule } from '@/data/levels';

export function LevelGrid() {
  const navigate = useNavigate();
  const { progress, isLevelUnlocked } = useProgress();

  return (
    <div className="space-y-12">
      {modules.map((module) => {
        const moduleLevels = getLevelsByModule(module.id);
        
        return (
          <div key={module.id} className="space-y-4">
            {/* Header del módulo */}
            <div className="flex items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-lg text-2xl"
                style={{ backgroundColor: `${module.color}20` }}
              >
                {module.icon}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{module.title}</h2>
                <p className="text-sm text-muted-foreground">{module.description}</p>
              </div>
            </div>

            {/* Grid de niveles */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {moduleLevels.map((level) => {
                const levelProgress = progress?.levels[level.id];
                const unlocked = isLevelUnlocked(level.id);

                return (
                  <LevelCard
                    key={level.id}
                    level={level}
                    progress={levelProgress}
                    isUnlocked={unlocked}
                    onClick={() => navigate(`/level/${level.id}`)}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

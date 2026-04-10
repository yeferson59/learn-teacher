import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Badge } from '@/types';
import { Lock } from 'lucide-react';

interface BadgeDisplayProps {
  badges: Badge[];
  userBadges: Badge[];
}

export function BadgeDisplay({ badges, userBadges }: BadgeDisplayProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {badges.map((badge) => {
        const earned = userBadges.find(b => b.id === badge.id);
        const hasProgress = badge.progress !== undefined;

        return (
          <Card
            key={badge.id}
            className={`p-4 text-center ${
              earned ? 'border-yellow-400 bg-yellow-50' : 'opacity-60'
            }`}
          >
            <div className="text-4xl mb-2">{earned ? badge.icon : <Lock className="h-10 w-10 mx-auto text-muted-foreground" />}</div>
            <h4 className="font-semibold text-sm">{badge.name}</h4>
            <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
            
            {!earned && hasProgress && (
              <div className="mt-3">
                <Progress value={badge.progress} className="h-1" />
                <p className="text-xs text-muted-foreground mt-1">
                  {Math.round(badge.progress!)}%
                </p>
              </div>
            )}
            
            {earned?.earnedAt && (
              <p className="text-xs text-green-600 mt-2">
                ✓ Desbloqueado
              </p>
            )}
          </Card>
        );
      })}
    </div>
  );
}

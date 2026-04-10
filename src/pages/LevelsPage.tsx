import { LevelGrid } from '@/components/levels';

export function LevelsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Tus Niveles</h1>
      </div>
      <LevelGrid />
    </div>
  );
}

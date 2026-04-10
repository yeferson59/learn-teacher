import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgress } from '@/contexts';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tutorial } from '@/components/shared';

export function ProfileSetup() {
  const navigate = useNavigate();
  const { createProfile } = useProgress();
  const [name, setName] = useState('');
  const [teachingArea, setTeachingArea] = useState('');
  const [showTutorial, setShowTutorial] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      createProfile({
        name: name.trim(),
        teachingArea: teachingArea.trim() || undefined,
        createdAt: new Date(),
        lastActiveAt: new Date(),
      });
      // Mostrar tutorial en lugar de ir directamente a niveles
      setShowTutorial(true);
    }
  };

  const handleTutorialComplete = () => {
    // Guardar que vio el tutorial
    localStorage.setItem('prompt-teacher-tutorial-seen', 'true');
    navigate('/levels');
  };

  const handleSkipTutorial = () => {
    localStorage.setItem('prompt-teacher-tutorial-seen', 'true');
    navigate('/levels');
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full p-8">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">👋</div>
            <h2 className="text-2xl font-bold mb-2">¡Bienvenida!</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre *</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="area">Área de Enseñanza (opcional)</Label>
              <Input
                id="area"
                type="text"
                value={teachingArea}
                onChange={(e) => setTeachingArea(e.target.value)}
                placeholder="Ej: Comunicación Social, Comunicación Digital, Narrativas Transmedia"
              />
            </div>
            <Button type="submit" className="w-full" size="lg">
              Continuar
            </Button>
          </form>
        </Card>
      </div>

      {/* Tutorial modal */}
      {showTutorial && (
        <Tutorial
          onComplete={handleTutorialComplete}
          onSkip={handleSkipTutorial}
        />
      )}
    </>
  );
}

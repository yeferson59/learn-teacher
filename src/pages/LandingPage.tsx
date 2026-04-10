import { useNavigate } from 'react-router-dom';
import { useProgress } from '@/contexts';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Sparkles, BookOpen, Target, Award, Zap, Rocket, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export function LandingPage() {
  const navigate = useNavigate();
  const { progress } = useProgress();

  const handleStart = () => {
    if (progress?.profile.name) {
      navigate('/levels');
    } else {
      navigate('/profile-setup');
    }
  };

  const features = [
    {
      icon: Rocket,
      title: '15 Niveles Épicos',
      description: 'Una aventura de aprendizaje progresiva desde principiante hasta maestro',
      color: 'from-chart-1 to-primary',
      iconColor: 'text-primary'
    },
    {
      icon: Zap,
      title: 'IA en Tiempo Real',
      description: 'Practica con inteligencia artificial que te da feedback instantáneo',
      color: 'from-chart-2 to-accent',
      iconColor: 'text-chart-2'
    },
    {
      icon: Award,
      title: 'Logros & Certificado',
      description: 'Gana badges, estrellas y obtén tu certificado al completar la aventura',
      color: 'from-chart-3 to-chart-5',
      iconColor: 'text-chart-3'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background via-50% to-chart-3/10 overflow-hidden relative">
      {/* Elementos decorativos flotantes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 text-4xl opacity-20"
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute top-40 right-20 text-5xl opacity-20"
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          🚀
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-1/4 text-4xl opacity-20"
          animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          💡
        </motion.div>
        <motion.div
          className="absolute bottom-32 right-1/3 text-3xl opacity-20"
          animate={{ y: [0, 15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          ⭐
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Hero Section */}
        <motion.div 
          className="text-center max-w-4xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary via-chart-3 to-chart-5 mb-6 shadow-2xl"
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-6xl">🎓</span>
          </motion.div>
          
          <motion.h1 
            className="text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-chart-3 to-chart-5 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Prompt Teacher
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-3xl font-semibold text-foreground mb-3 flex items-center justify-center gap-2">
              <Sparkles className="h-8 w-8 text-accent" />
              Tu Aventura de Aprendizaje
              <Sparkles className="h-8 w-8 text-accent" />
            </p>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Domina el Prompt Engineering de forma <span className="font-bold text-primary">divertida</span> e <span className="font-bold text-chart-3">interactiva</span>
              <br />
              <span className="text-lg">Para Docentes Universitarios de Comunicación Social</span>
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button 
              size="lg" 
              onClick={handleStart} 
              className="px-12 py-7 text-xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 bg-gradient-to-r from-primary to-chart-3 hover:from-primary hover:to-accent relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></span>
              <Rocket className="mr-3 h-6 w-6" />
              {progress?.profile.name ? '¡Continuar Aventura!' : '🚀 ¡Comenzar Ahora!'}
              <Star className="ml-3 h-6 w-6" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Features Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
            >
              <Card className="p-8 text-center hover:shadow-2xl transition-all duration-300 bg-card/80 backdrop-blur-md border-2 hover:border-primary/50 hover:scale-105 group relative overflow-hidden">
                {/* Efecto de brillo en hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                
                <motion.div 
                  className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 shadow-lg`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className={`h-10 w-10 text-white`} />
                </motion.div>
                
                <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to action secondary */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <p className="text-lg text-muted-foreground mb-4">
            ⏱️ <span className="font-semibold">15 niveles</span> • 
            ⭐ <span className="font-semibold">8 badges</span> • 
            🎓 <span className="font-semibold">1 certificado</span>
          </p>
          <p className="text-sm text-muted-foreground">
            ¡Comienza tu aventura hoy y conviértete en un maestro del Prompt Engineering!
          </p>
        </motion.div>
      </div>
    </div>
  );
}

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { UserSettings } from '@/types';

interface ThemeContextType {
  settings: UserSettings;
  updateSettings: (updates: Partial<UserSettings>) => void;
  toggleTheme: () => void;
  toggleSound: () => void;
  toggleAnimations: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const SETTINGS_KEY = 'learn-teacher-settings';

const getInitialSettings = (): UserSettings => ({
  theme: 'light',
  soundEnabled: true,
  animationsEnabled: true,
  language: 'es',
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(getInitialSettings);

  // Cargar configuración al iniciar
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSettings(parsed);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  }, []);

  // Guardar configuración cuando cambie
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      
      // Aplicar tema al documento
      if (settings.theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      // Aplicar preferencia de animaciones
      if (!settings.animationsEnabled) {
        document.documentElement.classList.add('reduce-motion');
      } else {
        document.documentElement.classList.remove('reduce-motion');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }, [settings]);

  const updateSettings = (updates: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  const toggleTheme = () => {
    setSettings(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  const toggleSound = () => {
    setSettings(prev => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const toggleAnimations = () => {
    setSettings(prev => ({
      ...prev,
      animationsEnabled: !prev.animationsEnabled,
    }));
  };

  const value: ThemeContextType = {
    settings,
    updateSettings,
    toggleTheme,
    toggleSound,
    toggleAnimations,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

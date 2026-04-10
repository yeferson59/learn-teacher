import type { UserProgress, StorageData } from '@/types';

const STORAGE_KEY = 'learn-teacher-progress';
const SETTINGS_KEY = 'learn-teacher-settings';
const STORAGE_VERSION = '1.0.0';

class StorageService {
  // Guardar progreso del usuario
  saveProgress(progress: UserProgress): boolean {
    try {
      const data: StorageData = {
        version: STORAGE_VERSION,
        progress,
        settings: this.getSettings() || {
          theme: 'light',
          soundEnabled: true,
          animationsEnabled: true,
          language: 'es',
        },
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Error saving progress:', error);
      return false;
    }
  }

  // Cargar progreso del usuario
  loadProgress(): UserProgress | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return null;

      const data = JSON.parse(stored);
      if (data.version !== STORAGE_VERSION) {
        console.warn('Storage version mismatch, migration needed');
        return null;
      }

      return data.progress;
    } catch (error) {
      console.error('Error loading progress:', error);
      return null;
    }
  }

  // Limpiar todo el progreso
  clearProgress(): boolean {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing progress:', error);
      return false;
    }
  }

  // Guardar configuración
  saveSettings(settings: any): boolean {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      return true;
    } catch (error) {
      console.error('Error saving settings:', error);
      return false;
    }
  }

  // Cargar configuración
  getSettings(): any {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Error loading settings:', error);
      return null;
    }
  }

  // Exportar datos para backup
  exportData(): string | null {
    try {
      const progress = this.loadProgress();
      const settings = this.getSettings();
      
      const exportData = {
        version: STORAGE_VERSION,
        exportDate: new Date().toISOString(),
        progress,
        settings,
      };
      
      return JSON.stringify(exportData, null, 2);
    } catch (error) {
      console.error('Error exporting data:', error);
      return null;
    }
  }

  // Importar datos desde backup
  importData(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      
      if (data.version !== STORAGE_VERSION) {
        console.warn('Import version mismatch');
        return false;
      }
      
      if (data.progress) {
        this.saveProgress(data.progress);
      }
      
      if (data.settings) {
        this.saveSettings(data.settings);
      }
      
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }

  // Verificar espacio disponible
  checkStorageSpace(): { used: number; available: number } {
    try {
      const total = 5 * 1024 * 1024; // 5MB aproximado para localStorage
      let used = 0;
      
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          used += localStorage[key].length + key.length;
        }
      }
      
      return {
        used,
        available: total - used,
      };
    } catch (error) {
      console.error('Error checking storage space:', error);
      return { used: 0, available: 0 };
    }
  }
}

export const storageService = new StorageService();

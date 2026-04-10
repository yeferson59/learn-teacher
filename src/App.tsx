import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProgressProvider, ThemeProvider } from '@/contexts';
import { Header, Footer } from '@/components/layout';
import { LandingPage, ProfileSetup, LevelsPage, LevelPage, Dashboard, Playground } from '@/pages';
import { Toaster } from '@/components/ui/sonner';
import "./index.css";

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/levels" element={<LevelsPage />} />
          <Route path="/level/:levelId" element={<LevelPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ProgressProvider>
          <AppContent />
        </ProgressProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;

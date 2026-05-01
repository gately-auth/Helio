import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ChatPage } from './pages/ChatPage';
import { SettingsPage } from './pages/SettingsPage';
import { IntroPage } from './pages/IntroPage';
import { Layout } from './components/Layout';
import { ThemeProvider } from './context/ThemeContext';

/** Show intro only on first visit (mobile-first onboarding). */
function IntroGuard() {
  const seen = localStorage.getItem('neo-chat-intro-seen');
  // On desktop (≥ md) skip intro — it's mainly for mobile onboarding
  const isDesktop = window.matchMedia('(min-width: 768px)').matches;
  if (seen || isDesktop) return <Navigate to="/chat" replace />;
  return <IntroPage />;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Intro / splash — shown on first mobile visit */}
          <Route path="/intro" element={<IntroPage />} />

          {/* Main app shell */}
          <Route element={<Layout />}>
            <Route index element={<IntroGuard />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/chat/:id" element={<ChatPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

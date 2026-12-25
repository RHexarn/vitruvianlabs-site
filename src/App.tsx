import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ResearchPage } from './pages/ResearchPage';
import { EngineeringPage } from './pages/EngineeringPage';
import { StudioPage } from './pages/StudioPage';
import { MissionPage } from './pages/MissionPage';
import { RouteId } from './data/catalog';

const VALID_ROUTES: Set<RouteId> = new Set([
  '/',
  '/research',
  '/engineering',
  '/studio',
  '/mission',
]);

function parseRoute(pathname: string): RouteId {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.has(clean as RouteId)) {
    return clean as RouteId;
  }
  return '/';
}

const ROUTE_TITLES: Record<RouteId, string> = {
  '/': 'VITRUVIAN LABS — First-Principles Scientific Discovery & Verification',
  '/research': 'Published Research (Zenodo & GitHub) — VITRUVIAN LABS',
  '/engineering': 'AI Safety, Cybersecurity & Engineering — VITRUVIAN LABS',
  '/studio': 'Creator & 3D Studio — VITRUVIAN LABS',
  '/mission': 'Mission, Epistemics & Contact — VITRUVIAN LABS',
};

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteId>(() => parseRoute(window.location.pathname));

  const navigate = useCallback((next: RouteId) => {
    if (next !== window.location.pathname) {
      window.history.pushState({}, '', next);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  return (
    <div className="vitruvian-canvas flex min-h-screen flex-col">
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={navigate} />}
        {route === '/research' && <ResearchPage />}
        {route === '/engineering' && <EngineeringPage onNavigate={navigate} />}
        {route === '/studio' && <StudioPage onNavigate={navigate} />}
        {route === '/mission' && <MissionPage />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;

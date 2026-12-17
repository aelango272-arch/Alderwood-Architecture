import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import type { PageRoute, ServiceDiscipline } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { normalizeRoute, routeToPath } from './utils/logic';

interface NavigationOptions {
  discipline?: ServiceDiscipline;
  serviceName?: string;
  estimateSummary?: string;
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname),
  );
  const [serviceDiscipline, setServiceDiscipline] = useState<ServiceDiscipline>('all');
  const [prefillService, setPrefillService] = useState<string>('');
  const [prefillNotes, setPrefillNotes] = useState<string>('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: PageRoute, options?: NavigationOptions) => {
    if (options?.discipline) {
      setServiceDiscipline(options.discipline);
    } else if (route !== 'services') {
      setServiceDiscipline('all');
    }

    if (options?.serviceName !== undefined) {
      setPrefillService(options.serviceName);
    }
    if (options?.estimateSummary !== undefined) {
      setPrefillNotes(options.estimateSummary);
    }

    const targetPath = routeToPath(route);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-slate-900">
      <Header currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === 'home' && <HomePage onNavigate={navigate} />}
        {currentRoute === 'about' && <AboutPage onNavigate={navigate} />}
        {currentRoute === 'services' && (
          <ServicesPage
            key={serviceDiscipline}
            initialDiscipline={serviceDiscipline}
            onNavigate={navigate}
          />
        )}
        {currentRoute === 'faq' && <FaqPage onNavigate={navigate} />}
        {currentRoute === 'contact' && (
          <ContactPage
            prefillService={prefillService}
            prefillNotes={prefillNotes}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

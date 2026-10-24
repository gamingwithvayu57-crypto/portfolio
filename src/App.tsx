import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { portfolioData } from './data/portfolio';

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentPath === '/') {
      document.title = `${portfolioData.identity.name} | ${portfolioData.identity.role}`;
    } else if (currentPath.startsWith('/work/')) {
      document.title = `Student Learning Research | ${portfolioData.identity.name}`;
    } else {
      document.title = `Page Not Found | ${portfolioData.identity.name}`;
    }
  }, [currentPath]);

  const handleNavigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path.split('#')[0] || '/');
  };

  const renderContent = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomePage onNavigate={handleNavigate} />;
    }
    if (currentPath === `/work/${portfolioData.project.slug}` || currentPath === '/work' || currentPath === '/work/') {
      return <ProjectPage onNavigate={handleNavigate} />;
    }
    return <NotFoundPage onNavigate={handleNavigate} />;
  };

  return (
    <div className="portfolio-app">
      <a href="#top" className="skip-link">
        Skip to main content
      </a>
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      {renderContent()}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;

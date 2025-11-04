import { useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navigation } from './components/Navigation';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AnalyzePage } from './pages/AnalyzePage';
import { ResultsPage } from './pages/ResultsPage';
import { HistoryPage } from './pages/HistoryPage';
import { AboutPage } from './pages/AboutPage';
import { Toaster } from './components/ui/sonner';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AnalysisResult } from './lib/api';

type PageType = 'home' | 'login' | 'register' | 'analyze' | 'results' | 'history' | 'about';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);
  const [analysisHistory, setAnalysisHistory] = useLocalStorage<AnalysisResult[]>('analysis-results', []);

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setCurrentResult(result);
    
    // Save to history
    setAnalysisHistory([result, ...analysisHistory.slice(0, 49)]); // Keep last 50 results
    
    // Navigate to results page
    setCurrentPage('results');
  };

  const handleViewResult = (result: AnalysisResult) => {
    setCurrentResult(result);
    setCurrentPage('results');
  };

  const handleBackFromResults = () => {
    setCurrentPage('analyze');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'register':
        return <RegisterPage onNavigate={handleNavigate} />;
      case 'analyze':
        return <AnalyzePage onAnalysisComplete={handleAnalysisComplete} />;
      case 'results':
        return currentResult ? (
          <ResultsPage result={currentResult} onBack={handleBackFromResults} />
        ) : (
          <HomePage onNavigate={handleNavigate} />
        );
      case 'history':
        return <HistoryPage onViewResult={handleViewResult} />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#2196F3] focus:text-white focus:rounded-md"
        >
          Skip to main content
        </a>
        
        <Navigation
          currentPage={currentPage}
          onNavigate={handleNavigate}
        />
        
        <main id="main-content" className="container mx-auto px-4 pt-20 pb-8 max-w-7xl" role="main">
          {renderPage()}
        </main>

        <footer className="border-t bg-white mt-16">
          <div className="container mx-auto px-4 py-6 max-w-7xl">
            <div className="text-center text-sm text-muted-foreground space-y-1">
              <p>VulnDetect - AI-Powered Code Vulnerability Detection</p>
              <p className="text-xs">
                © 2025 VulnDetect. Version 2.1.0 | WCAG 2.1 AA Compliant
              </p>
            </div>
          </div>
        </footer>

        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
          }}
        />
      </div>
    </ErrorBoundary>
  );
}

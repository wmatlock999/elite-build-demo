
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import AIProjectAssistant from './components/AIProjectAssistant';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ServicesPage from './components/ServicesPage';
import TestimonialsPage from './components/TestimonialsPage';
import FreeQuotePage from './components/FreeQuotePage';
import PlannerPage from './components/PlannerPage';
import LegalPage from './components/LegalPage';

type Page = 'home' | 'services' | 'testimonials' | 'free-quote' | 'planner' | 'privacy' | 'terms' | 'accessibility';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Handle smooth page transitions
  const navigate = (page: Page) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 300);
  };

  return (
    <div className="min-h-screen selection:bg-amber-200 selection:text-slate-900 overflow-x-hidden">
      <Header onNavigate={navigate} currentPage={currentPage} />
      <main className={`transition-all duration-500 ease-in-out ${isTransitioning ? 'opacity-0 scale-[0.99] blur-sm' : 'opacity-100 scale-100 blur-0'}`}>
        {currentPage === 'home' && (
          <>
            <Hero onStartPlanner={() => navigate('planner')} />
            <Services onSeeAll={() => navigate('services')} />
            <div id="assistant">
              <AIProjectAssistant />
            </div>
            <Reviews onSeeAll={() => navigate('testimonials')} />
            <Contact />
          </>
        )}
        {currentPage === 'services' && (
          <ServicesPage onBack={() => navigate('home')} onContact={() => navigate('free-quote')} />
        )}
        {currentPage === 'testimonials' && (
          <TestimonialsPage onBack={() => navigate('home')} />
        )}
        {currentPage === 'free-quote' && (
          <FreeQuotePage onBack={() => navigate('home')} />
        )}
        {currentPage === 'planner' && (
          <PlannerPage onBack={() => navigate('home')} />
        )}
        {(currentPage === 'privacy' || currentPage === 'terms' || currentPage === 'accessibility') && (
          <LegalPage type={currentPage} onBack={() => navigate('home')} />
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;

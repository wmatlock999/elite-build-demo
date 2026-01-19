
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  onNavigate: (page: 'home' | 'services' | 'testimonials' | 'free-quote' | 'planner' | 'privacy' | 'terms' | 'accessibility') => void;
  currentPage: 'home' | 'services' | 'testimonials' | 'free-quote' | 'planner' | 'privacy' | 'terms' | 'accessibility';
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Overview' },
    { id: 'services', label: 'Services' },
    { id: 'planner', label: 'Planner' },
    { id: 'testimonials', label: 'Stories' },
  ] as const;

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${isScrolled ? 'py-4 glass-dark' : 'py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-4 group"
        >
          <div className="w-10 h-10 border border-white/20 flex items-center justify-center font-bold text-white group-hover:border-[#c5a059] transition-all rotate-45 group-hover:rotate-0">
            <span className="-rotate-45 group-hover:rotate-0 transition-all text-[#c5a059]">E</span>
          </div>
          <span className="text-xl font-bold tracking-[0.3em] text-white uppercase">
            ELITE<span className="text-white/40 font-light">BUILD</span>
          </span>
        </button>
        
        <nav className="hidden md:flex items-center gap-12">
          {menuItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => onNavigate(item.id)} 
              className={`text-[10px] font-bold uppercase tracking-[0.4em] transition-all hover:text-[#c5a059] ${currentPage === item.id ? 'text-[#c5a059]' : 'text-white'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => onNavigate('free-quote')} 
            className="px-8 py-3 bg-[#c5a059] text-black font-bold text-[10px] tracking-[0.3em] uppercase hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-2xl"
          >
            Inquire
          </button>
        </nav>

        {/* Mobile Toggle Simple */}
        <button className="md:hidden text-white p-2">
          <div className="w-6 h-px bg-white mb-2"></div>
          <div className="w-4 h-px bg-[#c5a059] ml-auto"></div>
        </button>
      </div>
    </header>
  );
};

export default Header;

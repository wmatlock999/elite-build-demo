
import React from 'react';

interface HeroProps {
  onStartPlanner: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartPlanner }) => {
  return (
    <section className="relative h-screen flex items-center bg-[#0a0a0b] overflow-hidden">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#0a0a0b] z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=90&w=2400" 
          alt="Architectural Masterpiece" 
          className="w-full h-full object-cover scale-110 animate-[zoom-out_20s_infinite_alternate]"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-5xl">
          <div className="flex items-center gap-6 mb-10 overflow-hidden">
            <span className="reveal-up text-[#c5a059] font-bold uppercase tracking-[0.4em] text-[10px] bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md">
              Elite Build Solutions
            </span>
            <div className="h-px w-24 bg-white/20 hidden md:block"></div>
          </div>
          
          <h1 className="serif-display text-7xl md:text-[11rem] leading-[0.85] text-white font-medium mb-12 tracking-tight">
            <span className="block overflow-hidden h-[1.1em]">
              <span className="reveal-up inline-block">Crafting</span>
            </span>
            <span className="block overflow-hidden h-[1.1em] text-gradient-gold">
              <span className="reveal-up inline-block [animation-delay:200ms]">Legacy.</span>
            </span>
          </h1>
          
          <div className="grid md:grid-cols-2 gap-12 items-end">
            <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-md reveal-up [animation-delay:400ms]">
              From concept to finishing touches, we redefine residential and commercial landscapes with uncompromised precision.
            </p>
            
            <div className="flex flex-wrap gap-6 reveal-up [animation-delay:600ms]">
              <button 
                onClick={onStartPlanner}
                className="group relative bg-[#c5a059] text-black px-12 py-6 rounded-none font-bold text-sm tracking-[0.2em] transition-all hover:bg-white hover:scale-105"
              >
                START PLANNER
                <div className="absolute top-0 right-0 p-1">
                  <div className="w-1 h-1 bg-black"></div>
                </div>
              </button>
              
              <a href="tel:9792485986" className="flex items-center gap-4 text-white hover:text-[#c5a059] transition-colors group">
                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#c5a059]">
                  <span className="text-xl">📞</span>
                </div>
                <span className="font-bold tracking-widest text-sm uppercase">(979) 248-5986</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Side Numbers (Sexy Vertical Nav Detail) */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-12 items-center text-white/20 font-black text-xs">
        <span className="text-white">01</span>
        <div className="h-24 w-px bg-white/10"></div>
        <span>02</span>
        <span>03</span>
      </div>
    </section>
  );
};

export default Hero;

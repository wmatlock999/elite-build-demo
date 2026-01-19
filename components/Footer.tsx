
import React from 'react';

interface FooterProps {
  onNavigate: (page: 'home' | 'services' | 'testimonials' | 'free-quote' | 'planner' | 'privacy' | 'terms' | 'accessibility') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const blankTabUri = "data:text/html;charset=utf-8," + encodeURIComponent("<html><body style='display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;background:#0f172a;color:white;text-align:center;'><h1>YOU CAN LINK YOURS TODAY</h1></body></html>");

  return (
    <footer className="bg-slate-900 text-white py-24">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-10">
              <div className="bg-amber-500 text-slate-900 p-2 rounded-lg font-black">E</div>
              <span className="text-3xl font-black tracking-tighter">
                ELITE <span className="font-light opacity-60">BUILD</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-sm mb-12 leading-relaxed text-lg">
              The gold standard in premium construction. We combine architectural innovation with expert craftsmanship to build lasting value.
            </p>
            <div className="flex gap-4">
              <a 
                href={blankTabUri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center font-black text-xs hover:bg-amber-500 hover:text-slate-900 hover:border-amber-500 transition-all tracking-widest"
              >
                FB
              </a>
              <a 
                href="https://www.linkedin.com/in/will-matlock-4b5069252/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center font-black text-xs hover:bg-amber-500 hover:text-slate-900 hover:border-amber-500 transition-all tracking-widest"
              >
                LI
              </a>
              <a 
                href="https://www.instagram.com/willmatlock2/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center font-black text-xs hover:bg-amber-500 hover:text-slate-900 hover:border-amber-500 transition-all tracking-widest"
              >
                IG
              </a>
              <a 
                href={blankTabUri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center font-black text-xs hover:bg-amber-500 hover:text-slate-900 hover:border-amber-500 transition-all tracking-widest"
              >
                TW
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.3em] mb-10 text-amber-500">Directory</h4>
            <ul className="space-y-6">
              <li><button onClick={() => onNavigate('home')} className="text-slate-400 hover:text-white font-bold transition-colors text-left w-full uppercase text-xs tracking-widest">Home</button></li>
              <li><button onClick={() => onNavigate('services')} className="text-slate-400 hover:text-white font-bold transition-colors text-left w-full uppercase text-xs tracking-widest">Capabilities</button></li>
              <li><button onClick={() => onNavigate('planner')} className="text-slate-400 hover:text-white font-bold transition-colors text-left w-full uppercase text-xs tracking-widest">Project Planner</button></li>
              <li><button onClick={() => onNavigate('testimonials')} className="text-slate-400 hover:text-white font-bold transition-colors text-left w-full uppercase text-xs tracking-widest">Reviews</button></li>
              <li><button onClick={() => onNavigate('free-quote')} className="text-slate-400 hover:text-white font-bold transition-colors text-left w-full uppercase text-xs tracking-widest">Free Estimate</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.3em] mb-10 text-amber-500">Contact</h4>
            <ul className="space-y-6 text-slate-400 text-sm font-medium">
              <li className="flex items-start gap-4">
                 <span>📍</span>
                 Available Nationwide
              </li>
              <li className="flex items-center gap-4">
                 <span>📞</span>
                 (979) 248-5986
              </li>
              <li className="flex items-center gap-4 text-amber-400/80">
                 <span>✉️</span>
                 wmatlock999@gmail.com
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Elite Build Solutions. 
          </div>
          <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">
            <button onClick={() => onNavigate('privacy')} className="hover:text-amber-500 transition-colors uppercase">Privacy</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-amber-500 transition-colors uppercase">Terms</button>
            <button onClick={() => onNavigate('accessibility')} className="hover:text-amber-500 transition-colors uppercase">Accessibility</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

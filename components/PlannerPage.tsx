
import React from 'react';
import AIProjectAssistant from './AIProjectAssistant';

interface PlannerPageProps {
  onBack: () => void;
}

const PlannerPage: React.FC<PlannerPageProps> = ({ onBack }) => {
  return (
    <div className="bg-white min-h-screen">
      {/* Planner Hero */}
      <section className="relative pt-40 pb-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=2000" 
            alt="Architecture Plan" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="text-amber-500 font-bold mb-8 hover:text-white transition-colors flex items-center gap-2 uppercase tracking-widest text-xs"
          >
            ← Back to Home
          </button>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Project Planner</h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            Harness the power of AI to visualize your building project. Describe your vision, and we'll generate a preliminary brief, timeline, and professional advice.
          </p>
        </div>
      </section>

      {/* Reusing the Assistant Component */}
      <div className="bg-white">
        <AIProjectAssistant />
      </div>

      {/* Guide Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-black text-slate-900 mb-8 uppercase tracking-tight">How it works</h2>
            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-amber-500 text-slate-900 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto shadow-lg">1</div>
                <h3 className="font-black uppercase text-sm tracking-widest">Input Vision</h3>
                <p className="text-slate-500 text-sm font-medium">Describe your dream build or remodel in as much detail as possible.</p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-slate-900 text-amber-500 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto shadow-lg">2</div>
                <h3 className="font-black uppercase text-sm tracking-widest">AI Analysis</h3>
                <p className="text-slate-500 text-sm font-medium">Our custom AI model analyzes structural feasibility and logistics.</p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-amber-500 text-slate-900 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto shadow-lg">3</div>
                <h3 className="font-black uppercase text-sm tracking-widest">Expert Brief</h3>
                <p className="text-slate-500 text-sm font-medium">Receive a comprehensive report ready for our architectural team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlannerPage;

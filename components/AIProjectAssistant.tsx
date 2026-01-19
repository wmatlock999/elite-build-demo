
import React, { useState } from 'react';
import { getProjectAdvice } from '../services/geminiService';
import { ProjectBrief } from '../types';

const AIProjectAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [brief, setBrief] = useState<ProjectBrief | null>(null);
  const [error, setError] = useState('');

  const handleConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError('');
    try {
      const result = await getProjectAdvice(input);
      setBrief(result);
    } catch (err: any) {
      if (err.message === 'Service Not Configured') {
        setError('AI Planner Coming Soon. Please Request Estimate.');
      } else {
        setError('System Offline. Please call directly.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-40 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3 space-y-8">
            <h4 className="text-[#c5a059] font-bold tracking-[0.4em] uppercase text-[10px]">BUILD.AI</h4>
            <h2 className="serif-display text-6xl leading-[0.9] text-black">
              Your vision, <br /> <span className="italic">architected.</span>
            </h2>
            <p className="text-black/40 text-lg font-light leading-relaxed">
              Our advanced project engine analyzes your requirements to produce a high-fidelity feasibility brief in real-time.
            </p>
            <div className="flex items-center gap-4 py-8 border-t border-black/5">
              <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center animate-spin" style={{ animationDuration: '4s' }}>
                <span className="text-[10px]">✦</span>
              </div>
              <span className="text-[10px] font-black tracking-widest uppercase">System Active</span>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="bg-[#0a0a0b] p-12 md:p-20 rounded-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                <div className="w-2 h-2 rounded-full bg-[#c5a059] animate-pulse"></div>
              </div>

              {!brief ? (
                <form onSubmit={handleConsultation} className="space-y-12 reveal-up">
                  <div className="relative group">
                    <label className="absolute -top-6 left-0 text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] group-focus-within:text-[#c5a059] transition-all">
                      Project Description
                    </label>
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="e.g. A mid-century modern beach estate with floor-to-ceiling glass and smart-grid integration..."
                      className="w-full bg-transparent border-b border-white/10 py-8 text-2xl text-white placeholder-white/10 outline-none focus:border-[#c5a059] transition-all h-48 resize-none font-light italic"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-8 border border-[#c5a059] text-[#c5a059] font-bold text-xs tracking-[0.4em] uppercase hover:bg-[#c5a059] hover:text-black transition-all group flex items-center justify-center gap-4"
                  >
                    {loading ? (
                      <span className="animate-pulse">Analyzing Vision...</span>
                    ) : (
                      <>
                        INITIATE ANALYSIS
                        <span className="group-hover:translate-x-2 transition-transform">→</span>
                      </>
                    )}
                  </button>
                  {error && <p className="text-red-400 text-center text-xs tracking-widest font-bold">{error}</p>}
                </form>
              ) : (
                <div className="space-y-12 text-white reveal-up">
                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-[0.3em]">Classification</span>
                      <p className="text-3xl font-light italic">{brief.type}</p>
                    </div>
                    <div className="space-y-4">
                      <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-[0.3em]">Timeline Scope</span>
                      <p className="text-3xl font-light italic">{brief.estimatedTimeline}</p>
                    </div>
                  </div>

                  <div className="p-10 border border-white/5 bg-white/5 space-y-6">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em]">Strategic Brief</span>
                    <p className="text-xl leading-relaxed font-light text-white/80 italic">"{brief.professionalAdvice}"</p>
                  </div>

                  <div className="flex gap-8">
                    <button onClick={() => setBrief(null)} className="flex-1 py-5 border border-white/10 text-white/40 font-bold text-[10px] tracking-widest uppercase hover:text-white transition-all">Reset</button>
                    <a href="#contact" className="flex-1 py-5 bg-[#c5a059] text-black font-bold text-[10px] tracking-widest uppercase text-center hover:bg-white transition-all">Book Consultation</a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIProjectAssistant;

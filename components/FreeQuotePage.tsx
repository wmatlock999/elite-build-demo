
import React, { useState } from 'react';
import { getProjectAdvice } from '../services/geminiService';
import { ProjectBrief } from '../types';

interface FreeQuotePageProps {
  onBack: () => void;
}

const FreeQuotePage: React.FC<FreeQuotePageProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'residential',
    details: ''
  });
  const [loading, setLoading] = useState(false);
  const [aiBrief, setAiBrief] = useState<ProjectBrief | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const brief = await getProjectAdvice(`Client ${formData.name} is interested in a ${formData.projectType} project: ${formData.details}`);
      setAiBrief(brief);
      
      // Construct email content
      const subject = `Detailed Project Estimate Request - ${formData.name}`;
      const body = `CLIENT DETAILS%0D%0A-----------------%0D%0AName: ${formData.name}%0D%0APhone: ${formData.phone}%0D%0AEmail: ${formData.email}%0D%0AType: ${formData.projectType}%0D%0A%0D%0APROJECT VISION:%0D%0A${formData.details}%0D%0A%0D%0A-----------------%0D%0APowered by Build Intelligence Analysis`;
      
      // Trigger mailto
      window.location.href = `mailto:wmatlock999@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
      
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000" 
            alt="Blueprint" 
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
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight">Start Your Project.</h1>
            <p className="text-xl text-slate-300 opacity-90 leading-relaxed font-medium">
              Complete the form below for a complimentary professional consultation. We will review your vision and provide a detailed feasibility brief.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-6 -mt-12 mb-24 relative z-20">
        {!submitted ? (
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 border border-slate-100">
              <h2 className="text-3xl font-black text-slate-900 mb-10 flex items-center gap-4 uppercase">
                <span className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-xl">📝</span>
                Project Vision
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-amber-500 focus:bg-white outline-none transition-all font-bold"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-amber-500 focus:bg-white outline-none transition-all font-bold"
                      placeholder="(979) 248-5986"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-amber-500 focus:bg-white outline-none transition-all font-bold"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Project Category</label>
                    <select 
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-amber-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer font-black text-slate-600 uppercase tracking-widest text-sm"
                    >
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="renovation">Renovation</option>
                      <option value="luxury">Luxury Custom</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Project Scope</label>
                  <textarea 
                    name="details"
                    required
                    value={formData.details}
                    onChange={handleInputChange}
                    className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-amber-500 focus:bg-white outline-none transition-all h-48 resize-none shadow-inner font-bold"
                    placeholder="Describe your project goals, style preferences, and any specific requirements..."
                  />
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className={`w-full py-6 rounded-2xl text-xl font-black text-slate-900 transition-all shadow-xl flex items-center justify-center gap-4 uppercase tracking-widest ${
                    loading ? 'bg-slate-200 cursor-not-allowed' : 'bg-amber-500 hover:bg-amber-600 transform hover:-translate-y-1'
                  }`}
                >
                  {loading ? 'Analyzing Vision...' : 'Request Feasibility Review'}
                </button>
              </form>
            </div>

            <div className="space-y-8">
              <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl"></div>
                <h3 className="text-xl font-black mb-8 flex items-center gap-3 uppercase">
                  <span className="text-2xl">🛡️</span> The Build Promise
                </h3>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="text-amber-500 font-bold">✓</span>
                    <span className="text-sm font-bold uppercase tracking-wide">Expert Feasibility Study</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-amber-500 font-bold">✓</span>
                    <span className="text-sm font-bold uppercase tracking-wide">Fully Licensed & Insured</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-amber-500 font-bold">✓</span>
                    <span className="text-sm font-bold uppercase tracking-wide">Transparent Cost Matrices</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-amber-500 font-bold">✓</span>
                    <span className="text-sm font-bold uppercase tracking-wide">Architectural Fidelity</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
                <h3 className="font-black text-slate-400 mb-4 uppercase text-[10px] tracking-[0.3em]">Immediate Support</h3>
                <p className="text-slate-600 text-sm mb-10 font-medium">Our consulting team is available for direct inquiries Monday through Friday.</p>
                <a href="tel:9792485986" className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">📞</div>
                  <span className="font-black text-slate-900 tracking-wider text-lg">(979) 248-5986</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto animate-fadeIn">
            <div className="bg-white rounded-[3rem] shadow-2xl p-12 md:p-20 text-center border border-slate-100 mb-10">
              <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-8 shadow-inner">✓</div>
              <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">Review Initiated.</h2>
              <p className="text-slate-600 text-xl mb-12 max-w-lg mx-auto leading-relaxed font-medium">
                Thank you, {formData.name}. We've drafted your request. Please complete the send process in your email application. Our consultants will review your brief within 24 business hours.
              </p>
              <button 
                onClick={onBack}
                className="bg-slate-900 text-white px-12 py-5 rounded-2xl font-black hover:bg-slate-800 transition-all shadow-xl uppercase tracking-widest text-sm"
              >
                Return Home
              </button>
            </div>

            {aiBrief && (
              <div className="bg-white rounded-[3rem] p-10 md:p-16 border-2 border-amber-200 relative overflow-hidden shadow-2xl">
                 <div className="absolute top-0 right-0 p-8">
                    <span className="bg-slate-900 text-amber-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">Project Intelligence Brief</span>
                 </div>
                 <h3 className="text-3xl font-black text-slate-900 mb-10 uppercase">Preliminary AI Feasibility Outlook:</h3>
                 
                 <div className="grid md:grid-cols-2 gap-10 mb-12">
                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                       <h4 className="font-black text-amber-600 mb-4 uppercase text-[10px] tracking-widest">Strategic Timeline</h4>
                       <p className="text-slate-900 font-black text-lg leading-relaxed">{aiBrief.estimatedTimeline}</p>
                    </div>
                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                       <h4 className="font-black text-amber-600 mb-4 uppercase text-[10px] tracking-widest">Logistics Checklist</h4>
                       <ul className="text-slate-700 space-y-3 font-bold text-sm">
                          {aiBrief.suggestedChecklist?.slice(0, 5).map((item, idx) => (
                            <li key={idx} className="flex items-center gap-3">
                               <span className="text-amber-500 font-black">→</span> {item}
                            </li>
                          ))}
                       </ul>
                    </div>
                 </div>
                 
                 <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white">
                    <h4 className="font-black text-amber-500 mb-4 uppercase text-[10px] tracking-[0.3em]">Professional Advice:</h4>
                    <p className="text-slate-300 italic text-xl leading-relaxed opacity-90">"{aiBrief.professionalAdvice}"</p>
                 </div>
                 <p className="mt-10 text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] text-center">Proprietary Build Intelligence Analysis</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Global Trust Banner */}
      <section className="bg-white py-20 border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
             <span className="font-black text-3xl text-slate-900 tracking-tighter uppercase">Certified Master Builder</span>
             <span className="font-black text-3xl text-slate-900 tracking-tighter uppercase">Green Build Intl</span>
             <span className="font-black text-3xl text-slate-900 tracking-tighter uppercase">Quality Verified</span>
             <span className="font-black text-3xl text-slate-900 tracking-tighter uppercase">Secure Site Certified</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FreeQuotePage;

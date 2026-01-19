
import React from 'react';

interface TestimonialsPageProps {
  onBack: () => void;
}

const allReviews = [
  { name: "James Thompson", location: "Metropolis", rating: 5, date: "2 months ago", text: "The team exceeded all expectations on our new home build. Their attention to detail and structural quality is unmatched. From foundation to roof, everything was solid.", project: "New Home Construction" },
  { name: "Sarah Linden", location: "Riverside", rating: 4, date: "3 months ago", text: "Great communication and fair pricing for our office renovation. They kept the site clean and finished on schedule. A very professional experience overall.", project: "Commercial Renovation" },
  { name: "Robert Miller", location: "Central District", rating: 5, date: "5 months ago", text: "Highly professional team. They handled our foundation repairs perfectly. Honest assessment and didn't try to upsell things we didn't need.", project: "Structural Repair" },
  { name: "Emily Garcia", location: "North Hills", rating: 5, date: "1 month ago", text: "The kitchen remodel they did is simply stunning. Every visitor asks who did the cabinets. The team was respectful of our home and finished right before the holidays.", project: "Kitchen Remodel" },
  { name: "David Chen", location: "Metropolis", rating: 5, date: "6 months ago", text: "Used Elite Build for a commercial build-out. They are the real deal. They understand timelines and budget constraints better than anyone else.", project: "Retail Build-out" },
  { name: "Linda K.", location: "South Bay", rating: 5, date: "8 months ago", text: "We had a master suite addition. It looks like it was always part of the house. Seamless transition and high-quality finishes.", project: "Home Addition" }
];

const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onBack }) => {
  return (
    <div className="bg-gray-50 pt-40 pb-24">
      {/* Page Header */}
      <section className="container mx-auto px-6 mb-16">
        <button 
          onClick={onBack}
          className="text-amber-600 font-bold mb-8 hover:underline flex items-center gap-2 uppercase tracking-widest text-xs"
        >
          ← Back to Home
        </button>
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-black text-slate-900 mb-6">Client Stories</h1>
            <p className="text-xl text-slate-600 leading-relaxed italic">
              "Building trust is as important as building structures." Hear from the families and businesses we've served.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-8">
             <div className="text-center">
                <div className="text-5xl font-black text-slate-900">4.9</div>
                <div className="text-[10px] uppercase font-black text-slate-400 tracking-widest mt-2">Verified Score</div>
             </div>
             <div className="w-[1px] h-16 bg-slate-100"></div>
             <div>
                <div className="flex text-amber-500 text-xl mb-1">★★★★★</div>
                <div className="text-sm font-bold text-slate-700">Customer Satisfaction</div>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {allReviews.map((r, i) => (
            <div key={i} className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-50 flex flex-col h-full transition-all hover:shadow-2xl group">
              <div className="flex justify-between items-start mb-8">
                <div className="flex text-amber-500">
                  {'★'.repeat(r.rating)}
                  {r.rating < 5 && <span className="text-slate-200">★</span>}
                </div>
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{r.date}</span>
              </div>
              
              <div className="mb-10 flex-grow">
                <p className="text-slate-700 leading-relaxed text-xl mb-6 italic opacity-90">"{r.text}"</p>
                <div className="inline-block px-4 py-1.5 bg-slate-50 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Project: {r.project}
                </div>
              </div>
              
              <div className="pt-8 border-t border-slate-50 flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 text-amber-500 flex items-center justify-center font-black text-2xl uppercase">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 leading-none mb-1 uppercase tracking-wider text-sm">{r.name}</h4>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 mt-32">
        <div className="bg-slate-900 rounded-[3.5rem] p-12 md:p-24 relative overflow-hidden text-center text-white">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black mb-10 leading-tight">Ready for a Better Building Experience?</h2>
            <p className="text-xl text-slate-400 mb-14 leading-relaxed max-w-2xl mx-auto">
              We bring precision, transparency, and architectural excellence to every site. Let's create something remarkable together.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button onClick={() => window.scrollTo(0,0)} className="bg-amber-500 text-slate-900 px-12 py-6 rounded-2xl font-black text-lg hover:bg-amber-600 transition-all shadow-2xl uppercase tracking-widest">
                Get Started
              </button>
              <button onClick={onBack} className="bg-white/5 border border-white/10 text-white px-12 py-6 rounded-2xl font-black text-lg hover:bg-white/10 transition-all uppercase tracking-widest">
                Return Home
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;

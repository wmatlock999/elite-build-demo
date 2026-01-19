
import React from 'react';

interface ReviewsProps {
  onSeeAll?: () => void;
}

const reviews = [
  { name: "James T.", rating: 5, text: "The team exceeded all expectations on our new home build. Their attention to detail and professional communication is unmatched." },
  { name: "Sarah L.", rating: 4, text: "Great communication and fair pricing for our office renovation. They kept the site clean and finished on schedule." },
  { name: "Robert M.", rating: 5, text: "Highly professional team. They handled our complex structural repairs perfectly. Honest assessment and quality results. Highly recommend!" }
];

const Reviews: React.FC<ReviewsProps> = ({ onSeeAll }) => {
  return (
    <section id="reviews" className="py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-10">
          <div className="max-w-2xl">
            <h4 className="text-amber-600 font-black tracking-[0.3em] uppercase text-xs mb-4">Reputation</h4>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight">Trusted by Industry Leaders.</h2>
          </div>
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100 flex items-center gap-8">
              <div className="text-center">
                <span className="text-5xl font-black block text-slate-900">4.9</span>
                <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest mt-2 block">Customer Score</span>
              </div>
              <div className="h-12 w-[2px] bg-slate-100"></div>
              <div className="flex text-amber-500 text-3xl">
                {'★★★★★'}
              </div>
            </div>
            {onSeeAll && (
              <button 
                onClick={onSeeAll}
                className="text-slate-900 hover:text-amber-600 font-black text-sm uppercase tracking-[0.2em] flex items-center gap-3 group"
              >
                Verified Testimonials <span className="group-hover:translate-x-2 transition-transform">→</span>
              </button>
            )}
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-all duration-500">
              <div>
                <div className="flex text-amber-500 mb-8 text-xl">
                  {'★'.repeat(r.rating)}
                </div>
                <p className="text-slate-700 italic text-xl leading-relaxed mb-10 opacity-90">"{r.text}"</p>
              </div>
              <div className="font-black text-slate-900 uppercase tracking-widest text-xs">— {r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

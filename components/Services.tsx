
import React from 'react';

interface ServicesProps {
  onSeeAll: () => void;
}

const detailedServices = [
  {
    title: "CUSTOM ESTATES",
    num: "01",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    desc: "Luxury residential projects designed for multi-generational longevity."
  },
  {
    title: "COMMERCIAL HUBS",
    num: "02",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    desc: "High-performance business environments that inspire growth."
  },
  {
    title: "INTERIOR ARCHITECTURE",
    num: "03",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
    desc: "Bespoke interior transformations using rare, sustainable materials."
  }
];

const Services: React.FC<ServicesProps> = ({ onSeeAll }) => {
  return (
    <section id="services" className="py-40 bg-[#0a0a0b] text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-32 gap-12">
          <div className="max-w-3xl">
            <h4 className="text-[#c5a059] font-bold tracking-[0.5em] uppercase text-[10px] mb-8">What We Deliver</h4>
            <h2 className="serif-display text-6xl md:text-8xl font-medium leading-tight mb-8">
              Redefining the <br /> <span className="italic text-white/20">Modern Form.</span>
            </h2>
          </div>
          <button 
            onClick={onSeeAll}
            className="group flex items-center gap-6 text-[10px] font-bold tracking-[0.4em] uppercase hover:text-[#c5a059] transition-all"
          >
            VIEW ALL DISCIPLINES
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#c5a059] group-hover:border-[#c5a059] group-hover:text-black transition-all">
              →
            </div>
          </button>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-1px bg-white/5 border border-white/5 overflow-hidden">
          {detailedServices.map((s, i) => (
            <div 
              key={i} 
              className="group relative h-[700px] overflow-hidden bg-[#0a0a0b]"
            >
              <img 
                src={s.img} 
                alt={s.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-50 transition-all duration-1000 group-hover:opacity-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              
              <div className="absolute inset-0 p-12 flex flex-col justify-between">
                <span className="text-6xl serif-display italic text-white/10 group-hover:text-[#c5a059]/30 transition-colors">
                  {s.num}
                </span>
                
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold tracking-tight uppercase group-hover:translate-x-4 transition-transform duration-500">{s.title}</h3>
                  <p className="text-white/60 font-light leading-relaxed max-w-xs opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
                    {s.desc}
                  </p>
                  <div className="h-px w-0 bg-[#c5a059] group-hover:w-full transition-all duration-700"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

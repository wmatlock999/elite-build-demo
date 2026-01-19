
import React from 'react';

interface ServicesPageProps {
  onBack: () => void;
  onContact: () => void;
}

const detailedServices = [
  {
    id: "custom-homes",
    title: "New Custom Homes",
    subtitle: "From Blueprint to Reality",
    description: "We don't just build houses; we craft homes. Our team works closely with architects and designers to ensure every square foot of your new residence reflects your lifestyle. We handle every detail from foundation to finishing with rigorous quality standards.",
    features: ["Architectural Design Partnership", "Energy-Efficient Structural Framing", "Custom Interior Millwork", "Foundation & Civil Engineering"],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    icon: "🏠"
  },
  {
    id: "commercial",
    title: "Commercial Build-Outs",
    subtitle: "Strategic Spaces for Business",
    description: "Maximize your business potential with spaces designed for productivity and brand impact. From retail storefronts to corporate headquarters, we manage the complex logistics and tight deadlines of modern commercial builds.",
    features: ["Retail & Office Fit-outs", "Industrial Renovations", "Code Compliance & Permitting", "ADA Accessibility Solutions"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
    icon: "🏢"
  },
  {
    id: "luxury-remodels",
    title: "Luxury Remodels",
    subtitle: "Elevate Your Current Space",
    description: "Transform your existing property into a masterpiece. Whether it's a historic restoration or a modern open-concept conversion, we specialize in seamless transitions that maintain structural integrity while providing modern luxury.",
    features: ["Open-Concept Conversions", "Historic Restorations", "Master Suite Additions", "High-End Material Sourcing"],
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=1000",
    icon: "🔨"
  },
  {
    id: "kitchen-bath",
    title: "Kitchen & Bath",
    subtitle: "The Heart of the Home",
    description: "Our kitchen and bathroom designs prioritize both aesthetic beauty and daily functionality. We use high-grade stone, custom cabinetry, and premium fixtures to turn these essential rooms into private sanctuaries.",
    features: ["Custom Cabinetry & Islands", "Spa-Style Master Baths", "Professional Kitchen Layouts", "Designer Lighting & Fixtures"],
    image: "https://images.unsplash.com/photo-1556911223-e153e9d37213?auto=format&fit=crop&q=80&w=1000",
    icon: "🚿"
  }
];

const ServicesPage: React.FC<ServicesPageProps> = ({ onBack, onContact }) => {
  return (
    <div className="bg-white">
      {/* Services Hero */}
      <section className="relative pt-40 pb-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=2000" 
            alt="Architecture" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="text-[#c5a059] font-bold mb-8 hover:text-white transition-colors flex items-center gap-2 uppercase tracking-widest text-xs"
          >
            ← Back to Home
          </button>
          <h1 className="serif-display text-5xl md:text-8xl font-medium text-white mb-6">Our Disciplines</h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed font-light">
            From the initial consultation to the final walkthrough, we deliver architectural excellence at every stage.
          </p>
        </div>
      </section>

      {/* Detailed Services Breakdown */}
      {detailedServices.map((service, index) => (
        <section key={service.id} className={`py-32 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
          <div className="container mx-auto px-6">
            <div className={`flex flex-col lg:flex-row items-center gap-16 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:w-1/2">
                <div className="relative group overflow-hidden">
                  <div className="absolute -inset-4 bg-[#c5a059]/5 rounded-none blur-2xl transition-all group-hover:bg-[#c5a059]/10"></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="relative w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute top-8 left-8 glass-dark border border-white/10 w-16 h-16 flex items-center justify-center text-3xl">
                    {service.icon}
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2">
                <h4 className="text-[#c5a059] font-bold uppercase tracking-[0.4em] text-[10px] mb-6">{service.subtitle}</h4>
                <h2 className="serif-display text-5xl font-medium text-slate-900 mb-8 leading-tight">{service.title}</h2>
                <p className="text-slate-500 text-xl leading-relaxed mb-10 font-light italic">
                  {service.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 mb-12">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-4">
                      <div className="w-5 h-5 border border-[#c5a059] text-[#c5a059] flex items-center justify-center text-[10px] font-bold">
                        ✓
                      </div>
                      <span className="text-slate-800 font-bold text-[10px] uppercase tracking-widest">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button 
                  onClick={onContact}
                  className="inline-block bg-[#0a0a0b] text-white px-12 py-6 rounded-none font-bold hover:bg-[#c5a059] hover:text-black transition-all shadow-2xl uppercase tracking-[0.2em] text-[10px]"
                >
                  REQUEST PROJECT QUOTE
                </button>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Trust Banner */}
      <section className="bg-[#0a0a0b] py-32 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="serif-display text-4xl md:text-6xl font-medium text-white mb-10">Bespoke Architectural Needs?</h2>
          <p className="text-white/40 mb-16 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Our capabilities extend far beyond this list. We handle complex site works, historic preservation, and high-fidelity smart integrations.
          </p>
          <button 
            onClick={onContact}
            className="bg-[#c5a059] text-black px-16 py-8 rounded-none font-bold hover:bg-white transition-all shadow-2xl uppercase tracking-[0.3em] text-[10px]"
          >
            CONTACT LEAD ARCHITECT
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;

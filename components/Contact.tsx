
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Elite Inquiry: ${formData.name}`;
    const bodyText = `Inquiry via Elite Build:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    window.location.href = `mailto:wmatlock999@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-40 bg-[#0a0a0b] text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-32">
          <div className="lg:w-1/2">
            <h4 className="text-[#c5a059] font-bold tracking-[0.5em] uppercase text-[10px] mb-12">Contact Us</h4>
            <h2 className="serif-display text-7xl md:text-9xl font-medium leading-[0.85] mb-16 italic">
              Let's build <br /> <span className="text-white/10">the future.</span>
            </h2>
            
            <div className="space-y-16">
              <div>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] block mb-4">Direct Line</span>
                <a href="tel:9792485986" className="text-4xl font-light hover:text-[#c5a059] transition-colors leading-none">(979) 248-5986</a>
              </div>
              <div>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] block mb-4">Official Email</span>
                <a href="mailto:wmatlock999@gmail.com" className="text-4xl font-light hover:text-[#c5a059] transition-colors leading-none truncate block max-w-full">wmatlock999@gmail.com</a>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="relative group">
                  <input 
                    name="name"
                    required
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 py-6 text-xl text-white outline-none focus:border-[#c5a059] transition-all font-light"
                    placeholder="Full Name"
                  />
                </div>
                <div className="relative group">
                  <input 
                    name="phone"
                    required
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 py-6 text-xl text-white outline-none focus:border-[#c5a059] transition-all font-light"
                    placeholder="Phone"
                  />
                </div>
              </div>
              <div className="relative group">
                <input 
                  name="email"
                  type="email"
                  required
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/10 py-6 text-xl text-white outline-none focus:border-[#c5a059] transition-all font-light"
                  placeholder="Email Address"
                />
              </div>
              <div className="relative group">
                <textarea 
                  name="message"
                  required
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/10 py-6 text-xl text-white outline-none focus:border-[#c5a059] transition-all h-32 resize-none font-light"
                  placeholder="Project Vision Details"
                />
              </div>
              
              <button type="submit" className="group relative w-full py-8 bg-[#c5a059] text-black font-bold text-xs tracking-[0.4em] uppercase transition-all hover:bg-white overflow-hidden">
                <span className="relative z-10">SUBMIT ENQUIRY</span>
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


import React from 'react';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'accessibility';
  onBack: () => void;
}

const LegalPage: React.FC<LegalPageProps> = ({ type, onBack }) => {
  const titles = {
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    accessibility: "Accessibility Statement"
  };

  const content = {
    privacy: "Your privacy is of the utmost importance to us. This policy details how Elite Build Solutions collects, uses, and protects any information that you provide when using this website. We are committed to ensuring that your privacy is protected. Should we ask you to provide certain information by which you can be identified, you can be assured that it will only be used in accordance with this privacy statement.",
    terms: "By accessing this website, you are agreeing to be bound by these website Terms and Conditions of Use, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law.",
    accessibility: "Elite Build Solutions is committed to providing a website that is accessible to the widest possible audience, regardless of technology or ability. We are actively working to increase the accessibility and usability of our website and in doing so adhere to many of the available standards and guidelines. Our goal is to ensure that everyone has full and equal access to our digital offerings."
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="relative pt-40 pb-24 bg-slate-900 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="text-amber-500 font-bold mb-8 hover:text-white transition-colors flex items-center gap-2 uppercase tracking-widest text-xs"
          >
            ← Back to Home
          </button>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight">{titles[type]}</h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="prose prose-slate prose-lg lg:prose-xl max-w-none">
            <p className="text-slate-600 leading-relaxed text-xl mb-12 italic border-l-4 border-amber-500 pl-8">
              Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
            <div className="space-y-8 text-slate-800 font-medium leading-loose">
              <p>{content[type]}</p>
              <p>For any questions regarding these documents, please contact us directly at <a href="mailto:wmatlock999@gmail.com" className="text-amber-600 font-black underline">wmatlock999@gmail.com</a>.</p>
              <div className="h-px bg-slate-100 w-full my-12"></div>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-widest">Section 1: General Provisions</h3>
              <p>Elite Build Solutions reserves the right to update these terms at any time. Continued use of the platform constitutes agreement to the updated policies. Our construction practices adhere to the highest industry standards of integrity and excellence.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegalPage;

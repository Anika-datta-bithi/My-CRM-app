import React from 'react';
import { HiHeart, HiArrowRight } from 'react-icons/hi'; // Uses hi icons, which are present based on previous prompts.

const UntappedHero = () => {
  return (
    <section className="bg-[#2D6A75] text-white py-24 px-6 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        
        {/* Top Tag/Label */}
        <div className="inline-flex items-center gap-2 px-4 py-1 border border-white/30 rounded-full mb-8 bg-white/5">
          <HiHeart className="text-white/80" size={16} />
          <span className="text-sm font-medium tracking-wide">Hiring That Makes a Difference</span>
        </div>
        
        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
          Start Hiring From Untapped <br className="hidden md:block" />
          Talent Pools <span className="text-[#D98B5F]">Today</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl text-white/90 max-w-3xl mb-12 leading-relaxed">
          Join 500+ employers building stronger, more diverse teams while earning tax <br className="hidden md:block" />
          credits and reducing turnover.
        </p>
        
        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-12 w-full sm:w-auto">
          <a 
            href="#" 
            className="w-full sm:w-auto bg-[#D95D39] hover:bg-[#C8502F] text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg"
          >
            Get Started Free
          </a>
          <a 
            href="#" 
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-white font-medium py-3 px-8 rounded-full text-lg border border-white/50 hover:bg-white/10"
          >
            Schedule a Demo
            <HiArrowRight size={20} />
          </a>
        </div>
        
        {/* Footer Subtext */}
        <p className="text-gray-200 text-sm tracking-wide">
          No credit card required • Free employer account • Cancel anytime
        </p>
        
      </div>
    </section>
  );
};

export default UntappedHero;
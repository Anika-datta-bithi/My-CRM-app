import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router';

const CaseHero = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), 300);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className={`relative w-full min-h-[80vh] flex items-center pt-20 pb-24 px-6 md:px-12 bg-[#fafbfc] transition-all duration-1000 ease-out font-sans ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="z-10">
          <h1 className="text-5xl text-left md:text-7xl font-bold text-[#1e293b] leading-[1.1] mb-8">
            Nonprofit Reentry <br />
            <span className="text-[#e29a3c] text-left">Technology Platform</span>
          </h1>
          
          <p className="text-slate-500 text-left text-xl md:text-2xl leading-relaxed max-w-xl mb-10">
            An all-in-one platform designed for nonprofits serving 
            justice-involved individuals — connecting case management, 
            job placement, and holistic support through one unified system.
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => navigate('/demo')}
              className="bg-[#d95d33] hover:bg-[#c44d28] text-white px-8 py-5 rounded-xl font-bold text-lg flex items-center gap-3 transition-all transform hover:scale-105 shadow-lg shadow-orange-200"
            >
              See It in Action
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
            
            <button 
              onClick={() => navigate('/solutions')}
              className="bg-white border border-slate-200 hover:border-slate-300 text-[#1e293b] px-8 py-5 rounded-xl font-bold text-lg transition-all shadow-sm"
            >
              View Nonprofit Solutions
            </button>
          </div>
        </div>

        {/* Right Dashboard Visual (Mockup) */}
        <div className="relative group">
          {/* Subtle Background Glow */}
          <div className="absolute -inset-4 bg-orange-100/50 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative bg-white border border-slate-200 rounded-[2rem] shadow-2xl overflow-hidden transform lg:rotate-[-1deg] transition-transform duration-500 group-hover:rotate-0">
            {/* Mockup Top Bar */}
            <div className="h-12 bg-slate-50 border-b border-slate-100 flex items-center px-6 gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
              </div>
            </div>

            {/* Simulated Screenshot Content */}
            <div className="p-1 bg-slate-100">
               <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400" 
                alt="Dashboard Mockup" 
                className="w-full h-auto rounded-xl shadow-inner"
              />
            </div>

            {/* Floating Reentry Navigator Badge */}
            <div className="absolute bottom-10 left-10 bg-white border border-slate-100 shadow-xl rounded-2xl p-4 flex items-center gap-3 animate-bounce-slow">
              <div className="bg-orange-50 p-2 rounded-lg">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-[#d95d33]">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <span className="font-bold text-[#1e293b]">Reentry Navigator</span>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            <div className="w-2 h-2 rounded-full bg-slate-300" />
            <div className="w-2 h-2 rounded-full bg-slate-300" />
            <div className="w-8 h-2 rounded-full bg-[#d95d33]" />
            <div className="w-2 h-2 rounded-full bg-slate-300" />
            <div className="w-2 h-2 rounded-full bg-slate-300" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default CaseHero;
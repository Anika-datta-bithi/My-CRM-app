import React from 'react';
// We use the base hooks from react-router
import { useNavigate } from 'react-router';

const Hero = () => {
  const navigate = useNavigate();

  const handleActionClick = () => {
    // Navigates to the verification route
    navigate('/verify-email');
  };

  const handleExploreClick = () => {
    // Navigates to the features route
    navigate('/features');
  };

  return (
    <section className="w-full bg-white py-12 px-6 md:px-16 lg:py-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="flex-1 text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
            From Street to <br />
            <span className="text-[#d95d30]">Stable Housing.</span> <br />
            <span className="text-[#d95d30]">No One Lost in Between.</span>
          </h1>
          
          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-lg leading-relaxed">
            Coordinated entry, shelter management, outreach, and rapid 
            rehousing in one HMIS-aligned platform — so every client 
            moves forward, not in circles.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleActionClick}
              className="bg-[#d95d30] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#bf4f28] transition-colors flex items-center justify-center group"
            >
              See It in Action
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            
            <button 
              onClick={handleExploreClick}
              className="bg-gray-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Explore Features
            </button>
          </div>
        </div>

        {/* Visual Content */}
        <div className="flex-1 relative w-full">
          <div className="rounded-2xl border border-slate-200 shadow-2xl overflow-hidden bg-white">
            <img 
              src="/dashboard-preview.png" 
              alt="Untapped Solutions Dashboard" 
              className="w-full h-auto"
            />
            
            {/* Overlay Label matching the SS */}
            <div className="absolute bottom-8 left-4 bg-white px-4 py-3 rounded-lg shadow-lg border border-slate-100 flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center">
                <span className="text-[#d95d30] text-xs">✨</span>
              </div>
              <span className="text-sm font-bold text-slate-700">Client & Household Records</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { useNavigate } from 'react-router';

const Overview = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full bg-[#f8fafc] py-20 px-6 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Copy and CTAs */}
        <div className="flex flex-col text-left space-y-8">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-[#0f172a] leading-[1.1] tracking-tight">
            Your Team Entered <br />
            This Work to Help <br />
            People. <span className="text-indigo-600">We</span> <br />
            <span className="text-indigo-600">Automate the Rest.</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-slate-500 max-w-xl leading-relaxed">
            The mission-aligned case management tool that identifies barriers, 
            triggers interventions, and gives your frontline staff 20+ hours 
            back every month — so no one falls through the cracks.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={() => navigate('/verify-email')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-10 rounded-2xl transition-all shadow-lg shadow-indigo-100 flex items-center group"
            >
              See It in Action 
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            
            <button 
              onClick={() => navigate('/how-it-works')}
              className="bg-white hover:bg-slate-50 text-slate-900 font-bold py-4 px-10 rounded-2xl border border-slate-200 transition-all shadow-sm"
            >
              How It Works
            </button>
          </div>
        </div>

        {/* Right Side: Dashboard Mockup */}
        <div className="relative">
          <div className="rounded-[32px] border border-slate-200 shadow-2xl overflow-hidden bg-white">
            <img 
              src="/referral-pipeline-preview.png" 
              alt="Referral Pipeline Dashboard" 
              className="w-full h-auto"
            />
            
            {/* Label Overlay */}
            <div className="absolute bottom-10 left-6 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
                <span className="text-indigo-600 text-xs">✨</span>
              </div>
              <span className="font-bold text-slate-800 text-sm">Referral Pipeline</span>
            </div>
          </div>

          {/* Carousel Pagination dots below the image */}
          <div className="flex justify-center gap-2 mt-8">
            <div className="w-2 h-2 rounded-full bg-slate-300"></div>
            <div className="w-6 h-2 rounded-full bg-indigo-600"></div>
            <div className="w-2 h-2 rounded-full bg-slate-300"></div>
            <div className="w-2 h-2 rounded-full bg-slate-300"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Overview;
import React from 'react';
import { useNavigate } from 'react-router';

const Footer = () => {
  const navigate = useNavigate();

  // Helper to handle navigation to a path based on lowercase name
  const handleNav = (name) => {
    const path = `/${name.toLowerCase().replace(/\s+/g, '-')}`;
    navigate(path);
  };

  return (
    <footer className="bg-[#f8fafc] pt-20 pb-12 px-6 lg:px-24 border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Branding & Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Tagline Column */}
          <div className="md:col-span-1">
            <p className="text-slate-500 text-sm leading-relaxed max-w-[200px]">
              Serving those who serve others. The mission-aligned platform built by practitioners, for practitioners.
            </p>
          </div>

          {/* Company Column */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-2">Company</h4>
            {['About Us', 'Careers', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => handleNav(item)}
                className="text-slate-600 hover:text-indigo-600 text-sm text-left transition-colors w-fit"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Solutions Column */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-2">Solutions</h4>
            {['Organizations', 'Employers', 'Government'].map((item) => (
              <button 
                key={item} 
                onClick={() => handleNav(item)}
                className="text-slate-600 hover:text-indigo-600 text-sm text-left transition-colors w-fit"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Resources & Connect Column */}
          <div className="grid grid-cols-1 gap-8">
            <div className="flex flex-col space-y-4">
              <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-2">Resources</h4>
              {['Compare Platforms', 'Blog', 'In the News', 'Impact Conference'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => handleNav(item)}
                  className="text-slate-600 hover:text-indigo-600 text-sm text-left transition-colors w-fit"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex flex-col space-y-4">
              <h4 className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-2">Connect</h4>
              <div className="flex gap-3">
                {['linkedin', 'instagram', 'youtube'].map((social) => (
                  <button 
                    key={social}
                    onClick={() => navigate(`/social/${social}`)}
                    className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm"
                  >
                    <span className="text-xs font-bold uppercase">{social[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Card: The "Ready to focus" box */}
        <div className="bg-white rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
              Ready to focus on people, not paperwork?
            </h3>
            <p className="text-slate-500 font-medium">
              See how Untapped can support your team in a 15-minute conversation.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <button 
              onClick={() => navigate('/verify-email')}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-10 rounded-2xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center group"
            >
              Let's Talk 
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            
            <button 
              onClick={() => navigate('/get-started-free')}
              className="w-full sm:w-auto bg-slate-50 hover:bg-slate-100 text-slate-900 font-bold py-4 px-10 rounded-2xl border border-slate-200 transition-all"
            >
              Get Started Free
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
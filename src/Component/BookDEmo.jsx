import React from 'react';
import { useNavigate } from 'react-router';

const BookDemo = () => {
  const navigate = useNavigate();

  const handleBooking = () => {
    navigate('/verify-email');
  };

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main CTA Container: Using a Gradient Indigo/Violet for a modern SaaS look */}
        <div className="bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] rounded-[32px] py-20 px-8 md:px-20 text-center shadow-2xl relative overflow-hidden">
          
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%" fill="none">
              <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="white" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#dots)" />
            </svg>
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              See How Homeless Services Teams <br className="hidden md:block" />
              Move People Home — Faster.
            </h2>
            
            <p className="text-indigo-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium">
              Join leading CoCs using automation to eliminate administrative 
              bottlenecks and prioritize human connection.
            </p>

            {/* CTA Button: High-contrast white/indigo for better accessibility */}
            <button 
              onClick={handleBooking}
              className="inline-flex items-center bg-white text-[#4f46e5] hover:bg-indigo-50 font-bold py-4 px-12 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-indigo-500/20 group"
            >
              Get Started with a Demo
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookDemo;
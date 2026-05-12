import React from 'react';
import { HiOutlineBriefcase } from 'react-icons/hi';
import { GiBrain } from 'react-icons/gi';
import { FiCheckCircle } from 'react-icons/fi';
import { HiOutlineArrowRight } from 'react-icons/hi';

const Step = ({ number, icon: Icon, title, description, showArrow }) => (
  <div className="flex flex-col items-center text-center px-6 group">
    {/* Icon & Badge Container */}
    <div className="relative mb-8">
      <div className="w-24 h-24 bg-[#e9f0f2] rounded-2xl flex items-center justify-center text-[#2d3748] transition-transform group-hover:scale-105">
        <Icon size={40} />
      </div>
      
      {/* Step Number Badge */}
      <div className="absolute -top-3 -right-3 w-9 h-9 bg-[#d95d39] text-white rounded-full flex items-center justify-center text-sm font-bold border-[3px] border-white shadow-sm">
        {number}
      </div>
      
      {/* Connecting Arrow */}
      {showArrow && (
        <div className="hidden lg:block absolute -right-20 top-1/2 -translate-y-1/2 text-gray-300">
          <HiOutlineArrowRight size={28} />
        </div>
      )}
    </div>

    {/* Content */}
    <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600 leading-relaxed max-w-[280px]">
      {description}
    </p>
  </div>
);

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      icon: HiOutlineBriefcase,
      title: "Post Jobs",
      description: "Create your free employer profile and post open positions in minutes. No setup fees, no commitments."
    },
    {
      number: 2,
      icon: GiBrain,
      title: "AI Matches Candidates",
      description: "Our AI recruiter works 24/7, analyzing transferable skills to surface work-ready candidates from 100+ partner programs."
    },
    {
      number: 3,
      icon: FiCheckCircle,
      title: "Review & Hire",
      description: "Review pre-screened candidates with readiness scores, schedule interviews, and hire with confidence — backed by a 90-day guarantee."
    }
  ];

  return (
    <section className="py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Top Branding & Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-2 text-[#2c7a7b] mb-4">
            <span className="text-xs">❤</span>
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold">Simple by Design</span>
          </div>
          <h2 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            How It Works
          </h2>
          <p className="text-gray-500 text-xl font-light">
            Three simple steps to access untapped talent pools and build stronger teams.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-4">
          {steps.map((step, index) => (
            <Step 
              key={index} 
              {...step} 
              showArrow={index !== steps.length - 1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
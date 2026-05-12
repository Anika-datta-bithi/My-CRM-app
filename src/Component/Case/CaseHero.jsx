import React from 'react';
// Using react-icons (specifically the Feather set for that clean look)
import { FiHeart, FiLink, FiTrendingUp } from 'react-icons/fi';
// Using the core react-router package
import { Router, Route, Link } from 'react-router';

const CaseHeros = () => {
  const features = [
    {
      icon: <FiHeart size={24} className="text-sky-600" />,
      title: "Mission-First Design",
      description: "Built by people with lived experience"
    },
    {
      icon: <FiLink size={24} className="text-sky-600" />,
      title: "Automation That Saves Time",
      description: "Reduce admin work, focus on clients"
    },
    {
      icon: <FiTrendingUp size={24} className="text-sky-600" />,
      title: "Prove Your Impact",
      description: "Real-time reporting for funders"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white font-sans">
      {/* Container matching image_af1b38.png styling */}
      <div className="max-w-6xl mx-auto border border-gray-200 rounded-[2rem] p-10 md:p-20 shadow-sm">
        <div className="max-w-4xl mx-auto text-center">
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight mb-8">
            What Is Nonprofit Case Management?
          </h1>

          <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-medium mb-16">
            Untapped Nonprofit Case Management is a mission-aligned platform designed to help 
            nonprofit organizations track clients across programs, coordinate services, automate 
            outcomes reporting, and prove impact — all within a unified system built for the people 
            you serve.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center md:items-start text-center md:text-left group">
                <div className="flex items-center gap-4 mb-3">
                  <span className="p-1">
                    {feature.icon}
                  </span>
                  <h3 className="text-xl font-bold text-slate-800">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-slate-500 text-base md:pl-[44px]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default CaseHeros;
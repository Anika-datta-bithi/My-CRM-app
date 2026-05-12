import React from 'react';
import { useNavigate } from 'react-router';
import { IoMdClose, IoMdCheckmark, IoMdArrowForward, IoMdHeart } from 'react-icons/io';

const HeroOverview = () => {
  const navigate = useNavigate();

  const handleNavigation = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const oldWayItems = [
    { title: "Just a Database", desc: "Records what already happened — staff still do all the thinking and follow-up" },
    { title: "Disconnected Teams", desc: "Workforce, housing, clinical, and development all in separate silos" },
    { title: "Clients Fall Through Cracks", desc: "No one knows a client is at risk until it's too late" },
    { title: "Corporate Tech, Nonprofit Budget", desc: "Built for Fortune 500 companies, force-fit onto your mission" },
  ];

  const newWayItems = [
    "Automates outcomes — not just workflows",
    "All teams unified under one system",
    "Risk surfaced before clients disengage",
    "Built by practitioners with lived experience",
  ];

  return (
    <section className="max-w-6xl mx-auto p-6 font-sans mb-20">
      <div className="relative flex flex-col md:flex-row gap-6 items-stretch">
        
        {/* Left Card: The Old Way */}
        <div className="flex-1 bg-[#f8fafc] border border-slate-200 rounded-2xl p-8">
          <div className="inline-block px-4 py-1 rounded-full bg-slate-200 text-slate-600 text-sm font-medium mb-8">
            The Old Way
          </div>
          
          <div className="space-y-8">
            {oldWayItems.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                  <IoMdClose className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg leading-snug">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transition Arrow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex w-14 h-14 rounded-full bg-white border border-slate-200 items-center justify-center shadow-lg">
          <IoMdArrowForward className="w-6 h-6 text-[#1a5d6a]" />
        </div>

        {/* Right Card: With Untapped */}
        <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-8 shadow-xl shadow-slate-100">
          <button 
            onClick={(e) => handleNavigation(e, '/product')}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#e6f0f1] text-[#1a5d6a] text-sm font-medium mb-6 hover:bg-[#d8e8e9] transition-colors border-none cursor-pointer"
          >
            <IoMdHeart className="w-4 h-4" />
            With Untapped
          </button>

          <div className="relative overflow-hidden rounded-xl mb-8 group">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
              alt="Collaboration" 
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a5d6a]/90 via-[#1a5d6a]/40 to-transparent flex flex-col justify-end p-6 text-white text-left">
              <h3 className="text-xl font-bold mb-1">Moving People Forward</h3>
              <p className="text-xs opacity-90 font-light">
                Barriers identified · Interventions triggered · Outcomes automated
              </p>
            </div>
          </div>

          <ul className="space-y-4 list-none p-0">
            {newWayItems.map((item, index) => (
              <li key={index} className="flex items-center gap-3 text-[#1e293b] font-semibold text-left">
                <IoMdCheckmark className="w-6 h-6 text-[#1a5d6a] flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default HeroOverview;
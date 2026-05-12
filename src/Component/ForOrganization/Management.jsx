import React from 'react';
import { useNavigate } from 'react-router';
import { 
  HiOutlineLightBulb, 
  HiOutlineExclamationTriangle, 
  HiOutlineCheckCircle, 
  HiOutlineClock 
} from 'react-icons/hi2'; // Using Heroicons 2 set
import { GiBrain } from 'react-icons/gi'; // For the brain icon in the badge

const Management = () => {
  const navigate = useNavigate();

  const handleNavigation = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const features = [
    {
      title: "Surfaces Risk Early",
      desc: "Detects when clients are falling behind — before it becomes a crisis your staff discovers too late.",
      icon: <HiOutlineExclamationTriangle className="w-6 h-6 text-[#1a5d6a]" />,
    },
    {
      title: "Triggers Interventions",
      desc: "Automatically initiates the right support based on barrier patterns — housing, employment, clinical, or all three.",
      icon: <GiBrain className="w-6 h-6 text-[#1a5d6a]" />,
    },
    {
      title: "Tracks Barrier Removal",
      desc: "Monitors progress on each barrier in real time and adjusts action plans as circumstances change.",
      icon: <HiOutlineCheckCircle className="w-6 h-6 text-[#1a5d6a]" />,
    },
    {
      title: "Automates Follow-Ups",
      desc: "No more missed check-ins. Every client stays connected. Your team focuses on people, not reminders.",
      icon: <HiOutlineClock className="w-6 h-6 text-[#1a5d6a]" />,
    },
  ];

  return (
    <section className="w-full py-20 px-4 bg-white font-sans">
      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <button
          onClick={(e) => handleNavigation(e, '/future')}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 bg-white text-[#1a5d6a] text-sm font-medium mb-8 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <GiBrain className="text-orange-500" />
          The Future of Case Management
        </button>

        <h2 className="text-4xl md:text-6xl font-bold text-[#1e293b] mb-4 tracking-tight">
          Autonomous Case Management.
          <span className="block text-slate-300">Not Just a Better Spreadsheet.</span>
        </h2>

        <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
          Most tools make you record what already happened. Untapped moves clients 
          forward — identifying barriers, triggering the right interventions, and keeping no one waiting.
        </p>
      </div>

      {/* Features Grid Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-start text-left"
          >
            <div className="mb-6 p-2">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-[#1e293b] mb-4">
              {feature.title}
            </h3>
            <p className="text-slate-500 leading-relaxed text-sm md:text-base">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Management;
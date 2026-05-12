import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { HiOutlineDocumentText, HiOutlineHeart } from 'react-icons/hi2';
import { GiBrain } from 'react-icons/gi';
import { FiDollarSign } from 'react-icons/fi';
import { IoMdHeart } from 'react-icons/io';

const Ecosystem = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const handleNavigation = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Trigger visibility after a 0.3s delay as requested
          setTimeout(() => {
            setIsVisible(true);
          }, 300);
        }
      },
      { threshold: 0.1 } // Triggers when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const capabilities = [
    {
      title: "Autonomous Case Management",
      desc: "Identifies barriers, triggers interventions, builds resumes, and sends job referrals — moving clients forward without waiting on staff.",
      icon: <GiBrain className="w-6 h-6 text-[#1a5d6a]" />,
      link: "/autonomous"
    },
    {
      title: "Client Management",
      desc: "Not a database that stores records — a system that moves people forward. Every barrier, every milestone, every next step — visible and actionable.",
      icon: <HiOutlineDocumentText className="w-6 h-6 text-[#1a5d6a]" />,
      link: "/client-management"
    },
    {
      title: "Donor Management",
      desc: "Connect donor dollars directly to barrier removal and client outcomes. Show funders the people their investment moved forward.",
      icon: <FiDollarSign className="w-6 h-6 text-[#1a5d6a]" />,
      link: "/donors"
    },
    {
      title: "Volunteer Coordination",
      desc: "Match volunteers to real client needs — mentorship, job coaching, transportation — and track the barriers they help remove.",
      icon: <HiOutlineHeart className="w-6 h-6 text-[#1a5d6a]" />,
      link: "/volunteers"
    },
  ];

  return (
    <section 
      ref={sectionRef} 
      className="w-full py-24 px-4 bg-white font-sans overflow-hidden"
    >
      {/* Header Content */}
      <div className={`max-w-4xl mx-auto text-center mb-16 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mb-6">
          One Ecosystem. Every Barrier Addressed.
        </h2>
        <p className="text-slate-500 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Eight capabilities working together to remove barriers and prove impact — automatically.
        </p>
        
        <button
          onClick={(e) => handleNavigation(e, '/platform')}
          className="inline-flex items-center gap-2 text-[#1a5d6a] font-semibold hover:underline bg-transparent border-none cursor-pointer"
        >
          <IoMdHeart className="w-5 h-5" />
          Untapped Case Management Platform
        </button>
      </div>

      {/* Animated Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {capabilities.map((item, index) => (
          <div 
            key={index} 
            style={{ transitionDelay: `${index * 100}ms` }}
            className={`p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-700 ease-out 
              ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
          >
            <div className="mb-8">{item.icon}</div>
            <h3 className="text-xl font-bold text-[#1e293b] mb-4 leading-tight">
              {item.title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              {item.desc}
            </p>
            
            {item.link === "/autonomous" && (
              <button 
                onClick={(e) => handleNavigation(e, item.link)}
                className="text-[#1a5d6a] font-bold text-sm inline-flex items-center gap-1 bg-transparent border-none cursor-pointer hover:gap-2 transition-all"
              >
                Learn More <span className="text-lg">→</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Ecosystem;
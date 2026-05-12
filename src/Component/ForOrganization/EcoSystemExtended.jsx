import React from 'react';
import { useNavigate } from 'react-router';
import { HiOutlineBriefcase, HiOutlineChartBar, HiOutlineShare } from 'react-icons/hi2';
import { VscHubot } from 'react-icons/vsc';

const EcosystemExtended = () => {
  const navigate = useNavigate();

  const handleNavigation = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const secondaryFeatures = [
    {
      title: "Automatic Job Referrals & Resumes",
      desc: "Clients are automatically matched to employers, resumes are built from case data, and referrals go out — no manual work required.",
      icon: <HiOutlineBriefcase className="w-6 h-6 text-[#1a5d6a]" />,
      link: "/jobs",
      hasLearnMore: true
    },
    {
      title: "Grant Tracking & Funder Reporting",
      desc: "When barriers are removed autonomously, reporting writes itself. 98% data accuracy because the outcomes are real, not manually entered.",
      icon: <HiOutlineChartBar className="w-6 h-6 text-[#1a5d6a]" />,
      link: "/reporting"
    },
    {
      title: "Cross-Unit Collaboration",
      desc: "Workforce, housing, clinical, and development teams moving the same clients forward — not duplicating data in separate silos.",
      icon: <HiOutlineShare className="w-6 h-6 text-[#1a5d6a]" />,
      link: "/collaboration"
    },
    {
      title: "Digital Ecosystem",
      desc: "We don't hold your data — we move it forward. Clients flow between your org, employers, and community partners seamlessly.",
      icon: <VscHubot className="w-6 h-6 text-[#1a5d6a]" />,
      link: "/ecosystem"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto p-6 font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {secondaryFeatures.map((feature, index) => (
          <div
            key={index}
            className={`
              p-8 bg-white border border-slate-100 rounded-3xl text-left flex flex-col
              transition-all duration-300 ease-in-out delay-100
              hover:scale-105 hover:shadow-2xl hover:shadow-slate-200 hover:z-10
              cursor-default
            `}
          >
            <div className="mb-8">
              {feature.icon}
            </div>
            
            <h3 className="text-xl font-bold text-[#1e293b] mb-4 leading-tight">
              {feature.title}
            </h3>
            
            <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
              {feature.desc}
            </p>

            {feature.hasLearnMore && (
              <button
                onClick={(e) => handleNavigation(e, feature.link)}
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

export default EcosystemExtended;
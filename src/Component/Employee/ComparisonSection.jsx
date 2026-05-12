import React from 'react';
import { HiX, HiCheck, HiHeart } from 'react-icons/hi';

const ComparisonRow = ({ negative, positive }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
    {/* Negative Side */}
    <div className="flex items-center p-6 bg-[#f8fafb] rounded-2xl border border-gray-100">
      <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 mr-4">
        <HiX size={18} />
      </div>
      <p className="text-[#2d3748] font-medium leading-tight">{negative}</p>
    </div>

    {/* Positive Side */}
    <div className="flex items-center p-6 bg-[#f8fafb] rounded-2xl border border-gray-100">
      <div className="flex-shrink-0 w-8 h-8 bg-[#d0e2e2] rounded-full flex items-center justify-center text-[#2c7a7b] mr-4">
        <HiCheck size={18} />
      </div>
      <p className="text-[#2d3748] font-medium leading-tight">{positive}</p>
    </div>
  </div>
);

const ComparisonSection = () => {
  const data = [
    {
      negative: "Can't fill open roles fast enough",
      positive: "Access 10,000+ pre-screened, work-ready candidates actively seeking employment"
    },
    {
      negative: "High turnover drains your budget",
      positive: "Our candidates show 85% retention — they're motivated, trained, and supported"
    },
    {
      negative: "Traditional job boards deliver unqualified applicants",
      positive: "Every candidate is referred by a trusted nonprofit or workforce program with verified readiness"
    },
    {
      negative: "Compliance concerns slow down hiring",
      positive: "Built-in conviction conflict screening keeps you compliant while maximizing your candidate pool"
    },
    {
      negative: "Missing out on tax incentives",
      positive: "Earn up to $9,600 per eligible hire through WOTC — we handle the paperwork"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Header Content */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-[#2c7a7b] mb-4">
            <HiHeart className="text-sm" />
            <span className="text-xs uppercase tracking-widest font-bold">A Better Way to Hire</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a202c] mb-6 leading-tight">
            Stop Struggling With Traditional Hiring. <span className="text-[#2c7a7b]">Start Building Stronger Teams.</span>
          </h2>
          
          <p className="text-gray-500 text-lg">
            Access a talent pool your competitors are missing.
          </p>
        </div>

        {/* Comparison List */}
        <div className="mt-12">
          {data.map((item, index) => (
            <ComparisonRow 
              key={index}
              negative={item.negative}
              positive={item.positive}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ComparisonSection;
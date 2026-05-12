import React, { useState, useMemo } from 'react';
// Using 'hi' instead of 'hi2' for better compatibility
import { 
  HiOutlineBriefcase, 
  HiOutlineArrowRight, 
  HiX, 
  HiCheck, 
  HiHeart, 
  HiStar,
  HiOutlineTrendingUp,
  HiOutlineCurrencyDollar,
  HiOutlineUsers,
  HiOutlineBookmark,
  HiOutlineBadgeCheck 
} from 'react-icons/hi'; 
import { GiBrain } from 'react-icons/gi';
import { FiCheckCircle } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';

// --- SUB-COMPONENT: HOW IT WORKS (image_8f5c1d.png) ---
const Step = ({ number, icon: Icon, title, description, showArrow }) => (
  <div className="flex flex-col items-center text-center px-6 group">
    <div className="relative mb-8">
      <div className="w-24 h-24 bg-[#e9f0f2] rounded-2xl flex items-center justify-center text-[#2d3748]">
        <Icon size={40} />
      </div>
      <div className="absolute -top-3 -right-3 w-9 h-9 bg-[#d95d39] text-white rounded-full flex items-center justify-center text-sm font-bold border-[3px] border-white">
        {number}
      </div>
      {showArrow && (
        <div className="hidden lg:block absolute -right-20 top-1/2 -translate-y-1/2 text-gray-300">
          <HiOutlineArrowRight size={28} />
        </div>
      )}
    </div>
    <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600 leading-relaxed max-w-[280px]">{description}</p>
  </div>
);

// --- SUB-COMPONENT: COMPARISON (image_8f51b4.png / image_8f519b.png) ---
const ComparisonRow = ({ negative, positive }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
    <div className="flex items-center p-6 bg-[#f8fafb] rounded-2xl border border-gray-100">
      <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 mr-4">
        <HiX size={18} />
      </div>
      <p className="text-[#2d3748] font-medium">{negative}</p>
    </div>
    <div className="flex items-center p-6 bg-[#f8fafb] rounded-2xl border border-gray-100">
      <div className="flex-shrink-0 w-8 h-8 bg-[#d0e2e2] rounded-full flex items-center justify-center text-[#2c7a7b] mr-4">
        <HiCheck size={18} />
      </div>
      <p className="text-[#2d3748] font-medium">{positive}</p>
    </div>
  </div>
);

const UntappedLandingPage = () => {
  // ROI CALCULATOR STATE (image_856b94.png)
  const [hires, setHires] = useState(10);
  const [salary, setSalary] = useState(45000);
  const [turnover, setTurnover] = useState(60);

  const results = useMemo(() => {
    const wotcSavings = hires * 9600;
    const turnoverSavings = Math.max(0, ((turnover - 37) / 100) * hires * (salary * 0.33));
    const caseMgmtValue = hires * 1200;
    const totalSavings = wotcSavings + turnoverSavings + caseMgmtValue - 4990 + 2500;
    return { wotcSavings, turnoverSavings, caseMgmtValue, totalSavings, roi: ((totalSavings / 4990) * 100).toFixed(0) };
  }, [hires, salary, turnover]);

  return (
    <div className="min-h-screen font-sans antialiased text-slate-900 bg-white">
      
      {/* 1. HOW IT WORKS SECTION */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-2 text-[#2c7a7b] mb-4">
              <HiHeart size={14} />
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold">Simple by Design</span>
            </div>
            <h2 className="text-5xl font-extrabold mb-6">How It Works</h2>
            <p className="text-gray-500 text-xl">Three simple steps to access untapped talent pools.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <Step number={1} icon={HiOutlineBriefcase} title="Post Jobs" description="Create your free employer profile and post open positions in minutes." showArrow={true} />
            <Step number={2} icon={GiBrain} title="AI Matches Candidates" description="Our AI recruiter works 24/7, analyzing transferable skills." showArrow={true} />
            <Step number={3} icon={FiCheckCircle} title="Review & Hire" description="Review pre-screened candidates and hire with confidence." showArrow={false} />
          </div>
        </div>
      </section>

      {/* 2. COMPARISON SECTION */}
      <section className="py-24 bg-white border-t border-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-[#2c7a7b] mb-4">
              <HiHeart /> <span className="text-xs uppercase tracking-widest font-bold">A Better Way to Hire</span>
            </div>
            <h2 className="text-4xl font-bold mb-6">Stop Struggling. <span className="text-[#2c7a7b]">Start Building.</span></h2>
          </div>
          <ComparisonRow negative="Can't fill open roles fast enough" positive="Access 10,000+ pre-screened, work-ready candidates" />
          <ComparisonRow negative="High turnover drains your budget" positive="Our candidates show 85% retention — they're supported" />
          <ComparisonRow negative="Compliance concerns slow down hiring" positive="Built-in conviction conflict screening keeps you compliant" />
        </div>
      </section>

      {/* 3. ROI CALCULATOR SECTION */}
      <section className="py-24 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Calculate Your ROI</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
              <div className="mb-10">
                <label className="block font-bold mb-4">Hires per Year: {hires}</label>
                <input type="range" min="1" max="100" value={hires} onChange={(e) => setHires(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2c7a7b]" />
              </div>
              <div className="mb-10">
                <label className="block font-bold mb-4">Annual Salary: ${salary.toLocaleString()}</label>
                <input type="number" value={salary} onChange={(e) => setSalary(Number(e.target.value))} className="w-full p-4 border rounded-xl" />
              </div>
              <div className="bg-[#f0f4f8] p-6 rounded-2xl text-sm italic">
                Note: Justice-impacted candidates show 38% lower turnover with support.
              </div>
            </div>
            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-10 text-center">
                <div className="text-6xl font-black text-[#2c7a7b] mb-2">${results.totalSavings.toLocaleString()}</div>
                <div className="bg-[#f3f4f6] inline-block px-6 py-2 rounded-full font-bold text-sm mb-8">{results.roi}% ROI</div>
                <div className="text-left space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <HiOutlineCurrencyDollar className="text-[#2c7a7b]" size={20} />
                        <span>WOTC Tax Credits</span>
                    </div>
                    <span className="text-[#2c7a7b] font-bold">+${results.wotcSavings.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <HiOutlineUsers className="text-[#2c7a7b]" size={20} />
                        <span>Turnover Savings</span>
                    </div>
                    <span className="text-[#2c7a7b] font-bold">+${results.turnoverSavings.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SUCCESS STORIES (image_8f4db9.png) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#fef7e7] text-[#9a6e12] rounded-full border border-[#fbebc4] font-bold text-xs uppercase tracking-wider">
              <HiStar /> Employer Success Stories
            </div>
            <h2 className="text-4xl font-bold mt-6">Real Employers. Real Results.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
              <FaQuoteLeft className="text-gray-100 mb-6" size={40} />
              <p className="italic text-gray-600 mb-8">"The quality of candidates is consistently higher than any traditional job board. These are people who show up ready to work and stay."</p>
              <div className="pt-6 border-t border-gray-50">
                <h4 className="font-bold">HR Director</h4>
                <p className="text-[#2c7a7b] font-bold flex items-center gap-2 mt-2"><HiOutlineTrendingUp /> 92% Retention</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default UntappedLandingPage;
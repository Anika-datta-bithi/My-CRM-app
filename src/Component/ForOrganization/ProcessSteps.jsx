import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { HiOutlineDatabase, HiOutlineCheckCircle } from 'react-icons/hi';
import { VscHubot } from 'react-icons/vsc';
import { GiBrain } from 'react-icons/gi';
import { IoMdFlash } from 'react-icons/io';

const ProcessSteps = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Scroll observer with 0.3s delay
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), 300);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      id: 1,
      label: "Intake",
      title: "Step 1: Intake",
      description: "Clients enter the system and every barrier is flagged instantly — housing, employment, clinical, legal — nothing gets missed.",
      icon: <HiOutlineDatabase />,
      autoFeatures: [
        "Digital intake captures barriers across 12+ categories",
        "Eligibility surfaced across every program automatically",
        "Individual Action Plans generated on the spot",
        "Works on any device — in the office, field, or inside facilities"
      ],
      next: "Move Forward"
    },
    {
      id: 2,
      label: "Move Forward",
      title: "Step 2: Move Forward",
      description: "Automated workflows handle the paperwork so your team can focus on the person, not the process.",
      icon: <VscHubot />,
      autoFeatures: [
        "Smart task assignments based on priority",
        "Real-time progress tracking for staff",
        "Instant document generation",
        "Automated scheduling and reminders"
      ],
      next: "Remove Barriers"
    },
    {
      id: 3,
      label: "Remove Barriers",
      title: "Step 3: Remove Barriers",
      description: "The system actively triggers resources and referrals to clear obstacles as soon as they appear.",
      icon: <GiBrain />,
      autoFeatures: [
        "Direct connection to community resource networks",
        "Triggered interventions for high-risk flags",
        "Automated referral tracking and follow-up",
        "Barrier resolution status updates"
      ],
      next: "Prove Impact"
    },
    {
      id: 4,
      label: "Prove Impact",
      title: "Step 4: Prove Impact",
      description: "Data-driven insights prove exactly how your program is changing lives with 98% accuracy.",
      icon: <IoMdFlash />,
      autoFeatures: [
        "Real-time funder reporting dashboards",
        "Outcome verification and data auditing",
        "Longitudinal impact tracking",
        "Instant ROI and success rate visualizations"
      ],
      next: "Back to Start"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className={`max-w-6xl mx-auto py-20 px-4 font-sans transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      {/* Header text from image_693892.png */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#1e293b] mb-4">How Untapped Moves Your Clients Forward</h2>
        <p className="text-slate-500 max-w-3xl mx-auto">
          Click each step to see how the case management tool removes barriers and proves impact — without adding work for your staff.
        </p>
      </div>

      {/* Stepper Timeline from image_693892.png */}
      <div className="relative mb-24 px-10">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-200 -translate-y-1/2" />
        <div className="relative flex justify-between items-center">
          {steps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(index)}
              className="flex flex-col items-center group relative z-10 transition-all duration-300 delay-100"
            >
              <div className={`
                w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all duration-300
                ${activeStep === index ? 'bg-[#1a5d6a] text-white shadow-lg' : 'bg-white border border-slate-200 text-slate-400 group-hover:border-[#1a5d6a] group-hover:text-[#1a5d6a]'}
              `}>
                {step.icon}
                {/* Number Badge */}
                <span className={`
                  absolute -top-1 -right-1 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center
                  ${activeStep === index ? 'bg-[#e26a3c] text-white' : 'bg-slate-200 text-slate-500'}
                `}>
                  {step.id}
                </span>
              </div>
              <span className={`mt-4 font-bold text-sm transition-colors ${activeStep === index ? 'text-[#1a5d6a]' : 'text-slate-400'}`}>
                {step.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Content Section from image_641219.png */}
      <div className="flex flex-col md:flex-row gap-12 items-start transition-all duration-500 ease-in-out">
        {/* Left Side: Summary */}
        <div className="flex-1">
          <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center text-3xl text-[#1a5d6a] mb-8">
            {steps[activeStep].icon}
          </div>
          <h3 className="text-3xl font-bold text-[#1e293b] mb-6">{steps[activeStep].title}</h3>
          <p className="text-slate-500 text-lg leading-relaxed mb-8">
            {steps[activeStep].description}
          </p>
        </div>

        {/* Right Side: What Happens Automatically */}
        <div className="flex-1 bg-white border border-slate-100 rounded-3xl p-10 shadow-sm relative overflow-hidden">
          <h4 className="text-xs font-bold text-[#1a5d6a] tracking-widest uppercase mb-6">What Happens Automatically</h4>
          <ul className="space-y-5">
            {steps[activeStep].autoFeatures.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 text-[#1e293b] leading-tight font-medium">
                <HiOutlineCheckCircle className="text-[#1a5d6a] w-6 h-6 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-10 pt-6 border-t border-slate-100">
            <button 
              onClick={() => setActiveStep((activeStep + 1) % steps.length)}
              className="text-[#1a5d6a] font-bold flex items-center gap-2 hover:gap-3 transition-all cursor-pointer bg-transparent border-none"
            >
              Next: {steps[activeStep].next} <span className="text-xl">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
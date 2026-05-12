import React from 'react';

const features = [
  {
    title: "Detect Disengagement Early",
    description: "Flags clients missing check-ins, appointments, or housing milestones before they cycle back to the street.",
    icon: (
      <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  },
  {
    title: "Trigger Housing Pathways",
    description: "Automatically routes clients to shelter, RRH, PSH, or diversion based on assessment and acuity.",
    icon: (
      <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    title: "Track Stability Outcomes",
    description: "Monitors housing retention, income, and barriers in real time — proves what worked, for which population.",
    icon: (
      <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: "Automate Case Follow-Ups",
    description: "Stability check-ins, recertifications, and partner hand-offs run on schedule — no missed touchpoints.",
    icon: (
      <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

const Breadcrumb = () => {
  return (
    <section className="bg-[#fcfdfd] py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Subtitle with Heart Icon */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="text-[#3c6e71] text-sm">❤️</span>
          <span className="text-[#3c6e71] font-semibold text-sm uppercase tracking-wide">
            Built for Outreach Teams & CoCs
          </span>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-[#1a2b3c] mb-6">
          Autonomous Case Management for Homeless Services
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-lg md:text-xl max-w-3xl mx-auto mb-16 leading-relaxed">
          The platform watches every client, every barrier, every housing milestone — so 
          your team can focus on the people in front of them.
        </p>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-left flex flex-col h-full"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              
              {/* Feature Title */}
              <h3 className="text-xl font-bold text-[#1a2b3c] mb-4 leading-snug">
                {feature.title}
              </h3>
              
              {/* Feature Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Breadcrumb;
import React from 'react';

const careFeatures = [
  {
    title: "Coordinated Entry & Assessment",
    description: "Centralized intake with VI-SPDAT/SPDAT-style assessments, prioritization, and by-name list management — clients enter once and flow forward.",
    icon: (
      <svg className="w-5 h-5 text-[#3c6e71]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    )
  },
  {
    title: "Shelter & Bed Management",
    description: "Real-time bed availability, check-in/check-out, and length-of-stay tracking across emergency, transitional, and bridge housing.",
    icon: (
      <svg className="w-5 h-5 text-[#3c6e71]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )
  },
  {
    title: "Rapid Rehousing & PSH",
    description: "Move clients from shelter to permanent housing with automated barrier removal, landlord matching, and housing stability tracking.",
    icon: (
      <svg className="w-5 h-5 text-[#3c6e71]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  },
  {
    title: "Street Outreach",
    description: "Mobile-first encounter logging, geotagged engagement, and follow-up automation so no one is lost between contacts.",
    icon: (
      <svg className="w-5 h-5 text-[#3c6e71]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    title: "Households & Family Units",
    description: "Manage individuals, families, and youth as connected households — children, partners, and dependents tracked together.",
    icon: (
      <svg className="w-5 h-5 text-[#3c6e71]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    )
  },
  {
    title: "HMIS-Aligned Reporting",
    description: "Built around HUD data standards. Generate APRs, CAPERs, and custom reports with one-click export simplified for your local workflow.",
    icon: (
      <svg className="w-5 h-5 text-[#3c6e71]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    )
  }
];

const CareNeeds = () => {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a2b3c] mb-6">
            Everything Your Continuum of Care Needs
          </h2>
          <p className="text-gray-500 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            One unified system across coordinated entry, shelter, outreach, and rehousing 
            — replacing the spreadsheets and disconnected tools.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {careFeatures.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-start"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 bg-[#eef6f6] rounded-xl flex items-center justify-center mb-8">
                {feature.icon}
              </div>
              
              {/* Feature Title */}
              <h3 className="text-2xl font-bold text-[#1a2b3c] mb-5">
                {feature.title}
              </h3>
              
              {/* Feature Description */}
              <p className="text-gray-500 leading-relaxed text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareNeeds;
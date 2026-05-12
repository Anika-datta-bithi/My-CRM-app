import React, { useState, useEffect } from 'react';
import * as FeatherIcons from 'react-icons/fi';

const Features = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Fetching from the public folder
    fetch('./Features.json')
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => console.error('Error loading features:', error));
  }, []);

  if (!data) return <div className="text-center p-10">Loading...</div>;

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 font-sans">
      <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">
        {data.sectionTitle}
      </h2>

      {/* Responsive Grid: 1 col on mobile, 2 on tablet, 4 on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.features.map((feature) => {
          // Dynamically resolve the icon component
          const IconComponent = FeatherIcons[feature.icon];

          return (
            <div 
              key={feature.id} 
              className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow bg-white flex flex-col items-start"
            >
              <div className="text-cyan-600 mb-4 text-2xl">
                {IconComponent ? <IconComponent /> : <FeatherIcons.FiCircle />}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <button className="inline-flex items-center px-6 py-3 border border-gray-300 rounded-lg text-slate-700 font-medium hover:bg-gray-50 transition-colors">
          {data.buttonText}
          <FeatherIcons.FiArrowRight className="ml-2" />
        </button>
      </div>
    </section>
  );
};

export default Features;
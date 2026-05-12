import React from 'react';

const ImpactComparison = () => {
  const stats = [
    { value: "20+", label: "Hours saved monthly per staff member" },
    { value: "40%", label: "Faster reporting speed" },
    { value: "3x", label: "More clients served without adding staff" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 font-sans text-slate-800">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-6 text-slate-900">Why It Matters</h2>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Nonprofit teams using Untapped save <span className="font-bold text-slate-800">20+ hours per month</span> in data entry and reporting. 
          Organizations track client progress and referrals in <span className="font-bold text-slate-800">real time</span> — improving retention and engagement.
        </p>
      </div>

      {/* Comparison Cards */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {/* Before Card */}
        <div className="bg-red-50/30 border border-red-100 rounded-2xl p-8">
          <span className="inline-block bg-red-500 text-white px-4 py-1.5 rounded-lg font-semibold mb-6">
            Before Untapped
          </span>
          <ul className="space-y-4">
            {['Multiple spreadsheets and paper files', 'Lost referrals and missed follow-ups', 'Days spent on funder reports'].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-600">
                <span className="text-red-500 mt-1">✕</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* After Card */}
        <div className="bg-cyan-50/30 border border-cyan-100 rounded-2xl p-8">
          <span className="inline-block bg-[#1a535c] text-white px-4 py-1.5 rounded-lg font-semibold mb-6">
            After Untapped
          </span>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-slate-700">
              <span className="text-cyan-600 mt-1">✓</span>
              <span>Unified platform with <span className="font-bold">real-time client data</span></span>
            </li>
            <li className="flex items-start gap-3 text-slate-700">
              <span className="text-cyan-600 mt-1">✓</span>
              <span><span className="font-bold">Automated reminders</span> keep cases on track</span>
            </li>
            <li className="flex items-start gap-3 text-slate-700">
              <span className="text-cyan-600 mt-1">✓</span>
              <span><span className="font-bold">Funder reports in minutes, not days</span></span>
            </li>
          </ul>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white border border-slate-100 shadow-sm rounded-xl p-10 text-center">
            <div className="text-[#1a535c] text-5xl font-bold mb-2">{stat.value}</div>
            <p className="text-slate-500 text-sm leading-snug">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImpactComparison;
import React from 'react';

const BreadcrumbOverview = () => {
  return (
    <nav className="w-full py-16 px-4 bg-white flex flex-col items-center text-center font-sans">
      
      {/* Small Top Label with Heart Icon */}
      <div className="flex items-center justify-center gap-2 mb-6 text-[#1a5d6a] font-medium">
        <svg 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          className="w-4 h-4"
          aria-hidden="true"
        >
          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001z" />
        </svg>
        <span className="text-sm tracking-wide uppercase">A Better Way Forward</span>
      </div>

      {/* Main Headline */}
      <h1 className="text-4xl md:text-5xl font-bold text-[#1e293b] leading-tight max-w-5xl">
        Traditional Tools Record Activity.{" "}
        <span className="text-[#1a5d6a]">Untapped Moves People Forward.</span>
      </h1>

      {/* Description Subtext */}
      <p className="mt-6 text-lg md:text-xl text-slate-500 max-w-3xl leading-relaxed">
        What used to take four disconnected systems and endless manual work — now 
        happens automatically, so your team can focus on what matters.
      </p>
      
    </nav>
  );
};

export default BreadcrumbOverview;
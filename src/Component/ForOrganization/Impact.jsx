import React, { useEffect, useState, useRef } from 'react';

const ImpactAndTrust = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({ staff: 0, hours: 0, accuracy: 0, states: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
            startCounters();
          }, 300);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const startCounters = () => {
    const duration = 2000;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);

    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const easeOutQuad = t => t * (2 - t);
      const currentProgress = easeOutQuad(progress);

      setCounts({
        staff: Math.floor(currentProgress * 300),
        hours: Math.floor(currentProgress * 20),
        accuracy: Math.floor(currentProgress * 98),
        states: Math.floor(currentProgress * 15),
      });

      if (frame === totalFrames) clearInterval(timer);
    }, frameRate);
  };

  const stats = [
    { 
      label: "Frontline staff using it daily", 
      value: `${counts.staff}+`, 
      // User icon SVG
      icon: (
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      )
    },
    { 
      label: "Hours given back monthly", 
      value: `${counts.hours}+`, 
      // Globe icon SVG
      icon: (
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.001 9.001 0 017.893 4.653M12 3a9.001 9.001 0 00-7.893 4.653m15.786 0A8.959 8.959 0 0118 12c0 1.285-.27 2.498-.714 3.5m-14.572 0A8.959 8.959 0 016 12c0-1.285.27-2.498.714-3.5m10.572 0a11.963 11.963 0 00-10.572 0" />
        </svg>
      )
    },
    { 
      label: "Automated data accuracy", 
      value: `${counts.accuracy}%`, 
      // Trending Up icon SVG
      icon: (
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.5 4.5L21.75 7.5M21.75 7.5V12m0-4.5H17.25" />
        </svg>
      )
    },
    { 
      label: "States served", 
      value: `${counts.states}+`, 
      // Chart icon SVG
      icon: (
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
        </svg>
      )
    },
  ];

  const partners = [
    "CoreCivic", "CASES", "LOHM", "Urban League of Atlanta", "Starting Over Inc.", "NM Reentry Center"
  ];

  return (
    <section ref={sectionRef} className="w-full py-24 bg-white font-sans overflow-hidden">
      
      {/* Impact Section - image_296753.png */}
      <div className={`max-w-6xl mx-auto text-center mb-32 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mb-4">
          Real Impact. Measured Automatically.
        </h2>
        <p className="text-slate-400 text-lg mb-16">
          Numbers that matter to the people doing the work.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className="text-[#1a5d6a] mb-6 transition-transform duration-300 group-hover:scale-110">
                {stat.icon}
              </div>
              <div className="text-5xl font-bold text-[#1e293b] mb-3 tracking-tight">
                {stat.value}
              </div>
              <p className="text-slate-500 text-sm md:text-base max-w-[160px] leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Section - image_29673b.png */}
      <div className={`max-w-7xl mx-auto text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h4 className="text-xs font-bold text-[#94a3b8] tracking-[0.25em] uppercase mb-14">
          Trusted by organizations including
        </h4>
        
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 mb-14 px-6">
          {partners.map((partner, i) => (
            <span 
              key={i} 
              className="text-[#64748b] text-xl md:text-2xl font-semibold opacity-70 hover:opacity-100 transition-all duration-300 cursor-default grayscale hover:grayscale-0"
            >
              {partner}
            </span>
          ))}
        </div>

        <div className="inline-block px-6 py-2 rounded-full bg-slate-50">
           <p className="text-[#1a5d6a] font-bold text-sm tracking-wide">
            + 100+ Partner Organizations Nationwide
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImpactAndTrust;
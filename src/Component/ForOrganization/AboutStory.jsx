import React, { useEffect, useState, useRef } from 'react';
import { HiCheck, HiHeart } from 'react-icons/hi2';

const AboutStory = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Trigger entry animation after 0.3s
          setTimeout(() => setIsVisible(true), 300);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const values = [
    {
      title: "Mission-Aligned, Not Corporate",
      desc: "This isn't Salesforce dressed up for nonprofits. It's technology born from the work itself."
    },
    {
      title: "Practitioner-Led Design",
      desc: "Every screen, every workflow was designed by people who've done case management — not just studied it."
    },
    {
      title: "Digital Equity at the Core",
      desc: "Works inside facilities, offline, and in under-resourced communities where connectivity isn't guaranteed."
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className={`max-w-7xl mx-auto py-24 px-6 font-sans transition-all duration-1000 ease-out 
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
    >
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        
        {/* Left Side: Images (Based on image_2999e5.png) */}
        <div className="w-full lg:w-1/2 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" 
              alt="Team working together" 
              className="w-full h-[500px] object-cover"
            />
          </div>
          {/* Subtle accent border matching the orange heart */}
          <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-4 border-b-4 border-[#e26a3c] rounded-bl-3xl -z-10" />
        </div>

        {/* Right Side: Content (Based on image_2999e5.png) */}
        <div className="w-full lg:w-1/2">
          <div className="flex items-center gap-2 text-[#e26a3c] font-semibold mb-6">
            <HiHeart className="w-5 h-5 fill-current" />
            <span className="text-sm uppercase tracking-widest">Our Story</span>
          </div>

          <h2 className="text-4xl text-right md:text-5xl font-bold text-[#1e293b] leading-tight mb-8">
            Built by Practitioners. <br />
            <span className="text-[#1a5d6a]">Not a Corporate Lab.</span>
          </h2>

          <p className="text-slate-500 text-right text-lg leading-relaxed mb-12">
            Our team includes former case workers, reentry leaders, and people with lived experience — 
            formerly incarcerated individuals who know what it means when someone falls through the cracks.
          </p>

          {/* Value List */}
          <div className="space-y-8 mb-16">
            {values.map((val, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-[#e6f0f1] flex items-center justify-center transition-colors group-hover:bg-[#1a5d6a]">
                  <HiCheck className="text-[#1a5d6a] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1e293b] text-lg mb-1">{val.title}</h4>
                  <p className="text-slate-500 leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Founder Testimonial (Based on image_2999e3.png) */}
          <div className={`mt-12 pt-12 border-t border-slate-100 italic transition-all duration-700 delay-500 
            ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <p className="text-slate-500 text-right text-xl leading-relaxed mb-6">
              "When nonprofits spend hours on paperwork instead of people, something is broken. 
              We built Untapped to fix that — to give frontline staff their purpose back."
            </p>
            <div className="not-italic">
              <span className="block text-right font-bold text-[#1e293b] text-lg">
                — Andre Peart, Founder & CEO
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
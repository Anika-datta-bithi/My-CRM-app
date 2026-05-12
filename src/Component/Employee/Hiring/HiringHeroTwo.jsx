import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';

const HiringHeroTwo = () => {
  return (
    <section className="bg-[#f8f9fa] py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Title Animation */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-[#1a2b3c] mb-6 tracking-tight"
        >
          Ready to Give Second Chances — and Get Results?
        </motion.h2>

        {/* Subtitle Animation */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Join 500+ employers who are hiring smarter, saving money, and making a difference.
        </motion.p>

        {/* Buttons Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col items-center gap-6"
        >
          {/* Main CTA */}
          <button className="bg-[#2a5d67] hover:bg-[#1f464d] text-white font-semibold py-3 px-8 rounded-full flex items-center gap-2 transition-all duration-300 shadow-md">
            Get Started Free <HiOutlineArrowNarrowRight className="text-xl" />
          </button>

          {/* Secondary Link */}
          <a 
            href="#" 
            className="text-[#2a5d67] font-medium border-b border-[#2a5d67] hover:text-[#1f464d] hover:border-[#1f464d] transition-colors flex items-center gap-1"
          >
            Or schedule a demo →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HiringHeroTwo;
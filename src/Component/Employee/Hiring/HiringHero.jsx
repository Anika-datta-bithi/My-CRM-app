import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const HiringHero = () => {
  return (
    <section className="relative w-full min-h-[600px] bg-[#2D5A61] flex items-center overflow-hidden px-6 py-16 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Second <br />
            Chance Hiring <br />
            <span className="text-[#F2994A]">Is Smart Hiring.</span>
          </h1>
          
          <p className="mt-8 text-lg md:text-xl text-gray-200 max-w-xl leading-relaxed">
            Companies across America are discovering that fair chance hiring isn't just 
            the right thing to do — it's a competitive advantage. Lower turnover, 
            tax credits, and access to the largest untapped talent pool in the country.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-10 flex items-center gap-3 bg-[#E66B33] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors hover:bg-[#d15a28]"
          >
            Start Hiring <FiArrowRight size={20} />
          </motion.button>
        </motion.div>

        {/* Right Visuals */}
        <div className="relative h-full min-h-[400px] flex justify-center items-center">
          {/* Main Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full aspect-square max-w-[500px] bg-white/10 rounded-3xl overflow-hidden border border-white/20 backdrop-blur-sm shadow-2xl"
          >
            <div className="absolute inset-0 flex items-center justify-center text-white/30 italic px-10 text-center">
              [ Community worker and client collaborating together at a community center ]
            </div>
            
            {/* Quote Card Overlay */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute bottom-6 left-6 right-6 md:-left-10 md:right-auto md:w-80 bg-[#1A3A3F]/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl"
            >
              <p className="text-white font-medium text-lg italic leading-snug">
                "We finally have time to focus on what matters — helping people move forward."
              </p>
              <p className="mt-4 text-gray-400 text-sm font-semibold uppercase tracking-wider">
                — Workforce Development Director, NYC
              </p>
            </motion.div>
          </motion.div>
          
          {/* Decorative Background Elements */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#F2994A]/10 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
};

export default HiringHero;
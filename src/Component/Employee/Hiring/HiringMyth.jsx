import React from 'react';
import { motion } from 'framer-motion';
import { FiSlash, FiCheckCircle } from 'react-icons/fi';

const HiringMyth = () => {
  const myths = [
    {
      myth: "People with records aren't reliable",
      truth: "Studies show fair chance hires have equal or better attendance and performance — 85% retention proves it."
    },
    {
      myth: "It's too risky for my industry",
      truth: "Our conviction conflict screening ensures you only see candidates cleared for your specific roles and industry requirements."
    },
    {
      myth: "The hiring process is complicated",
      truth: "Post a job, receive matched candidates, review, and hire. Our platform handles compliance and screening automatically."
    },
    {
      myth: "There aren't enough qualified candidates",
      truth: "Over 10,000 work-ready candidates from 100+ nonprofit and government workforce programs are waiting to be discovered."
    },
    {
      myth: "My customers won't approve",
      truth: "78% of consumers prefer to support companies with inclusive hiring practices. Fair chance hiring is increasingly a brand advantage."
    }
  ];

  return (
    <section className="bg-[#F9FAFB] py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl text-left font-bold text-[#1A3A3F] mb-4 tracking-tight">
            Myths vs. Reality
          </h2>
          <p className="text-left text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Let's clear up the misconceptions holding employers back from their next great hire.
          </p>
        </div>

        {/* Myth/Truth Rows */}
        <div className="space-y-4">
          {myths.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col md:flex-row overflow-hidden rounded-2xl border border-gray-200 shadow-sm transition-all hover:shadow-md"
            >
              {/* Myth Column (Left) */}
              <div className="flex-1 bg-[#FDF2F2] p-6 md:p-8 flex items-center gap-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <FiSlash className="text-[#E05D5D]" size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#E05D5D] block mb-1">
                    Myth
                  </span>
                  <p className="text-[#1A3A3F] font-semibold text-lg leading-snug">
                    {item.myth}
                  </p>
                </div>
              </div>

              {/* Truth Column (Right) */}
              <div className="flex-[1.4] bg-[#EEF5F6] p-6 md:p-8 flex items-center gap-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <FiCheckCircle className="text-[#4F8B94]" size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#4F8B94] block mb-1">
                    Truth
                  </span>
                  <p className="text-gray-700 leading-relaxed text-[15px]">
                    {item.truth}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HiringMyth;
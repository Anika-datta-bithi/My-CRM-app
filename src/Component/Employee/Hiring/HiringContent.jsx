import React from 'react';
import { motion } from 'framer-motion';
import { FiDollarSign, FiTrendingUp, FiUsers } from 'react-icons/fi';

const HiringContent = () => {
  const cards = [
    {
      icon: <FiDollarSign className="text-teal-700 w-6 h-6" />,
      title: "Up to $9,600 in Tax Credits",
      description: "Qualify for the Work Opportunity Tax Credit (WOTC) for every eligible hire. We help you identify and file — no extra paperwork on your end."
    },
    {
      icon: <FiTrendingUp className="text-teal-700 w-6 h-6" />,
      title: "85% Retention Rate",
      description: "Second chance employees consistently show higher loyalty and lower turnover. They've worked hard for this opportunity and they show it."
    },
    {
      icon: <FiUsers className="text-teal-700 w-6 h-6" />,
      title: "10,000+ Work-Ready Candidates",
      description: "Access a talent pool your competitors are ignoring. Pre-screened, trained, and referred by trusted community organizations."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3, // Start animation after 0.3s
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A3A3F] mb-6">
            Why Second Chance Hiring Works
          </h2>
          <p className="text-gray-500 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            The data is clear: fair chance hiring delivers measurable business value while 
            creating lasting community impact.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-[#F8F9FA] p-8 rounded-3xl border border-gray-100 flex flex-col h-full hover:shadow-lg transition-shadow duration-300"
            >
              <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center shadow-sm mb-8">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1A3A3F] mb-4">
                {card.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HiringContent;
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FeatherIcons from 'react-icons/fi';

const UntappedFeatures = () => {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    // Fetching from the public folder
    fetch('/Untapped.json')
      .then((res) => res.json())
      .then((data) => setFeatures(data))
      .catch((err) => console.error("Error loading features:", err));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-white py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A3A3F]">
            How Untapped Makes It Easy
          </h2>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {features.map((item) => {
            // Dynamically resolve the icon component
            const IconComponent = FeatherIcons[item.icon] || FeatherIcons.FiInfo;

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="flex items-start gap-6 p-8 rounded-[32px] border border-gray-100 bg-[#F9FBFC] hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex-shrink-0 mt-1">
                  <IconComponent className="text-[#2D5A61] w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#1A3A3F] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-lg leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default UntappedFeatures;
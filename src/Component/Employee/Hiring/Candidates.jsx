import React from 'react';
import { motion } from 'framer-motion';
import { 
  MdFavoriteBorder, 
  MdSchool, 
  MdCheckCircleOutline, 
  MdPsychology, 
  MdWorkOutline,
  MdArrowForward
} from 'react-icons/md';

const steps = [
  {
    id: 1,
    icon: <MdFavoriteBorder size={24} className="text-[#3a6d8c]" />,
    title: "Community org enrolls client",
    description: "Reentry, shelter, workforce program",
  },
  {
    id: 2,
    icon: <MdSchool size={24} className="text-[#3a6d8c]" />,
    title: "Training & preparation",
    description: "Skills, soft skills, certifications",
  },
  {
    id: 3,
    icon: <MdCheckCircleOutline size={24} className="text-[#3a6d8c]" />,
    title: "Work readiness verified",
    description: "Case manager endorsement",
  },
  {
    id: 4,
    icon: <MdPsychology size={24} className="text-[#3a6d8c]" />,
    title: "AI matches to your jobs",
    description: "Skills, location, compliance",
  },
  {
    id: 5,
    icon: <MdWorkOutline size={24} className="text-[#3a6d8c]" />,
    title: "You review & hire",
    description: "Full context on every candidate",
  },
];

const Candidates = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-[#1a2b3c] mb-4">
            How Candidates Reach You
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-16">
            Every candidate goes through a rigorous preparation pipeline before you ever see their profile.
          </p>
        </motion.div>

        {/* Steps Container */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="flex flex-col items-center group"
            >
              {/* Step Number and Connector */}
              <div className="flex items-center justify-center w-full mb-6 relative">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#f0f7f9] text-[#1a2b3c] font-semibold text-lg border border-[#e2eff3]">
                  {step.id}
                </div>
                
                {/* Connector Arrow (Desktop only) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute left-[calc(50%+2rem)] w-full">
                    <MdArrowForward className="text-gray-300" size={20} />
                  </div>
                )}
              </div>

              {/* Icon Section */}
              <div className="mb-4 transition-transform group-hover:scale-110 duration-300">
                {step.icon}
              </div>

              {/* Text Section */}
              <h3 className="text-[#1a2b3c] font-bold text-base mb-2 px-2">
                {step.title}
              </h3>
              <p className="text-gray-400 text-sm leading-snug px-2">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Candidates;
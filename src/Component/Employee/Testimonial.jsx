import React from 'react';
import { HiStar } from 'react-icons/hi';
import { HiOutlineArrowTrendingUp } from 'react-icons/hi2';
import { FaQuoteLeft } from 'react-icons/fa';

const TestimonialCard = ({ quote, author, title, company, stat }) => (
  <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex flex-col h-full">
    {/* Quote Icon */}
    <div className="text-gray-200 mb-6">
      <FaQuoteLeft size={40} />
    </div>

    {/* Quote Text */}
    <p className="text-[#4a5568] italic text-lg leading-relaxed mb-8 flex-grow">
      "{quote}"
    </p>

    {/* Divider */}
    <div className="h-[1px] bg-gray-100 w-full mb-6"></div>

    {/* Footer Info */}
    <div>
      <h4 className="text-[#1a202c] font-bold text-xl mb-1">{author || title}</h4>
      <p className="text-gray-400 text-sm mb-4">{company}</p>
      
      {/* Stat Badge */}
      <div className="flex items-center gap-2 text-[#2c7a7b] font-bold text-sm">
        <HiOutlineArrowTrendingUp size={18} />
        <span>{stat}</span>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const stories = [
    {
      quote: "We've hired 47 candidates through Untapped Solutions over the past year. Not only have they been excellent employees, but we've also qualified for over $250,000 in tax credits.",
      title: "Regional Manager",
      company: "National Logistics Company",
      stat: "47 hires"
    },
    {
      quote: "The quality of candidates we receive is consistently higher than any traditional job board. These are people who show up ready to work and stay.",
      title: "HR Director",
      company: "Manufacturing Firm",
      stat: "92% retention"
    },
    {
      quote: "Untapped made fair-chance hiring simple. The AI matching saved our team hours every week, and the partner referrals gave us confidence in every candidate.",
      title: "Talent Acquisition Lead",
      company: "Regional Restaurant Group",
      stat: "3x faster hiring"
    }
  ];

  return (
    <section className="py-24 bg-[#fcfdfd]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#fef7e7] text-[#9a6e12] rounded-full mb-6 border border-[#fbebc4]">
            <HiStar className="text-sm" />
            <span className="text-xs font-bold uppercase tracking-wider">Employer Success Stories</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a202c]">
            Real Employers. Real Results.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <TestimonialCard key={index} {...story} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
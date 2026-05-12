import React, { useState } from 'react';
import { Link, useLocation } from 'react-router'; 
import { FaChevronDown, FaRegSun } from 'react-icons/fa';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  // Navigation configuration with specific paths requested
  const navConfig = [
    { name: 'Home', path: '/' },
    {
      name: 'For Organizations',
      path: '/organizations',
      dropdown: [
        { name: 'Overview', path: '/overview' },
        { name: 'Case Management', path: '/case' },
      ],
    },
    {
      name: 'For Employers',
      path: '/employers',
      dropdown: [
        { name: 'Overview', path: '/employee' },
        { name: 'Second Chance Hiring', path: '/hiring' },
        { name: 'Hiring the Untapped', path: '/hiringTwo' },
      ],
    },
    {
      name: 'For Government',
      path: '/government',
      dropdown: [
        { name: 'Overview', path: '/government/overview' },
        { name: 'Workforce', path: '/workforce' },
        { name: 'Reentry & Criminal Justice', path: '/reentry' },
        { name: 'Homeless Services', path: '/service' },
        { name: 'Partner Platform', path: '/partner' },
      ],
    },
    {
      name: 'Resources',
      path: '/resources',
      dropdown: [
        { name: 'Compare Platforms', path: '/compare' },
        { name: 'Case Studies', path: '/case-studies' },
        { name: 'Blog', path: '/blog' },
        { name: 'Untapped Academy', path: '/academy' },
        { name: 'In the News', path: '/news' },
      ],
    },
  ];

  // Helper function to check if a path is active
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full bg-white border-b border-gray-100 z-50">
      <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo/Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#fdf2f0] rounded-full flex items-center justify-center">
             <span className="text-[#D95D30] font-bold text-xl">U</span>
          </div>
          <div className="flex flex-col leading-none select-none">
            <span className="text-[#0a2e36] font-black tracking-[0.2em] text-[12px] uppercase">Untapped</span>
            <span className="text-[#0a2e36] text-[10px] font-semibold opacity-80">SOLUTIONS</span>
          </div>
        </div>

        {/* Main Nav Items */}
        <div className="hidden xl:flex items-center gap-8">
          {navConfig.map((item) => (
            <div 
              key={item.name}
              className="relative h-20 flex items-center"
              onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={item.path}
                className={`flex items-center gap-1.5 text-[15px] font-bold transition-all duration-200 ${
                  isActive(item.path) ? 'text-[#D95D30]' : 'text-[#334155] hover:text-[#D95D30]'
                }`}
              >
                {item.name}
                {item.dropdown && (
                  <FaChevronDown 
                    className={`text-[9px] mt-0.5 transition-transform duration-300 ${
                      activeDropdown === item.name ? 'rotate-180' : ''
                    }`} 
                  />
                )}
              </Link>

              {/* Custom Dropdown Rendering */}
              {item.dropdown && activeDropdown === item.name && (
                <div className="absolute top-20 left-[-20px] w-64 bg-white border border-gray-100 rounded-b-xl shadow-2xl py-4 overflow-hidden">
                  {item.dropdown.map((subItem) => (
                    <Link
                      key={subItem.name}
                      to={subItem.path}
                      className={`block px-6 py-3 text-[14px] font-semibold transition-colors ${
                        isActive(subItem.path) 
                          ? 'text-[#D95D30] bg-orange-50' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-[#D95D30]'
                      }`}
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-5">
          <button className="text-slate-400 hover:text-[#D95D30] transition-colors text-xl p-2">
            <FaRegSun />
          </button>
          
          <Link 
            to="/login" 
            className="text-[#334155] font-bold text-sm px-2 hover:text-[#D95D30]"
          >
            Login
          </Link>

          <Link 
            to="/get-started" 
            className="border-2 border-slate-100 text-slate-800 px-6 py-2.5 rounded-xl font-bold text-[14px] hover:border-slate-300 transition-all"
          >
            Get Started
          </Link>

          <Link 
            to="/demo" 
            className="bg-[#D95D30] text-white px-6 py-2.5 rounded-xl font-bold text-[14px] hover:bg-[#c44b22] transition-shadow shadow-lg shadow-orange-100"
          >
            Book a Demo
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
"use client";
import React, { useState } from 'react';
import { RoughNotation } from 'react-rough-notation';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const navLinks = [
    { name: 'About', link: '#' },
    { name: 'Our Product', link: '#' },
    { name: 'Community Board', link: '#' },
    { name: 'Pricing', link: '#' },
    { name: 'FAQ', link: '#' },
  ];

  return (
    <header className="w-full bg-[#E96B33] text-white px-6 md:px-12 py-4 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* --- Left Brand Section --- */}
        <div className="flex flex-col">
          <a href="#" className="text-lg md:text-xl font-bold tracking-wider">
            FOLLOW. ART
          </a>
          <span className="text-xs md:text-sm text-white/90 font-light">
            One Practice. One Card
          </span>
        </div>

        {/* --- Mobile Hamburger Button --- */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none z-50"
          aria-label="Toggle Menu"
        >
          <span className={`w-6 h-0.5 bg-white transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-0.5 bg-white transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-0.5 bg-white transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>

        {/* --- Navigation Links & Actions --- */}
        <nav className={`
          absolute md:relative top-full left-0 w-full md:w-auto 
          bg-[#E96B33] md:bg-transparent 
          flex flex-col md:flex-row items-center 
          gap-6 md:gap-8 py-8 md:py-0 
          shadow-lg md:shadow-none transition-all duration-300 ease-in-out
          ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible md:opacity-100 md:visible'}
        `}>
          <ul className="flex flex-col md:flex-row items-center gap-6 md:gap-8 text-sm md:text-base font-medium">
            {navLinks.map((item, index) => (
              <li 
                key={index} 
                className="group relative inline-block cursor-pointer"
                onMouseEnter={() => setHoveredItem(`nav-${index}`)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <RoughNotation 
                  type="highlight" 
                  show={hoveredItem === `nav-${index}`}
                  color="black" 
                  strokeWidth={18} 
                  iterations={2}
                  animationDuration={800}
                  padding={[2, 6]}
                >
                  <a href={item.link} className="relative z-10 transition-opacity">
                    {item.name}
                  </a>
                </RoughNotation>
              </li>
            ))}
          </ul>

          {/* Right side auth links */}
          <div className="flex items-center gap-6 text-sm md:text-base font-medium pt-4 md:pt-0 border-t md:border-t-0 border-white/20 w-4/5 md:w-auto justify-center">
            <div 
              className="group relative inline-block cursor-pointer"
              onMouseEnter={() => setHoveredItem('login')}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <RoughNotation type="highlight" show={hoveredItem === 'login'} color="black" strokeWidth={18} iterations={2} animationDuration={800} padding={[2, 6]}>
                <a href="#" className="relative z-10 transition-opacity">Login</a>
              </RoughNotation>
            </div>
            <div 
              className="group relative inline-block cursor-pointer"
              onMouseEnter={() => setHoveredItem('join')}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <RoughNotation type="highlight" show={hoveredItem === 'join'} color="black" strokeWidth={18} iterations={2} animationDuration={800} padding={[2, 6]}>
                <a href="#" className="relative z-10 transition-opacity">Join</a>
              </RoughNotation>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftBoxRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftBoxRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        rightContentRef.current?.children || [],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="about"
      ref={containerRef}
      className="relative w-full min-h-[calc(100vh-72px)] md:h-[calc(100vh-88px)] bg-[#A3A89E] text-black overflow-hidden flex items-center justify-center px-6 md:px-16 py-12 md:py-0 "
    >
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center h-full">
        
        {/* --- Left Side: Clean Image Container (No Background Style) --- */}
        <div 
          ref={leftBoxRef}
          className="relative w-full h-[35vh] md:h-[70vh] rounded-3xl overflow-hidden  flex items-center justify-center"
        >
          <img 
            src="/image.png" 
            alt="About Visual" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* --- Right Side: Content & Key Points --- */}
        <div ref={rightContentRef} className="flex flex-col justify-center space-y-4 md:space-y-6">
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[0.9] uppercase text-black">
            Market Research & Analytics
          </h1>

          <div className="space-y-1.5 md:space-y-2 text-sm md:text-lg font-medium text-black/80">
            <p>• Market Research Intern at eStatus.</p>
            <p>• Analyzing consumer behavior & business trends.</p>
            <p>• Expertise in Excel, SQL, Power BI & Tableau.</p>
          </div>

          <p className="text-xs md:text-sm text-black/70 leading-relaxed max-w-lg">
            Passionate business analyst bridging raw data with actionable business insights. Specializing in requirements analysis, data visualization, and turning complex metrics into growth opportunities.
          </p>

          <div className="pt-2">
            <a 
              href="#contact" 
              className="inline-flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full text-sm font-bold tracking-wide hover:bg-black/80 transition shadow-lg"
            >
              <span>Let's Connect</span>
              <svg className="w-4 h-4 rotate-[-45deg]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
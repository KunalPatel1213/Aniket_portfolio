"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Skills = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardBoxRef = useRef<HTMLDivElement>(null);

  const skillsList = [
    {
      id: '1',
      title: 'Business Analysis & Guestimate',
      category: 'Core Competency',
      description: 'Applying structured problem-solving, estimations, and analytical frameworks to solve ambiguous business challenges and drive optimal business decisions.'
    },
    {
      id: '2',
      title: 'Case Studies',
      category: 'Strategic Analysis',
      description: 'Conducting in-depth evaluations of business scenarios, identifying growth bottlenecks, and formulating data-backed recommendations.'
    },
    {
      id: '3',
      title: 'User Acceptance Testing (UAT)',
      category: 'Quality Assurance',
      description: 'Designing test scenarios and validating product features against user requirements to ensure smooth deployment and usability.'
    },
    {
      id: '4',
      title: 'Business Process Mapping',
      category: 'Process Optimization',
      description: 'Visualizing current workflows and identifying optimization opportunities to streamline organizational efficiencies.'
    },
    {
      id: '5',
      title: 'Software Requirements Development',
      category: 'Requirements Engineering',
      description: 'Gathering, analyzing, and documenting clear, unambiguous software requirements for cross-functional engineering teams.'
    },
    {
      id: '6',
      title: 'FRD & BRD',
      category: 'Documentation',
      description: 'Creating comprehensive Functional Requirement Documents (FRD) and Business Requirement Documents (BRD) to bridge business goals with technical execution.'
    },
    {
      id: '7',
      title: 'Figma & draw.io',
      category: 'Design & Wireframing',
      description: 'Utilizing modern design and diagramming tools to build wireframes, user flow diagrams, and architectural charts.'
    },
    {
      id: '8',
      title: 'Competitive Analysis',
      category: 'Market Research',
      description: 'Benchmarking industry competitors to identify market gaps, product positioning advantages, and strategic opportunities.'
    }
  ];

  // GSAP entrance animations when the page/section comes into view
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance animation
      gsap.fromTo(
        headerRef.current,
        { y: -60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Card box entrance animation
      gsap.fromTo(
        cardBoxRef.current,
        { scale: 0.85, y: 50, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? skillsList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === skillsList.length - 1 ? 0 : prev + 1));
  };

  const currentSkill = skillsList[currentIndex];

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-[calc(100vh-72px)] md:h-[calc(100vh-88px)] bg-[#7A8B95] text-black overflow-hidden flex flex-col items-center justify-center px-4 md:px-16 py-12"
    >
      
      {/* --- Giant Background Heading --- */}
      <div ref={headerRef} className="absolute top-6 md:top-10 text-center select-none pointer-events-none w-full overflow-hidden">
        <h1 className="text-[14vw] sm:text-[15vw] md:text-[13vw] font-black tracking-tighter uppercase text-black/10 whitespace-nowrap leading-none">
          EXPERTISE
        </h1>
      </div>

      {/* --- Main Interactive Carousel Card Container --- */}
      <div ref={cardBoxRef} className="relative z-10 max-w-2xl w-full flex flex-col items-center justify-center mt-8 md:mt-0">
        
        <div className="relative w-full bg-white text-black p-6 sm:p-8 md:p-12 rounded-3xl shadow-2xl min-h-[300px] sm:min-h-[320px] md:min-h-[360px] flex flex-col justify-between border border-black/15">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSkill.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="flex flex-col h-full justify-between"
            >
              <div>
                <span className="bg-[#E96B33] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                  {currentSkill.category}
                </span>
                <h2 className="text-xl sm:text-2xl md:text-4xl font-black tracking-tight mt-4 uppercase text-black">
                  {currentSkill.title}
                </h2>
                <p className="text-black/80 text-xs sm:text-sm md:text-base mt-3 md:mt-4 leading-relaxed">
                  {currentSkill.description}
                </p>
              </div>

              <div className="mt-6 md:mt-8 pt-4 border-t border-black/10 flex justify-between items-center text-xs font-bold text-black/50">
                <span>SKILL 0{currentIndex + 1} / 0{skillsList.length}</span>
                <span className="tracking-widest uppercase">ANIKET PATEL</span>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* --- Navigation Controls (Prev / Next Buttons) --- */}
        <div className="flex items-center justify-between w-full max-w-xs mt-6">
          <button
            onClick={handlePrev}
            className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold tracking-wide hover:bg-black/80 transition shadow-md cursor-pointer"
          >
            <span>← Prev</span>
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold tracking-wide hover:bg-black/80 transition shadow-md cursor-pointer"
          >
            <span>Next →</span>
          </button>
        </div>

      </div>

    </section>
  );
};

export default Skills;
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Project = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      id: '1',
      title: 'Inventory Management System',
      category: 'Business Analysis & Case Study',
      description: 'End-to-end BA case study to automate manual inventory tracking via Excel. Delivered complete functional documentation, process flow mapping, wireframes, dashboard KPIs, and UAT test cases.',
      tools: ['BRD / SRD', 'Figma', 'Draw.io', 'RTM', 'Power BI', 'Excel']
    },
    {
      id: '2',
      title: 'Heart Disease Analysis Dashboard',
      category: 'Healthcare Data Analysis',
      description: 'Analyzed healthcare data to understand patient survival rates, death events, diabetes impact, cancer cases, and age-group trends. Built KPI cards, interactive reports, and a dark theme dashboard layout.',
      tools: ['Power BI', 'Data Cleaning', 'DAX Basics', 'Dashboard Design']
    },
    {
      id: '3',
      title: 'Conditional Bar Chart & Slicer Report',
      category: 'Interactive Visuals',
      description: 'Built an interactive dashboard where charts change dynamically based on the selected employee or filter, improving user-friendliness and dashboard storytelling.',
      tools: ['Conditional Formatting', 'Interactive Slicers', 'Dynamic Bar Charts', 'Power BI']
    },
    {
      id: '4',
      title: 'Interactive Sales Dashboard',
      category: 'Business Intelligence',
      description: 'Completed a multi-page interactive Sales Dashboard featuring KPI cards for Sales, Budget & Growth, monthly sales trends, segment/category insights, and advanced data modeling.',
      tools: ['Power BI', 'DAX Measures', 'Data Modeling', 'Multi-page Navigation']
    }
  ];

  // GSAP entrance animation when the project section comes into view
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left title and text animation
      gsap.fromTo(
        leftContentRef.current?.children || [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Right grid cards animation
      gsap.fromTo(
        cardsRef.current?.children || [],
        { scale: 0.8, opacity: 0, y: 40 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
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

  return (
    <section 
      id="project"
      ref={sectionRef}
      className="relative w-full min-h-[calc(100vh-72px)] md:h-[calc(100vh-88px)] bg-[#A3A89E] text-black overflow-hidden flex items-center justify-center px-6 md:px-16 py-12"
    >
      
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full">
        
        {/* --- Left Side: Heading & Subtitle with GSAP entrance --- */}
        <div ref={leftContentRef} className="flex flex-col justify-center space-y-6">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-black">
            PROJECTS<span className="text-white text-3xl md:text-5xl">✦</span>
          </h1>
          <div className="space-y-4 max-w-md text-black/90 font-medium">
            <p className="text-lg md:text-xl border-b border-black/30 pb-2 inline-block">
              Turning raw data into meaningful business insights.
            </p>
            <p className="text-sm md:text-base text-black/80 leading-relaxed">
              Explore interactive Power BI dashboards and Business Analysis case studies covering inventory management, sales performance, and healthcare metrics. Click any project card to expand.
            </p>
          </div>
        </div>

        {/* --- Right Side: 2x2 Grid Cards with GSAP entrance --- */}
        <div ref={cardsRef} className="grid grid-cols-2 gap-4 md:gap-6 w-full h-[55vh] md:h-[65vh]">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              layoutId={`card-${project.id}`}
              onClick={() => setSelectedId(project.id)}
              className="bg-black text-white p-6 rounded-2xl flex flex-col justify-between cursor-pointer shadow-xl hover:scale-[1.02] transition-transform relative overflow-hidden"
            >
              <span className="text-sm font-bold text-white/50">{index + 1}</span>
              <h3 className="text-base md:text-xl font-bold tracking-tight mt-auto">
                {project.title}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>

      {/* --- Fullscreen Expanded Card Animation on Click (Framer Motion) --- */}
      <AnimatePresence>
        {selectedId && (() => {
          const project = projects.find(p => p.id === selectedId);
          if (!project) return null;

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/60 backdrop-blur-md">
              <motion.div
                layoutId={`card-${project.id}`}
                className="bg-black text-white w-full max-w-3xl rounded-3xl p-8 md:p-12 relative shadow-2xl flex flex-col justify-between max-h-[85vh] overflow-y-auto"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedId(null)}
                  className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold transition"
                  aria-label="Close"
                >
                  ✕
                </button>

                <div>
                  <span className="bg-[#E96B33] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-black mt-4 tracking-tight">
                    {project.title}
                  </h2>
                  <p className="text-white/80 text-sm md:text-base mt-4 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/20 mt-6">
                  <h4 className="text-xs uppercase tracking-widest text-white/50 mb-3">Tools & Skills Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, i) => (
                      <span key={i} className="bg-white/10 text-white text-xs md:text-sm px-3 py-1.5 rounded-lg font-medium">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

    </section>
  );
};

export default Project;
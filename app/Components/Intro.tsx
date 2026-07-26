"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  FileSpreadsheet, 
  BarChart3, 
  Database, 
  PieChart, 
  Code2, 
  LineChart, 
  TrendingUp,
  Layers
} from 'lucide-react';

const Intro = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const iconsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Analytics tools with custom burst coordinates for crazy motion explosion entry
  const analystTools = [
    { icon: <FileSpreadsheet className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-600" />, name: "Excel", finalTop: "15%", finalLeft: "8%" },
    { icon: <BarChart3 className="w-6 h-6 sm:w-7 sm:h-7 text-amber-600" />, name: "Power BI", finalTop: "18%", finalRight: "10%" },
    { icon: <Database className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" />, name: "SQL", finalBottom: "22%", finalLeft: "10%" },
    { icon: <PieChart className="w-6 h-6 sm:w-7 sm:h-7 text-orange-600" />, name: "Tableau", finalBottom: "20%", finalRight: "12%" },
    { icon: <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />, name: "Python", finalTop: "45%", finalLeft: "4%" },
    { icon: <LineChart className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />, name: "Analytics", finalTop: "42%", finalRight: "6%" },
    { icon: <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-rose-600" />, name: "Growth", finalBottom: "12%", finalLeft: "25%" },
    { icon: <Layers className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-600" />, name: "Pipeline", finalTop: "12%", finalRight: "28%" }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // 1. Initial state: Icons packed tightly in the center hidden
      gsap.set(iconsRef.current, { scale: 0, opacity: 0, x: 0, y: 0, rotation: -180 });

      // 2. Center Text entrance with staggered elastic motion
      tl.fromTo(titleRef.current, { scale: 0.5, opacity: 0, y: 50 }, { scale: 1, opacity: 1, y: 0, duration: 1, ease: "back.out(1.7)" }, 0.2)
        .fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.5)
        .fromTo(descRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 0.7);

      // 3. Crazy explosion animation: icons shoot out from center to their responsive layout positions
      iconsRef.current.forEach((icon, index) => {
        if (icon) {
          const randomRot = (Math.random() - 0.5) * 45;
          tl.to(icon, {
            scale: 1,
            opacity: 1,
            rotation: randomRot,
            duration: 1.4,
            ease: "elastic.out(1, 0.4)",
          }, 0.3 + (index * 0.05));
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative w-full h-[calc(100vh-72px)] md:h-[calc(100vh-88px)] bg-[#E96B33] overflow-hidden flex items-center justify-center px-4 sm:px-6 md:px-12"
    >
      {/* Floating Animated Analytics Tech Icons */}
      {analystTools.map((tool, index) => (
        <div
          key={index}
          ref={(el) => { iconsRef.current[index] = el; }}
          className="absolute hidden sm:flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/30 hover:scale-125 transition-transform duration-300 cursor-pointer group"
          style={{
            top: tool.finalTop,
            left: tool.finalLeft,
            right: tool.finalRight,
            bottom: tool.finalBottom,
          }}
          title={tool.name}
        >
          <div className="group-hover:rotate-12 transition-transform duration-300">
            {tool.icon}
          </div>
        </div>
      ))}

      {/* Central Powerful Content */}
      <div className="max-w-4xl w-full text-center flex flex-col items-center justify-center space-y-4 sm:space-y-6 z-20 px-2 sm:px-4">
        
        <h1 
          ref={titleRef}
          className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter text-[#FFF2E2] leading-[0.95] drop-shadow-2xl"
        >
          Aniket Patel
        </h1>

        <p 
          ref={subtitleRef}
          className="text-xl sm:text-2xl md:text-4xl font-extrabold tracking-widest text-[#2B1810] uppercase drop-shadow-sm"
        >
          Business Analyst
        </p>

        <p 
          ref={descRef}
          className="text-sm sm:text-base md:text-xl text-white/95 max-w-2xl font-medium leading-relaxed tracking-wide drop-shadow px-2"
        >
          Engineering data pipelines, decoding market behavior, and transforming raw datasets into high-impact growth execution plans.
        </p>

      </div>

    </section>
  );
};

export default Intro;
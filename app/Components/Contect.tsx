"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Contect = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // GSAP entrance animation when the contact page comes into view
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.children || [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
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

  // WhatsApp query handler for +91 63928 42259
  const handleJoinClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const phone = "916392842259";
    const message = encodeURIComponent("Hello Aniket, I would like to connect and join your network!");
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  return (
    <section 
      id="contect"
      ref={containerRef}
      className="relative w-full min-h-[calc(100vh-72px)] md:h-[calc(100vh-88px)] bg-[#E96B33] text-black overflow-hidden flex flex-col justify-between px-6 md:px-16 py-12"
    >
      
      {/* --- Top/Center Main Section with GSAP entrance --- */}
      <div ref={contentRef} className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center my-auto">
        
        {/* Left Giant Heading & Email */}
        <div className="flex flex-col justify-center space-y-4">
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] text-black">
            JOIN <span className="text-white">US</span>
          </h1>
          <p className="text-sm md:text-base font-semibold text-black/90 pt-2">
            Let's collaborate or discuss opportunities. Reach out via email:
          </p>
          <a 
            href="mailto:aniketpatel0572@gmail.com" 
            className="text-base sm:text-lg md:text-xl font-bold text-white underline hover:text-black transition"
          >
            aniketpatel0572@gmail.com
          </a>
        </div>

        {/* Right Side: Interactive Join Button Box */}
        <div className="flex flex-col items-start md:items-end justify-center">
          <div className="bg-black text-white p-8 md:p-12 rounded-3xl shadow-2xl flex flex-col justify-between w-full max-w-md min-h-[240px] relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            <p className="text-white/80 text-sm md:text-base relative z-10 font-medium">
              Ready to take your business analytics projects or discussions to the next level? Connect directly with me.
            </p>

            <button
              onClick={handleJoinClick}
              className="mt-6 relative z-10 inline-flex items-center justify-between bg-white text-black px-6 py-4 rounded-2xl font-black text-lg tracking-wide hover:bg-[#A3A89E] transition shadow-lg cursor-pointer group"
            >
              <span>Join / Message</span>
              <svg className="w-6 h-6 rotate-[-45deg] group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

      </div>

      {/* --- Footer Details (Matching Reference Style with LinkedIn only) --- */}
      <div className="max-w-7xl w-full mx-auto pt-6 border-t border-black/20 flex flex-col sm:flex-row items-center justify-between text-xs md:text-sm font-bold text-black/80 gap-4">
        
        <div>
          <span>© 2026 ANIKET PATEL. All rights reserved.</span>
        </div>

        {/* Social Links - Only LinkedIn */}
        <div className="flex items-center space-x-4">
          <a 
            href="https://linkedin.com/in/aniket-patel-255a9933a" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-black text-white px-4 py-2 rounded-full hover:bg-black/80 transition flex items-center gap-2"
          >
            <span>LinkedIn Profile</span>
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
        </div>

      </div>

    </section>
  );
};

export default Contect;
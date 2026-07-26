"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';

const Intro = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const trailContainerRef = useRef<HTMLDivElement>(null);
  const [mouseX, setMouseX] = useState<number | null>(null);

  const lines = ["Business", "Analyst"];

  // GSAP animation for text entering smoothly from the top
  useEffect(() => {
    if (textContainerRef.current) {
      gsap.fromTo(
        textContainerRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
      );
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMouseX(x);

      // Create a small moving trail line element dynamically
      if (trailContainerRef.current) {
        const dot = document.createElement('div');
        dot.className = 'absolute w-10 h-1 bg-black rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-30';
        dot.style.left = `${x}px`;
        dot.style.top = `${y}px`;
        
        trailContainerRef.current.appendChild(dot);

        // Animate the line: fade out and shrink quickly from behind so it leaves a disappearing trail
        gsap.to(dot, {
          scale: 0.2,
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
          onComplete: () => {
            dot.remove();
          }
        });
      }
    }
  };

  const handleMouseLeave = () => {
    setMouseX(null);
  };

  return (
    <section className="relative w-full h-[calc(100vh-72px)] md:h-[calc(100vh-88px)] bg-[#E96B33] overflow-hidden flex items-center justify-center">

      {/* --- Dynamic Trail Container for the moving line --- */}
      <div ref={trailContainerRef} className="absolute inset-0 pointer-events-none overflow-hidden z-30" />

      {/* --- Background Giant Text (Business Analyst on Two Lines with Proximity Effect) --- */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="absolute inset-0 flex items-center justify-center select-none z-20 px-2 cursor-default"
      >
        <div ref={textContainerRef} className="flex flex-col items-center justify-center">
          {lines.map((line, lineIndex) => (
            <h1 
              key={lineIndex} 
              className="text-[14vw] sm:text-[16vw] md:text-[18vw] font-black tracking-tighter text-white opacity-95 leading-[0.85] text-center whitespace-nowrap flex"
            >
              {line.split('').map((char, charIndex) => {
                let scaleY = 1;
                const globalIndex = lineIndex === 0 ? charIndex : lines[0].length + charIndex;

                if (mouseX !== null && containerRef.current) {
                  const spans = containerRef.current.querySelectorAll('span[data-char]');
                  const span = spans[globalIndex] as HTMLElement | undefined;
                  if (span) {
                    const spanRect = span.getBoundingClientRect();
                    const containerRect = containerRef.current.getBoundingClientRect();
                    const spanCenter = spanRect.left - containerRect.left + spanRect.width / 2;
                    const distance = Math.abs(mouseX - spanCenter);
                    const maxDistance = 150;
                    const proximity = Math.max(0, 1 - distance / maxDistance);
                    scaleY = 1 + proximity * 0.6;
                  }
                }

                return (
                  <span
                    key={charIndex}
                    data-char
                    style={{
                      display: 'inline-block',
                      transform: `scaleY(${scaleY})`,
                      transformOrigin: 'bottom',
                      transition: 'transform 0.15s ease-out',
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                );
              })}
            </h1>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Intro;
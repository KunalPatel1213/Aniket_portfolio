"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Achievement = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const achievementsData = [
    {
      id: 1,
      title: "Business Analyst Course Certification",
      subtitle: "Analyst Club (Mentor: Hrithik Mehlawat)",
      description: "Successfully completed the Business Analyst course, mastering Excel, SQL, Power BI, dashboards, and projects. Gained strong logical problem-solving skills and an analytical mindset.",
      image: "/image copy.png"
    },
    {
      id: 2,
      title: "Research & Promotions Internship",
      subtitle: "EvePaper (3-Month Internship)",
      description: "Completed a 3-month internship gaining valuable experience in Market Research, Promotional Strategies, Team Collaboration, Professional Communication, and Time Management.",
      image: "/image copy 2.png"
    }
  ];

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    
    const ctx = gsap.context(() => {
      // Entry load animation for the first card and container
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power2.out" }
      );

      cards.forEach((card, index) => {
        // Animate elements inside the card when they mount/scroll into view
        const content = contentRefs.current[index];
        const image = imageRefs.current[index];

        if (content && image) {
          gsap.fromTo(
            [content.children, image],
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 75%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }

        if (index === 0) return;

        gsap.to(card, {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "top top",
            scrub: true,
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="achievement" ref={containerRef} className="relative w-full bg-[#7A8B95] text-black opacity-0">
      {achievementsData.map((item, index) => (
        <div
          key={item.id}
          ref={(el) => { cardsRef.current[index] = el; }}
          className="sticky top-0 w-full h-screen flex items-center justify-center px-6 md:px-16 py-12 bg-[#7A8B95] border-t border-black/10 shadow-2xl overflow-hidden"
          style={{ zIndex: index + 1 }}
        >
          <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center h-full">
            
            {/* Left Side: Content */}
            <div 
              ref={(el) => { contentRefs.current[index] = el; }}
              className="flex flex-col justify-center space-y-4 md:space-y-6"
            >
              <span className="bg-[#E96B33] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider w-max">
                Achievement 0{item.id} / 02
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95] text-black">
                {item.title}
              </h1>
              <h3 className="text-lg md:text-xl font-bold text-black/80">
                {item.subtitle}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-black/70 leading-relaxed max-w-lg">
                {item.description}
              </p>
            </div>

            {/* Right Side: Image Placeholder */}
            <div 
              ref={(el) => { imageRefs.current[index] = el; }}
              className="relative w-full h-[35vh] md:h-[65vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center border border-black/20"
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement as HTMLElement;
                  if (parent) {
                    parent.innerHTML = '<div class="text-black/40 font-bold text-sm tracking-widest uppercase">Image Placeholder 0' + item.id + '</div>';
                  }
                }}
              />
            </div>

          </div>
        </div>
      ))}
    </div>
  );
};

export default Achievement;
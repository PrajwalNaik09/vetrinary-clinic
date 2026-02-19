
import React, { useEffect, useRef, useState } from 'react';

const ManifestoSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollData, setScrollData] = useState({ progress: 0, velocity: 0 });
  const lastScrollPos = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const totalHeight = rect.height - windowHeight;
      const currentScroll = -rect.top;
      const progress = Math.min(Math.max(currentScroll / totalHeight, 0), 1);
      
      const velocity = currentScroll - lastScrollPos.current;
      lastScrollPos.current = currentScroll;

      setScrollData({ progress, velocity });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const chapters = [
    {
      title: "The Silence",
      text: "Care is a silent language spoken between souls.",
      color: "bg-[#080808]",
      accent: "text-white"
    },
    {
      title: "The Vision",
      text: "We see beyond the chart, into the heart of the family.",
      color: "bg-[#0D150D]", // Deep forest
      accent: "text-accent"
    },
    {
      title: "The Sanctuary",
      text: "A space designed for calm, built for healing.",
      color: "bg-[#121212]",
      accent: "text-warm"
    },
    {
      title: "The Promise",
      text: "Modern science. Unconditional devotion.",
      color: "bg-[#080808]",
      accent: "text-secondary"
    },
    {
      title: "The Bond",
      text: "Protecting the love that asks for nothing in return.",
      color: "bg-accent",
      accent: "text-primary"
    }
  ];

  const getChapterStyle = (index: number) => {
    const sectionSize = 1 / chapters.length;
    const start = index * sectionSize;
    const end = (index + 1) * sectionSize;
    const center = (start + end) / 2;
    
    // Relative progress within this specific chapter's range
    const chapterProgress = (scrollData.progress - start) / sectionSize;
    const distance = Math.abs(scrollData.progress - center);
    
    // Active window for visibility
    const opacity = Math.max(0, 1 - Math.abs(chapterProgress - 0.5) * 4);
    
    // Kinetic movement
    const zTranslate = (chapterProgress - 0.5) * -500;
    const yTranslate = (chapterProgress - 0.5) * 50;
    const rotateX = scrollData.velocity * 0.1; // Lean into the scroll
    const blur = Math.abs(chapterProgress - 0.5) * 30;

    return {
      opacity,
      transform: `perspective(1000px) translateZ(${zTranslate}px) translateY(${yTranslate}px) rotateX(${rotateX}deg)`,
      filter: `blur(${blur}px)`,
      visibility: opacity <= 0 ? 'hidden' as const : 'visible' as const,
      transition: 'opacity 0.1s linear, filter 0.2s ease-out'
    };
  };

  const currentBgColor = chapters[Math.min(Math.floor(scrollData.progress * chapters.length), chapters.length - 1)].color;

  return (
    <section 
      ref={containerRef} 
      className={`relative h-[800vh] transition-colors duration-1000 ease-in-out ${currentBgColor}`}
    >
      {/* Sticky Canvas */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Grain Overlay */}
        <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Dynamic Lens Flare / Light Source */}
        <div 
          className="absolute w-[120vw] h-[120vh] bg-gradient-radial from-white/5 to-transparent blur-3xl pointer-events-none"
          style={{
            transform: `translate(${(scrollData.progress - 0.5) * 50}%, ${(scrollData.progress - 0.5) * -20}%)`
          }}
        />

        {/* Content Layers */}
        <div className="container max-w-5xl px-8 relative z-10">
          {chapters.map((chap, idx) => (
            <div 
              key={idx}
              className="absolute inset-0 flex flex-col items-center justify-center text-center"
              style={getChapterStyle(idx)}
            >
              <span className={`block mb-8 text-xs tracking-[0.6em] uppercase opacity-40 font-semibold ${chap.accent}`}>
                {chap.title}
              </span>
              <h2 className={`font-serif text-5xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter ${chap.accent}`}>
                {chap.text.split(' ').map((word, wIdx) => (
                  <span key={wIdx} className="inline-block mr-[0.2em] last:mr-0">
                    {word === 'souls.' || word === 'heart' || word === 'love' ? <i className="font-light">{word}</i> : word}
                  </span>
                ))}
              </h2>
            </div>
          ))}
        </div>

        {/* Progress Bar (Vertical, Right Side) */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 h-64 w-[1px] bg-white/10 hidden md:block">
          <div 
            className="w-full bg-accent transition-all duration-100"
            style={{ height: `${scrollData.progress * 100}%` }}
          />
        </div>

        {/* Floating Descriptor */}
        <div className="absolute bottom-12 left-12 flex flex-col gap-1">
          <span className="text-[10px] tracking-widest uppercase opacity-30">Our Philosophy</span>
          <span className="text-xs font-medium tracking-tight opacity-50">Vetra Collective — Est. 2011</span>
        </div>
      </div>
    </section>
  );
};

export default ManifestoSection;

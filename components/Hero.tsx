
import React from 'react';

interface HeroProps {
  onBookClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=2070" 
          className="w-full h-full object-cover scale-105"
          alt="Veterinarian with dog"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/40 to-primary" />
      </div>

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
        {/* Trust Badge */}
        <div className="animate-blur-up mb-8" style={{ animationDelay: '0.2s' }}>
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 border border-white/20 shadow-xl">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/32/32?random=${i}`} 
                  className="w-8 h-8 rounded-full border-2 border-primary" 
                  alt="Reviewer" 
                />
              ))}
            </div>
            <span className="text-sm font-medium tracking-tight">
              ⭐ 4.9 Rating • 5,000+ Happy Pet Parents
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1 
          className="font-serif text-5xl md:text-8xl leading-[0.95] max-w-4xl text-balance animate-blur-up mb-10"
          style={{ animationDelay: '0.35s' }}
        >
          Where your pet's <br />
          <span className="italic">health</span> meets our heart.
        </h1>

        {/* Subtext */}
        <p 
          className="text-lg md:text-2xl opacity-80 max-w-xl animate-blur-up mb-12"
          style={{ animationDelay: '0.5s' }}
        >
          Experience a new era of veterinary excellence. Modern diagnostics, compassionate hearts, and a space built for calm.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 animate-blur-up" style={{ animationDelay: '0.65s' }}>
          <button 
            onClick={onBookClick}
            className="px-12 py-5 bg-white text-primary rounded-full text-lg font-semibold hover:bg-secondary transition-all hover:scale-105 shadow-2xl"
          >
            Start Your Journey
          </button>
          <button className="px-12 py-5 glass border border-white/30 rounded-full text-lg font-semibold hover:bg-white/10 transition-all">
            Virtual Tour
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

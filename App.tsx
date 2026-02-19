
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ManifestoSection from './components/ManifestoSection';
import ServicesGrid from './components/ServicesGrid';
import Testimonials from './components/Testimonials';
import StatsBar from './components/StatsBar';
import PetAssistant from './components/PetAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  useEffect(() => {
    // Standardizing scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-accent selection:text-white">
      <Header />
      
      <main className="relative z-0">
        {/* Full-width Hero Section */}
        <Hero onBookClick={() => setIsAssistantOpen(true)} />

        {/* Improved Cosmos-style Manifesto Section */}
        <ManifestoSection />

        {/* High-quality Stats Bar */}
        <StatsBar />

        {/* Premium Services Grid */}
        <ServicesGrid />

        {/* Emotional Testimonials */}
        <Testimonials />

        {/* Final CTA Section */}
        <section className="h-screen flex items-center justify-center bg-primary overflow-hidden relative">
          <div className="absolute inset-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=2069" 
              className="w-full h-full object-cover"
              alt="Background"
            />
          </div>
          <div className="relative z-10 text-center px-4 animate-blur-up">
            <h2 className="font-serif text-5xl md:text-7xl mb-12 text-secondary">Ready to provide the best?</h2>
            <button 
              onClick={() => setIsAssistantOpen(true)}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-secondary px-12 py-6 text-primary transition-all duration-300 hover:scale-105"
            >
              <span className="text-xl md:text-2xl font-medium tracking-tight group-hover:-translate-x-2 transition-transform duration-300">
                Book Appointment
              </span>
              <span className="ml-4 text-2xl group-hover:translate-x-2 transition-transform duration-300">→</span>
            </button>
          </div>
        </section>
      </main>

      <Footer />

      {/* Gemini Powered Assistant Drawer */}
      <PetAssistant isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />

      {/* Mobile Sticky Call CTA */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden">
        <a 
          href="tel:1234567890"
          className="glass border border-white/20 px-8 py-4 rounded-full flex items-center gap-3 shadow-2xl animate-bounce"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span className="font-semibold tracking-wide">Emergency Call Now</span>
        </a>
      </div>
    </div>
  );
};

export default App;

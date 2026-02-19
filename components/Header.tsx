
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-[100] h-20 flex items-center justify-between px-6 md:px-12 glass border-b border-white/10 transition-all duration-500">
      <div className="flex items-center gap-12">
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full border-2 border-accent flex items-center justify-center group-hover:bg-accent transition-all duration-300">
            <div className="w-2 h-2 rounded-full bg-accent group-hover:bg-white" />
          </div>
          <span className="font-serif text-2xl tracking-tighter uppercase font-medium">VETRA</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {['Expertise', 'Our Space', 'Patient Tales', 'The Journal'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className="text-sm font-medium opacity-60 hover:opacity-100 transition-opacity"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <a href="/login" className="hidden sm:block text-sm font-medium px-4 py-2 opacity-80 hover:opacity-100">Log in</a>
        <button className="glass bg-white/10 border border-white/20 rounded-full px-6 py-2.5 text-sm font-medium hover:bg-white/20 transition-all">
          Book Appointment
        </button>
      </div>
    </header>
  );
};

export default Header;

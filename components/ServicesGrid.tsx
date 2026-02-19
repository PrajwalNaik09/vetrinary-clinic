
import React from 'react';

const ServicesGrid: React.FC = () => {
  const services = [
    {
      title: 'Advanced Diagnostics',
      desc: 'Precision imaging and rapid lab results to understand what they can\'t tell us.',
      icon: '🔬',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2070'
    },
    {
      title: 'Surgery & Recovery',
      desc: 'Compassionate surgical care with state-of-the-art monitoring and pain management.',
      icon: '🧤',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070'
    },
    {
      title: 'Preventative Wellness',
      desc: 'The foundation of long life. Tailored vaccination and nutritional guidance.',
      icon: '🥗',
      image: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&q=80&w=2070'
    },
    {
      title: 'Dental Sanctuary',
      desc: 'Specialized oral care to keep their brightest smiles healthy and pain-free.',
      icon: '🦷',
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=2070'
    }
  ];

  return (
    <section id="expertise" className="py-32 bg-primary">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-5xl md:text-6xl mb-6">Our Expertise</h2>
            <p className="text-xl opacity-60">Blending advanced medical science with the warmth of a neighborly touch. Every service is a commitment to quality.</p>
          </div>
          <button className="hidden md:block glass px-8 py-3 rounded-full hover:bg-white/10 transition-all">View All Services</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, idx) => (
            <div key={idx} className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer">
              <img 
                src={s.image} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={s.title} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-10 flex flex-col gap-4">
                <span className="text-3xl">{s.icon}</span>
                <h3 className="text-3xl font-serif">{s.title}</h3>
                <p className="opacity-70 max-w-sm transition-opacity group-hover:opacity-100">{s.desc}</p>
                <div className="w-12 h-1 border-b-2 border-accent transition-all duration-300 group-hover:w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;

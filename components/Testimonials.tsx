
import React from 'react';

const Testimonials: React.FC = () => {
  const items = [
    {
      name: "Luna & Sarah",
      text: "VETRA changed everything for us. When Luna was ill, the level of empathy from the staff was unlike any other clinic. It truly feels like home.",
      img: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&q=80&w=1280"
    },
    {
      name: "Oliver & The Johnsons",
      text: "Modern, clean, and surprisingly calm. Our dog Oliver actually enjoys coming here—the staff just knows how to connect with animals.",
      img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=1280"
    },
    {
      name: "Bella & Marcus",
      text: "The technology they have on-site saved Bella's life. We got diagnostic results in minutes instead of days. Can't recommend them enough.",
      img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=1280"
    }
  ];

  return (
    <section id="patient-tales" className="py-32 bg-secondary text-primary">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-5xl md:text-7xl text-center mb-24">Patient Tales</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {items.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-8">
              <div className="w-48 h-48 rounded-full overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src={item.img} className="w-full h-full object-cover" alt={item.name} />
              </div>
              <p className="text-2xl font-serif italic leading-relaxed">"{item.text}"</p>
              <div className="flex flex-col">
                <span className="font-bold tracking-widest uppercase text-xs opacity-40 mb-1">Happy Family</span>
                <span className="text-xl font-medium">{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

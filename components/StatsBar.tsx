
import React from 'react';

const StatsBar: React.FC = () => {
  const stats = [
    { label: 'Years of Devotion', value: '15+' },
    { label: 'Pets Nurtured', value: '12k' },
    { label: 'Five-Star Reviews', value: '5k+' },
    { label: 'Specialist Vets', value: '14' },
  ];

  return (
    <section className="py-24 bg-white/5 border-y border-white/10 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <span className="text-5xl font-serif text-accent">{stat.value}</span>
              <span className="text-sm uppercase tracking-[0.2em] font-medium opacity-50">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;

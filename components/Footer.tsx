
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-4xl mb-6">VETRA</h3>
            <p className="text-xl opacity-60 max-w-sm">Crafting a sanctuary for your most loyal companions. Modern medicine, old-fashioned devotion.</p>
          </div>
          <div>
            <h4 className="font-medium mb-6 uppercase tracking-widest text-xs opacity-40">Navigate</h4>
            <ul className="space-y-4">
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Expertise</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Our Space</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Patient Tales</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">The Journal</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-6 uppercase tracking-widest text-xs opacity-40">Connect</h4>
            <ul className="space-y-4">
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Instagram</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">TikTok</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Emergency Line</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/10 opacity-30 text-sm">
          <div className="flex gap-12">
            <span>© 2026 VETRA CLINIC</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>Clinic Open • 24/7 Emergency Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

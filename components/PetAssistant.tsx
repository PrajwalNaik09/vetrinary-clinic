
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface PetAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const PetAssistant: React.FC<PetAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Hello! I'm Vetra AI. How can I help you and your pet today? I can answer health questions or help schedule a visit." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const model = ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages, { role: 'user', text: userMessage }].map(m => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: "You are Vetra AI, a compassionate veterinary assistant at Vetra Clinic. You help pet owners with basic health advice (always reminding them you aren't a human doctor), explaining clinic services, and guiding them to book appointments. Be warm, professional, and concise. Use pet-related emojis occasionally.",
        },
      });

      const response = await model;
      const text = response.text || "I'm sorry, I'm having trouble connecting right now. Please call us directly at 1-800-VETRA.";
      
      setMessages(prev => [...prev, { role: 'assistant', text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', text: "I encountered an error. Please try again or call our clinic." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-[200] bg-black/60 backdrop-blur-md transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed right-0 top-0 bottom-0 w-full max-w-lg bg-primary border-l border-white/10 z-[201] transition-transform duration-500 shadow-2xl flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 border-b border-white/10 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-3xl">Vetra Assistant</h3>
            <p className="text-sm opacity-50">Powered by Gemini AI</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l18 18" />
            </svg>
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-5 rounded-3xl ${m.role === 'user' ? 'bg-accent text-white rounded-br-none' : 'bg-white/5 border border-white/10 rounded-bl-none'}`}>
                <p className="text-base leading-relaxed">{m.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white/5 border border-white/10 p-5 rounded-3xl rounded-bl-none animate-pulse">
                Thinking...
              </div>
            </div>
          )}
        </div>

        <div className="p-8 border-t border-white/10 glass">
          <div className="relative flex items-center gap-3">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about pet care or services..."
              className="flex-1 bg-white/10 border border-white/20 rounded-full py-4 px-6 outline-none focus:border-accent transition-colors"
            />
            <button 
              onClick={handleSend}
              className="bg-white text-primary p-4 rounded-full hover:bg-accent hover:text-white transition-all shadow-lg"
            >
              <svg className="w-5 h-5 rotate-90" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
          <p className="text-[10px] text-center mt-4 opacity-30 uppercase tracking-widest">
            Always consult a vet for emergencies.
          </p>
        </div>
      </div>
    </>
  );
};

export default PetAssistant;

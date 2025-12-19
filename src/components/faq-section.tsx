'use client';

import { useState } from 'react';
import { useLocale } from "@/hooks/use-locale";
import { Plus, Minus, HelpCircle } from 'lucide-react';

export function FaqSection() {
  const { t } = useLocale();
  // State pentru a ști care întrebare este deschisă. Null = toate închise.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Fallback simplu dacă json-ul nu e încărcat complet, ca să nu crape pagina
  const items = t.faq?.items || [];

  return (
    <section id="faq" className="py-24 bg-black relative overflow-hidden border-t border-white/5">
      
      {/* Decor Background */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-indigo-900/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="container px-4 mx-auto max-w-4xl relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 mb-6">
            <HelpCircle className="w-6 h-6 text-gray-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {t.faq?.title || "FAQ"}
          </h2>
          <p className="text-gray-400 text-lg">
            {t.faq?.subtitle || "Answers to common questions."}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {items.map((item: any, index: number) => (
            <div 
              key={index} 
              className={`border border-white/10 rounded-2xl bg-white/[0.02] overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-indigo-500/30 bg-white/[0.05]' : 'hover:border-white/20'}`}
            >
              <button
                onClick={() => handleToggle(index)}
                className="flex items-center justify-between w-full p-6 text-left focus:outline-none"
              >
                <span className={`text-lg font-medium transition-colors ${openIndex === index ? 'text-indigo-400' : 'text-white'}`}>
                  {item.q}
                </span>
                <div className={`p-1 rounded-full border transition-all duration-300 ${openIndex === index ? 'bg-indigo-500 border-indigo-500 rotate-180' : 'border-white/20 bg-transparent'}`}>
                  {openIndex === index ? (
                    <Minus className="w-4 h-4 text-white" />
                  ) : (
                    <Plus className="w-4 h-4 text-gray-400" />
                  )}
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-gray-400 leading-relaxed">
                  {item.a}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
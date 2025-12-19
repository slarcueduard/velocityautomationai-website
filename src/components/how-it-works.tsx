'use client';

import { useLocale } from '@/hooks/use-locale';
import { Play, Scan, Activity, ArrowRight, CheckCircle2 } from 'lucide-react';

// --- AM STERS "default" DE AICI ---
export function HowItWorks() { 
  const { t } = useLocale();

  const steps = [
    {
      title: t.howItWorks.step1.title,
      description: t.howItWorks.step1.description,
      status: "Initiation"
    },
    {
      title: t.howItWorks.step2.title,
      description: t.howItWorks.step2.description,
      status: "Processing"
    },
    {
      title: t.howItWorks.step3.title,
      description: t.howItWorks.step3.description,
      status: "Deployment"
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#020617] relative overflow-hidden">
      
      {/* Decor: Lumini ambientale */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container px-4 mx-auto relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center justify-center p-2 mb-4 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
            <Activity className="w-5 h-5 text-indigo-400 mr-2 animate-pulse" />
            <span className="text-xs font-mono text-indigo-300 uppercase tracking-widest">
              Streamlined Process
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {t.howItWorks.title}
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* --- PARTEA STANGA: VIDEO PLACEHOLDER (Tech HUD Style) --- */}
          <div className="lg:col-span-7 relative group">
            {/* Glow Effect in spate */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            
            <div className="relative aspect-video bg-gray-900 rounded-xl border border-white/10 overflow-hidden shadow-2xl">
              {/* Grid Pattern interior */}
              <div className="absolute inset-0 opacity-20" 
                   style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
              </div>
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

              {/* Tech Elements (Colturi) */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-indigo-500/50 rounded-tl-lg"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-indigo-500/50 rounded-br-lg"></div>

              {/* Central Content (Play Button & Status) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="relative w-20 h-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                  <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping"></div>
                  <div className="relative w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-white fill-white ml-1" />
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-mono text-indigo-300 bg-black/50 px-3 py-1 rounded-full border border-indigo-500/30">
                  <Scan className="w-4 h-4 animate-spin-slow" />
                  <span>WATCH SYSTEM DEMO</span>
                </div>
              </div>

              {/* Placeholder pentru cand pui video-ul real */}
              {/* <video src="/demo.mp4" className="absolute inset-0 w-full h-full object-cover" controls /> */}
            </div>
          </div>

          {/* --- PARTEA DREAPTA: PASII (Timeline) --- */}
          <div className="lg:col-span-5 space-y-8 pl-4 relative">
            
            {steps.map((step, index) => (
              <div key={index} className="relative flex gap-6 group/step">
                
                {/* Linia verticală de conectare */}
                {index < steps.length - 1 && (
                  <div className="absolute left-[19px] top-10 bottom-[-32px] w-0.5 bg-gradient-to-b from-indigo-500/50 to-transparent group-hover/step:from-indigo-400 transition-colors"></div>
                )}

                {/* Cerc cu Număr */}
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-[#0a0a0a] border border-indigo-500/30 flex items-center justify-center z-10 relative group-hover/step:border-indigo-400 group-hover/step:shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-all duration-300">
                    <span className="text-sm font-bold text-indigo-400 group-hover/step:text-white">
                      {index + 1}
                    </span>
                  </div>
                </div>

                {/* Textul */}
                <div className="pt-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-white group-hover/step:text-indigo-300 transition-colors">
                      {step.title}
                    </h3>
                    {/* Badge Mic */}
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-400 group-hover/step:border-indigo-500/30">
                      {step.status}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Call to Action mic sub pași */}
            <div className="pl-16 pt-4">
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
                <CheckCircle2 className="w-4 h-4" />
                <span>Ready to start?</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
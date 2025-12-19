'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/hooks/use-locale';

export default function HeroSection() {
  const { t } = useLocale();
  
  return (
    <section className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center overflow-hidden bg-[#030712] text-white">
      
      {/* --- BACKGROUND ANIMAT (Aurora Effect) --- */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {/* Glob Mov - Stânga Sus */}
        <div className="absolute top-[-10%] left-[-20%] w-[70vw] h-[70vw] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
        
        {/* Glob Albastru - Dreapta Jos */}
        <div className="absolute bottom-[-10%] right-[-20%] w-[60vw] h-[60vw] bg-blue-600/20 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: '10s' }} />
        
        {/* Glob Cyan - Centru (mai mic) */}
        <div className="absolute top-[30%] left-[50%] translate-x-[-50%] w-[40vw] h-[40vw] bg-cyan-500/10 rounded-full blur-[100px]" />
        
        {/* Grid Pattern Fin */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* --- CONTENT --- */}
      <div className="container relative z-10 flex flex-col items-center text-center px-4">
        
        {/* Badge "New Tech" */}
        <div className="mb-8 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white backdrop-blur-xl transition-colors hover:bg-white/10">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2 animate-pulse"></span>
          <span className="text-xs font-medium tracking-wider uppercase text-gray-300">AI Automation 2.0</span>
        </div>

        {/* Titlu Principal */}
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl max-w-5xl mx-auto">
          {/* Text 1 (Alb) */}
          <span className="block text-white mb-2 drop-shadow-lg">
            {t.hero.title1}
          </span>
          
          {/* Text 2 (Gradient Modern) */}
          <span className="block bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent pb-2">
            {t.hero.title2}
          </span>
        </h1>

        {/* Subtitlu */}
        <p className="mt-8 max-w-2xl text-lg text-gray-400 sm:text-xl leading-relaxed">
          {t.hero.subtitle}
        </p>

        {/* Butoane */}
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row w-full justify-center">
          
          {/* Buton Principal cu Glow */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-lg blur opacity-50 group-hover:opacity-100 transition duration-200"></div>
            <Button asChild size="lg" className="relative bg-white text-black hover:bg-gray-100 border-none font-bold px-8 h-14 text-base">
              <Link href="#ai-tool">{t.hero.cta1}</Link>
            </Button>
          </div>

          {/* Buton Secundar Glassmorphism */}
          <Button asChild variant="outline" size="lg" className="border-white/20 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 px-8 h-14 text-base">
            <Link href="#contact-us">{t.hero.cta2}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
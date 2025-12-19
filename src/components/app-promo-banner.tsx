'use client';

import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

export function AppPromoBanner() {
  return (
    <section className="py-20 bg-[#050505] relative overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#db2777 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
        </div>
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-2xl border border-white/10 rounded-[32px] p-8 md:p-16 text-center max-w-5xl mx-auto shadow-[0_0_50px_-10px_rgba(219,39,119,0.25)] relative overflow-hidden group">
          
          {/* Iconita noua + Tag */}
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-pink-500/10 border border-pink-500/20 text-pink-400 mb-6 shadow-lg gap-2">
            <Sparkles className="w-6 h-6" />
            <span className="font-bold text-sm tracking-wider uppercase">Our First Tool</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Social Spark AI
          </h2>
          
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Your intelligent social media companion. Automatically generate viral hooks, 
            create engaging content strategies, and manage interactions with ease.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            {/* Buton Lansare */}
            <Button 
              asChild
              size="lg" 
              className="h-14 px-10 text-lg font-bold bg-white text-black hover:bg-pink-50 hover:scale-105 transition-all shadow-2xl border-0 rounded-xl"
            >
              <a href="https://app.velocityautomationai.com/" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 w-5 h-5" />
                Launch Social Spark
              </a>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg border-white/20 bg-transparent text-white hover:bg-white/5 rounded-xl">
              <a href="#contact-us">Request Custom Tools <ArrowRight className="ml-2 w-5 h-5" /></a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
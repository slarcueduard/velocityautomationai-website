'use client';

import { 
  Zap, Truck, UtensilsCrossed, Factory, ShoppingCart, 
  TrendingUp, Megaphone, Stethoscope, Home, ArrowUpRight, Laptop 
} from "lucide-react";
import { useLocale } from "@/hooks/use-locale";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

export function AutomationFieldsSection() {
  const { t } = useLocale();
  const isMobile = useIsMobile();
  const [isExpanded, setIsExpanded] = useState(false);

  // --- UPDATED STYLES: STRONGER COLORS (35%+ Boost) ---
  
  const styleCyan = {
    // Base: Now uses 20-30% opacity colors instead of 5%, and a visible colored border
    base: "bg-gradient-to-b from-cyan-600/20 to-cyan-950/30 border-cyan-500/30 shadow-[inset_0_0_20px_rgba(6,182,212,0.1)]", 
    // Hover: Intensifies to 50-60% brightness
    hover: "hover:border-cyan-400 hover:shadow-[0_0_40px_-5px_rgba(34,211,238,0.6)] hover:from-cyan-600/30 hover:to-cyan-900/50",
    iconBg: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30", // Default vivid icon
    glowColor: "from-cyan-400 to-blue-500"
  };

  const stylePurple = {
    base: "bg-gradient-to-b from-purple-600/20 to-purple-950/30 border-purple-500/30 shadow-[inset_0_0_20px_rgba(168,85,247,0.1)]",
    hover: "hover:border-purple-400 hover:shadow-[0_0_40px_-5px_rgba(192,132,252,0.6)] hover:from-purple-600/30 hover:to-purple-900/50",
    iconBg: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    glowColor: "from-purple-400 to-fuchsia-500"
  };

  const styleEmerald = {
    base: "bg-gradient-to-b from-emerald-600/20 to-emerald-950/30 border-emerald-500/30 shadow-[inset_0_0_20px_rgba(16,185,129,0.1)]",
    hover: "hover:border-emerald-400 hover:shadow-[0_0_40px_-5px_rgba(52,211,153,0.6)] hover:from-emerald-600/30 hover:to-emerald-900/50",
    iconBg: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    glowColor: "from-emerald-400 to-teal-500"
  };

  const fields = [
    // --- ROW 1 ---
    {
      icon: <Zap className="w-6 h-6" />,
      title: t.fields?.renewableEnergy?.title || "Renewable Energy",
      className: "col-span-1 lg:col-span-2", // Wide Card
      style: styleEmerald,
      example: t.fields?.renewableEnergy?.description || "AI predicts energy spikes & automates storage logic."
    },
    {
      icon: <Factory className="w-6 h-6" />,
      title: t.fields?.manufacturing?.title || "Manufacturing",
      className: "col-span-1",
      style: styleCyan,
      example: t.fields?.manufacturing?.description || "Zero downtime via predictive maintenance."
    },
    {
      icon: <Laptop className="w-6 h-6" />,
      title: t.fields?.webDesign?.title || "Web Design",
      className: "col-span-1",
      style: stylePurple,
      example: t.fields?.webDesign?.description || "AI generates SEO layouts & dynamic content."
    },

    // --- ROW 2 ---
    {
      icon: <UtensilsCrossed className="w-6 h-6" />,
      title: t.fields?.hospitality?.title || "Hospitality",
      className: "col-span-1",
      style: stylePurple,
      example: t.fields?.hospitality?.description || "Smart concierges handle requests instantly 24/7."
    },
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: t.fields?.ecommerce?.title || "E-commerce",
      className: "col-span-1 lg:col-span-2", // Wide Card
      style: styleCyan,
      example: t.fields?.ecommerce?.description || "Personalized feeds boost sales volume by 35%."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: t.fields?.investments?.title || "Investments",
      className: "col-span-1",
      style: styleEmerald,
      example: t.fields?.investments?.description || "Millisecond execution on risk-free arbitrage."
    },

    // --- ROW 3 ---
    {
      icon: <Truck className="w-6 h-6" />,
      title: t.fields?.logistics?.title || "Logistics",
      className: "col-span-1",
      style: styleCyan,
      example: t.fields?.logistics?.description || "Real-time routing saves 20% on global fuel costs."
    },
    {
      icon: <Megaphone className="w-6 h-6" />,
      title: t.fields?.influencers?.title || "Social Media",
      className: "col-span-1",
      style: stylePurple,
      example: t.fields?.influencers?.description || "Viral content generation on total auto-pilot."
    },
    {
      icon: <Home className="w-6 h-6" />,
      title: t.fields?.realEstate?.title || "Real Estate",
      className: "col-span-1 lg:col-span-2", // Wide Card
      style: styleEmerald,
      example: t.fields?.realEstate?.description || "Virtual agents qualify & schedule 10x more leads."
    },
  ];

  const itemsToShow = isMobile && !isExpanded ? fields.slice(0, 4) : fields;

  return (
    <section id="fields" className="relative py-20 md:py-32 bg-[#050505] overflow-hidden">
      
      {/* Decorative Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="container px-4 md:px-8 mx-auto relative z-10">
        
        <div className="text-center mb-16">
           <div className="inline-flex items-center justify-center gap-2 mb-4">
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Diverse Ecosystems</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Sectors We <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-400">Accelerate</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Precision automation tailored for specialized markets.
          </p>
        </div>

        {/* GRID LAYOUT: 3 Rows Max on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          
          {itemsToShow.map((field, index) => (
            <div 
              key={index} 
              className={`
                group relative overflow-hidden rounded-3xl border 
                ${field.style.base} ${field.style.hover}
                ${field.className} 
                transition-all duration-500 ease-out cursor-pointer backdrop-blur-xl
                min-h-[220px]
              `}
            >
              <div className="relative p-6 flex flex-col h-full justify-between z-10">
                
                {/* Header */}
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-2xl border text-white backdrop-blur-md group-hover:scale-110 transition-transform duration-300 ${field.style.iconBg}`}>
                      {field.icon}
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-white transition-colors">
                    {field.title}
                  </h3>
                </div>

                {/* Hover Reveal Content */}
                <div className="relative overflow-hidden mt-4">
                   {/* Bottom Color Line */}
                   <div className={`absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${field.style.glowColor} transition-all duration-700`}></div>
                   
                   {/* Description */}
                   <p className="text-gray-200 text-sm transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 leading-relaxed font-medium shadow-black drop-shadow-md">
                    {field.example}
                   </p>
                </div>
              </div>
            </div>
          ))}
        </div>

         {isMobile && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              onClick={() => setIsExpanded(!isExpanded)}
              className="border-white/10 bg-white/5 text-white hover:bg-white/10 w-full py-6 rounded-xl"
            >
              {isExpanded ? t.common.showLess : t.common.viewAll}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
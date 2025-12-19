'use client';

import {
  Database,
  Replace,
  LineChart,
  BrainCircuit,
  Users,
  GalleryVertical,
  Cog,
  Briefcase,
  Paintbrush,
  ArrowUpRight
} from "lucide-react";
import { useLocale } from "@/hooks/use-locale";
import { useState } from "react";
import { Button } from "@/components/ui/button"; // Am pus importul absolut pentru siguranta
import { useIsMobile } from "@/hooks/use-mobile";

export default function ServicesSection() {
  const { t } = useLocale();
  const isMobile = useIsMobile();
  const [isExpanded, setIsExpanded] = useState(false);

  const services = [
    {
      icon: <Database className="w-6 h-6" />,
      title: t.services.dataProcessing.title,
      description: t.services.dataProcessing.description,
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Replace className="w-6 h-6" />,
      title: t.services.workflowAutomation.title,
      description: t.services.workflowAutomation.description,
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: <LineChart className="w-6 h-6" />,
      title: t.services.marketAnalysis.title,
      description: t.services.marketAnalysis.description,
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <BrainCircuit className="w-6 h-6" />,
      title: t.services.predictiveAnalytics.title,
      description: t.services.predictiveAnalytics.description,
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: t.services.crmAutomation.title,
      description: t.services.crmAutomation.description,
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: <GalleryVertical className="w-6 h-6" />,
      title: t.services.contentCreation.title,
      description: t.services.contentCreation.description,
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: t.services.aiSupportConsulting.title,
      description: t.services.aiSupportConsulting.description,
      color: "from-teal-500 to-cyan-500"
    },
    {
      icon: <Paintbrush className="w-6 h-6" />,
      title: t.services.aiBranding.title,
      description: t.services.aiBranding.description,
      color: "from-violet-500 to-purple-500"
    },
  ];

  const itemsToShow = isMobile && !isExpanded ? services.slice(0, 3) : services;

  return (
    <section id="services" className="relative py-20 md:py-32 bg-black overflow-hidden">
      
      {/* --- BACKGROUND EFFECTS --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         {/* Lumina ambientală sus */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-indigo-900/20 blur-[120px] rounded-full"></div>
         {/* Grid pattern subtil */}
         <div className="absolute inset-0 opacity-[0.05]" 
              style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
         </div>
      </div>

      <div className="container relative z-10 px-4 mx-auto">
        
        {/* --- HEADER SECȚIUNE --- */}
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
               <Cog className="w-6 h-6 text-indigo-400 animate-spin-slow" />
            </div>
            <span className="text-sm font-medium tracking-widest text-indigo-400 uppercase">
              Core Capabilities
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            {t.services.title}
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* --- GRID CARDURI --- */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {itemsToShow.map((service, index) => (
            <div
              key={index}
              className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_40px_-10px_rgba(79,70,229,0.3)]"
            >
              {/* Inner Card Content */}
              <div className="relative h-full bg-[#0a0a0a] rounded-xl p-6 md:p-8 overflow-hidden">
                
                {/* Glow Effect la hover în spatele cardului */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 rounded-full`}></div>

                {/* Icon Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${service.color} bg-opacity-10 bg-clip-padding backdrop-filter backdrop-blur-sm border border-white/10 text-white shadow-lg`}>
                    {service.icon}
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                {/* Text Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {service.description}
                </p>

                {/* Linie decorativă jos */}
                <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${service.color} w-0 group-hover:w-full transition-all duration-500 ease-out`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* --- BUTTON MOBIL --- */}
        {isMobile && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              onClick={() => setIsExpanded(!isExpanded)}
              className="border-white/10 bg-white/5 text-white hover:bg-white/10 backdrop-blur-sm"
            >
              {isExpanded ? t.common.showLess : t.common.viewAll}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
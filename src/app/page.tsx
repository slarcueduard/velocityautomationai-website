'use client';

import { useState } from 'react';
import { useLocale } from '@/hooks/use-locale';

// --- Importuri Componente ---
import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import SolutionFinder from '@/components/solution-finder';
import ServicesSection from '@/components/services-section';
import Footer from '@/components/footer';
import { ContactForm } from '@/components/contact-form';
import { AutomationFieldsSection } from '@/components/automation-fields-section';
import { HowItWorks } from '@/components/how-it-works';
import { ImpactStats } from '@/components/impact-stats';
import { RoiCalculator } from '@/components/roi-calculator';
import { FaqSection } from '@/components/faq-section'; // Adauga importul

// --- IMPORT NOU PENTRU BANNER APP ---
import { AppPromoBanner } from '@/components/app-promo-banner';

export default function Home() {
  const [solutionForContact, setSolutionForContact] = useState('');

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <HeroSection />
        <ImpactStats />
        <SolutionFinder onFinalSolutionGenerated={setSolutionForContact} />
        <HowItWorks />
        <ServicesSection />
        <AutomationFieldsSection />
        
        <RoiCalculator />

        {/* --- BANNER NOU AICI --- */}
        <AppPromoBanner />
          {/* ADAUGA FAQ AICI */}
          <FaqSection />

        <ContactForm initialMessage={solutionForContact} />
      </main>
      
      <Footer />
    </div>
  );
}
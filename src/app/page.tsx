'use client';

import { useState } from 'react';
import HeroSection from '@/components/hero-section';
import SolutionFinder from '@/components/solution-finder';
import ServicesSection from '@/components/services-section';
import { ContactForm } from '@/components/contact-form';
import { AutomationFieldsSection } from '@/components/automation-fields-section';
import { HowItWorks } from '@/components/how-it-works';
import { ImpactStats } from '@/components/impact-stats';
import { RoiCalculator } from '@/components/roi-calculator';
import { FaqSection } from '@/components/faq-section';
import { AppPromoBanner } from '@/components/app-promo-banner';

export default function Home() {
  const [solutionForContact, setSolutionForContact] = useState('');

  return (
    <div className="flex flex-col">
      <HeroSection />
      <ImpactStats />
      <SolutionFinder onFinalSolutionGenerated={setSolutionForContact} />
      <HowItWorks />
      <ServicesSection />
      <AutomationFieldsSection />

      <RoiCalculator />

      <AppPromoBanner />
      <FaqSection />

      <ContactForm initialMessage={solutionForContact} />
    </div>
  );
}
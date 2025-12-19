'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, LayoutDashboard } from 'lucide-react'; 
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import LanguageSwitcher from './language-switcher'; 
import { useLocale } from '@/hooks/use-locale';

export default function Header() {
  const { t } = useLocale();
  const [isSheetOpen, setSheetOpen] = useState(false);

  const navLinks = [
    { href: '#how-it-works', label: t.header.howItWorks },
    { href: '#services', label: t.header.services },
    { href: '#ai-tool', label: t.header.aiTool },
    { href: '#fields', label: t.header.fields },
    { href: '#roi-calculator', label: "Calculator ROI" }, 
  ];

  const appLink = "https://app.velocityautomationai.com/";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl transition-all">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        
        {/* --- LOGO --- */}
        <Link href="/" className="flex items-center gap-3 group">
             <Image 
                src="/logo-nou.png" // Cale directa acum (din radacina public)
                alt="Velocity AI"
                width={180}  // Latime fixa (aproximativa)
                height={50}  // Inaltime fixa
                className="h-10 w-auto object-contain md:h-12"
                priority 
                unoptimized // Important pentru siguranta
             />
        </Link>

        {/* Meniul Desktop */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group">
              {link.label}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-indigo-500 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Butoane Dreapta */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher />
          
          <Button 
            asChild 
            variant="ghost" 
            className="text-gray-200 border border-pink-500/30 bg-pink-500/10 hover:bg-pink-500/20 hidden xl:flex"
          >
            <a href={appLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <svg className="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
              <span className="text-pink-200">Social Spark AI</span>
            </a>
          </Button>

          <Button asChild size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-6 shadow-lg shadow-indigo-500/20">
            <Link href="#contact-us">{t.header.getInTouch}</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden flex items-center gap-4">
          <LanguageSwitcher />
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white"><Menu /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black border-l border-white/10 text-white pt-12 w-full sm:w-[300px]">
               <div className="flex flex-col gap-6">
                  <div className="flex justify-center mb-4">
                    <Image 
                      src="/logo-nou.png" 
                      alt="Velocity AI" 
                      width={160}
                      height={45}
                      className="w-auto h-10 object-contain" 
                      unoptimized
                    />
                  </div>

                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setSheetOpen(false)} className="text-lg font-medium text-gray-300 hover:text-white border-b border-white/10 pb-2">
                      {link.label}
                    </Link>
                  ))}
                  
                  {/* Mobile App Link */}
                  <a 
                    href={appLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-3 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-200 mt-2"
                  >
                    <span>Launch Social Spark AI</span>
                  </a>

                  <Button asChild className="mt-2 bg-indigo-600 w-full h-12 text-lg"><Link href="#contact-us" onClick={() => setSheetOpen(false)}>Contact Us</Link></Button>
               </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
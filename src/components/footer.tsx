'use client';

import { Facebook, Instagram, Linkedin, MessageCircle, Send } from "lucide-react";
import { FaTiktok } from "react-icons/fa"; // Asigura-te ca ai react-icons instalat, daca nu, sterge importul si linia cu Tiktok
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from "@/hooks/use-locale";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const socialLinks = [
  { href: "https://facebook.com", icon: <Facebook className="w-5 h-5" /> },
  { href: "https://linkedin.com", icon: <Linkedin className="w-5 h-5" /> },
  { href: "https://instagram.com", icon: <Instagram className="w-5 h-5" /> },
  // Daca ai eroare la FaTiktok, sterge linia de mai jos
  { href: "https://tiktok.com", icon: <FaTiktok className="w-5 h-5" /> },
  { href: "https://whatsapp.com", icon: <MessageCircle className="w-5 h-5" /> },
];

export default function Footer() {
  const { t } = useLocale();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="container px-4 mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* COL 1: Brand & Logo */}
          <div className="md:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
              {/* Logo Alb-Negru Mic */}
              <Image
                src="/logo-nou.png"
                alt="Velocity AI"
                width={140}
                height={40}
                className="w-auto h-8 opacity-90"
              />
              <span className="text-lg font-bold text-white tracking-wide">VELOCITY AUTOMATION AI</span>
            </Link>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Accelerating business growth through intelligent automation solutions tailored for the modern era.
            </p>
          </div>

          {/* COL 2: Quick Links (Placeholder) */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li><Link href="/#services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-white transition-colors">Process</Link></li>
              <li><Link href="/#ai-tool" className="hover:text-white transition-colors">AI Tool</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/#contact-us" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* COL 3: Legal (Placeholder) */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>

          {/* COL 4: Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Stay Connected</h4>
            <form className="flex gap-2 mb-6">
              <Input
                type="email"
                placeholder="Email address"
                className="bg-white/5 border-white/10 text-white text-sm h-10 focus:border-white/30 rounded-lg"
              />
              <Button type="submit" size="icon" className="bg-white text-black hover:bg-gray-200 h-10 w-10 rounded-lg">
                <Send className="w-4 h-4" />
              </Button>
            </form>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-white transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10"
                >
                  {link.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-600">
            &copy; {currentYear} Velocity Automation AI. {t.footer.rights}
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs text-zinc-500 font-mono">All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
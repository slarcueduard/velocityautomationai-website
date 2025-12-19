import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter } from 'next/font/google';
import { LocaleProvider } from '@/hooks/use-locale';

export const metadata: Metadata = {
  title: 'Velocity Automation AI',
  description: 'AI-driven automation solutions for your business.',
};

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="font-body antialiased">
        <LocaleProvider>
          {children}
        </LocaleProvider>
        <Toaster />
      </body>
    </html>
  );
}

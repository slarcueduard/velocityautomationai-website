import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter } from 'next/font/google';
import { LocaleProvider } from '@/hooks/use-locale';
import Header from '@/components/header';
import Footer from '@/components/footer';

export const metadata: Metadata = {
  title: {
    template: '%s | Velocity Automation AI',
    default: 'Velocity Automation AI - Intelligent Business Automation',
  },
  description: 'Velocity Automation AI helps businesses scale with intelligent automation solutions, custom AI tools, and seamless workflow integration.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://velocityautomationai.com',
    siteName: 'Velocity Automation AI',
    title: 'Velocity Automation AI',
    description: 'Velocity Automation AI helps businesses scale with intelligent automation.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Velocity Automation AI',
      },
    ],
  },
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
      <body className="font-body antialiased bg-black text-white">
        <LocaleProvider>
          <Header />
          <main className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
        </LocaleProvider>
        <Toaster />
      </body>
    </html>
  );
}

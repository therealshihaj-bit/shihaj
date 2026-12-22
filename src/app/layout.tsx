import type { Metadata } from 'next';
import { Urbanist, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MotionProvider } from '@/components/motion/MotionPrimitives';
import { IntroPreloader } from '@/components/motion/IntroPreloader';
import { CustomCursor } from '@/components/motion/CustomCursor';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-urbanist',
  display: 'swap',
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://shihaj.com'),
  title: {
    default: 'Shihaj — Digital Marketing & Web Studio',
    template: '%s | Shihaj',
  },
  description:
    'Shihaj is a digital marketing partner helping businesses grow online through thoughtful strategy, strong creative, web development, SEO, and paid media.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Shihaj',
    title: 'Shihaj — Digital Marketing & Web Studio',
    description:
      'Make your next move your biggest. Web development, SEO, social media marketing, Google Ads, and Meta Ads.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${instrument.variable} ${mono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-canvas text-ink font-sans">
        <MotionProvider>
          <IntroPreloader />
          <CustomCursor />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Manrope, Noto_Sans_Devanagari, Playfair_Display } from 'next/font/google';
import { BRAND } from '@/data/brand';
import { TOUR_ASSETS } from '@/data/tours';
import { buildTravelAgencySchema, getSiteUrl } from '@/lib/seo';
import { MotionProvider } from '@/components/providers/MotionProvider';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { FloatingContactBar } from '@/components/shared/FloatingContactBar';
import { JsonLd } from '@/components/shared/JsonLd';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-devanagari',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND.name} | Domestic Tour Packages from Ranchi, Jharkhand`,
    template: `%s`,
  },
  description:
    'Trusted Ranchi, Jharkhand tour operator for domestic tour packages across India — Char Dham Yatra, Kashi Ayodhya, Kashmir, Rajasthan heritage, Kerala, and customized Indian holidays.',
  keywords: [
    'domestic tour packages from Ranchi',
    'Jharkhand tour operators',
    'Char Dham Yatra from Ranchi',
    'Rajasthan tours from Ranchi',
    'Kashmir tours from Jharkhand',
    'spiritual tourism India',
    'heritage tourism India',
    'customized Indian holiday packages',
    'No.1 Tour & Travels Ranchi',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/assets/aistudio/No.1_India_Tour___Travels_Logo_21e9cae7.png',
    apple: '/assets/aistudio/No.1_India_Tour___Travels_Logo_21e9cae7.png',
  },
  openGraph: {
    title: `${BRAND.name} | Domestic Tour Packages from Ranchi`,
    description:
      'Explore 20 curated All-India domestic holidays departing Ranchi — pilgrimage yatras, Himalayan valleys, heritage circuits, and custom India tours under MSR management.',
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND.name,
    url: siteUrl,
    images: [
      {
        url: TOUR_ASSETS.heroIndia.src,
        width: TOUR_ASSETS.heroIndia.width,
        height: TOUR_ASSETS.heroIndia.height,
        alt: 'Incredible India royal lake palace and domestic heritage travel with No.1 Tour & Travels Ranchi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} | Domestic Tour Packages from Ranchi`,
    description:
      'Trusted Jharkhand tour operator for All-India domestic pilgrimages, heritage circuits, family retreats, and custom holiday plans.',
    images: [TOUR_ASSETS.heroIndia.src],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const travelAgencySchema = buildTravelAgencySchema();

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable} ${notoDevanagari.variable}`}
    >
      <head>
        <JsonLd data={travelAgencySchema} />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 overflow-x-clip focus:outline-none">
            {children}
          </main>
          <SiteFooter />
          <FloatingContactBar />
        </MotionProvider>
      </body>
    </html>
  );
}

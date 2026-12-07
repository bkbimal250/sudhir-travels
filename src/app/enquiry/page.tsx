import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { TOUR_ASSETS } from '@/data/tours';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { JsonLd } from '@/components/shared/JsonLd';
import { EnquiryHubClient } from '@/features/enquiry/EnquiryHubClient';

export const metadata: Metadata = {
  title: `Travel Enquiry Desk — Ranchi, Jharkhand | ${BRAND.name}`,
  description:
    'Contact No.1 Tour & Travels in Ranchi to plan Char Dham Yatra, Rajasthan, Kashmir, or customized Indian holiday packages via WhatsApp or direct phone consultation.',
  keywords: [
    'domestic tour enquiry Ranchi',
    'Char Dham Yatra from Ranchi enquiry',
    'Rajasthan Kashmir tour quote Jharkhand',
    'customized Indian holiday packages',
  ],
  alternates: {
    canonical: '/enquiry',
  },
  openGraph: {
    title: `Travel Enquiry & Custom Tour Desk | ${BRAND.name}`,
    description:
      'Prepare a domestic India travel enquiry or 4-step custom itinerary from Ranchi, Jharkhand.',
    type: 'website',
    url: '/enquiry',
    images: [
      {
        url: TOUR_ASSETS.varanasiGhats.src,
        width: TOUR_ASSETS.varanasiGhats.width,
        height: TOUR_ASSETS.varanasiGhats.height,
        alt: 'No.1 Tour & Travels Ranchi Enquiry Desk',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Travel Enquiry Desk | ${BRAND.name}`,
    description:
      'Plan domestic India tours or build a custom itinerary from Ranchi via WhatsApp or phone.',
    images: [TOUR_ASSETS.varanasiGhats.src],
  },
};

interface EnquiryPageProps {
  searchParams: Promise<{ mode?: string }>;
}

export default async function EnquiryPage({ searchParams }: EnquiryPageProps) {
  const params = await searchParams;
  const initialMode = params.mode === 'custom' ? 'custom' : 'general';
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Enquiry Desk', path: '/enquiry' },
  ]);

  return (
    <Section spacing="default" surface="canvas">
      <JsonLd data={breadcrumbSchema} />
      <Container className="space-y-6">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-foreground hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="font-medium text-foreground">Enquiry Desk</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Heading variant="eyebrow" as="p">
              Ranchi Enquiry Desk
            </Heading>
            <Heading variant="h1" as="h1">
              Plan your domestic India itinerary
            </Heading>
            <p className="font-devanagari text-base text-secondary-accent dark:text-accent">
              {BRAND.hindiTagline}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Prepare your travel summary with preferred Indian destinations,
              dates, accommodation tier, and group details. No online payment,
              SMS, or automatic server booking occurs here — review your details
              and continue directly on WhatsApp or call our Ranchi desk.
            </p>

            <Card variant="subtle" padding="md" className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Headquarters &amp; Primary Departure
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {BRAND.headquarters.fullLocation}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Click-to-Call Desk
                  </p>
                  <a
                    href={`tel:${BRAND.contact.phoneRaw}`}
                    className="text-sm font-semibold text-primary hover:underline tabular-nums"
                  >
                    {BRAND.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    WhatsApp Desk ({BRAND.management} Management)
                  </p>
                  <a
                    href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-primary hover:underline tabular-nums"
                  >
                    Chat on WhatsApp ({BRAND.contact.phoneDisplay})
                  </a>
                </div>
              </div>
            </Card>

            <div className="pt-1">
              <Button asChild variant="outline" size="sm">
                <Link href="/custom-tour">
                  Open Dedicated Full-Page Custom Tour Planner →
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryHubClient initialMode={initialMode} />
          </div>
        </div>
      </Container>
    </Section>
  );
}

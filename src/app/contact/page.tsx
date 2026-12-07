import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Clock, Compass, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { TOUR_ASSETS } from '@/data/tours';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { JsonLd } from '@/components/shared/JsonLd';
import { EnquiryForm } from '@/features/enquiry/EnquiryForm';

export const metadata: Metadata = {
  title: `Contact Us — Ranchi Travel Desk | ${BRAND.name}`,
  description:
    'Contact No.1 Tour & Travels (MSR Management) in Ranchi, Jharkhand by direct phone or WhatsApp (+91 91555 06500) for All-India domestic tour quotes and itineraries.',
  keywords: [
    'contact No.1 Tour & Travels Ranchi',
    'Jharkhand tour operators phone number',
    'Ranchi travel desk WhatsApp',
    'domestic tour enquiry Ranchi',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `Contact ${BRAND.name} | Ranchi, Jharkhand`,
    description:
      'Speak directly with our Ranchi domestic travel planners by phone or WhatsApp (+919155506500).',
    type: 'website',
    url: '/contact',
    images: [
      {
        url: TOUR_ASSETS.heroIndia.src,
        width: TOUR_ASSETS.heroIndia.width,
        height: TOUR_ASSETS.heroIndia.height,
        alt: 'Contact No.1 Tour & Travels in Ranchi Jharkhand',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact ${BRAND.name} | Ranchi, Jharkhand`,
    description:
      'Direct phone and WhatsApp consultation (+91 91555 06500) for All-India domestic tour quotes.',
    images: [TOUR_ASSETS.heroIndia.src],
  },
};

export default function ContactPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ]);

  return (
    <Section spacing="default" surface="canvas">
      <JsonLd data={breadcrumbSchema} />
      <Container className="space-y-8">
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
            <li className="font-medium text-foreground">Contact Us</li>
          </ol>
        </nav>

        <div className="max-w-3xl space-y-2 border-b border-border pb-6">
          <Heading variant="eyebrow" as="p">
            Direct Ranchi Desk · Management: {BRAND.management}
          </Heading>
          <Heading variant="h1" as="h1">
            Contact {BRAND.name}
          </Heading>
          <p className="font-devanagari text-sm sm:text-base text-secondary-accent dark:text-accent">
            रांची, झारखण्ड से सम्पूर्ण भारत यात्रा हेतु सीधे फ़ोन या व्हाट्सएप द्वारा संपर्क करें।
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            No bots or automated call centres. Connect directly with our Ranchi operations desk on
            phone or WhatsApp (+91 91555 06500), or prepare a structured tour enquiry below to send
            in one click.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Confirmed Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <Card variant="elevated" padding="lg" className="space-y-5">
              <div className="space-y-1">
                <Heading variant="eyebrow" as="p">
                  Confirmed Desk Information
                </Heading>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {BRAND.name} ({BRAND.management})
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Base City &amp; Primary Departure Hub
                    </p>
                    <p className="font-semibold text-foreground">
                      {BRAND.headquarters.fullLocation}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{BRAND.scope}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Direct Phone</p>
                    <a
                      href={`tel:${BRAND.contact.phoneRaw}`}
                      className="font-semibold text-primary hover:underline tabular-nums"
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
                    <p className="text-xs font-medium text-muted-foreground">WhatsApp Consultation</p>
                    <a
                      href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary hover:underline tabular-nums"
                    >
                      {BRAND.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Enquiry Desk Hours</p>
                    <p className="font-medium text-foreground">{BRAND.contact.deskHours}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-border">
                <Button asChild variant="accent" size="md" className="flex-1">
                  <a
                    href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" size="md" className="flex-1">
                  <a href={`tel:${BRAND.contact.phoneRaw}`} className="tabular-nums">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Desk
                  </a>
                </Button>
              </div>
            </Card>

            <Card variant="subtle" padding="md" className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Planning Multiple Destinations?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Use our interactive 4-step custom planner to specify adults, children, seniors, room
                count, transport type, and budget preference before sending via WhatsApp.
              </p>
              <Button asChild variant="primary" size="sm" className="w-full">
                <Link href="/custom-tour">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Launch 4-Step Custom Tour Planner
                </Link>
              </Button>
            </Card>
          </div>

          {/* Right Column: Structured Enquiry Summary Form */}
          <div className="lg:col-span-7">
            <Card variant="elevated" padding="lg">
              <EnquiryForm />
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}

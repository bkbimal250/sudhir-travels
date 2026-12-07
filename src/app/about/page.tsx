import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  ChevronRight,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { WHY_CHOOSE_PILLARS } from '@/data/homepage';
import { TOUR_ASSETS } from '@/data/tours';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { JsonLd } from '@/components/shared/JsonLd';
import { SafeImage } from '@/components/shared/SafeImage';

export const metadata: Metadata = {
  title: `About Us | ${BRAND.name} (Ranchi, Jharkhand)`,
  description:
    'Learn about No.1 Tour & Travels (Your Journey, Our Care) under MSR management in Ranchi, Jharkhand — dedicated exclusively to domestic Indian tourism across 20 curated packages and custom routes.',
  keywords: [
    'No.1 Tour & Travels Ranchi',
    'Jharkhand tour operators',
    'MSR Management Ranchi',
    'domestic tour packages from Ranchi',
    'All India travel agency Ranchi',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: `About ${BRAND.name} | Ranchi Domestic Travel Planners`,
    description:
      'Operated under MSR management from Ranchi, Jharkhand for All-India domestic tourism.',
    type: 'website',
    url: '/about',
    images: [
      {
        url: TOUR_ASSETS.jharkhandFalls.src,
        width: TOUR_ASSETS.jharkhandFalls.width,
        height: TOUR_ASSETS.jharkhandFalls.height,
        alt: 'Waterfalls and forested plateaus in Jharkhand curated by No.1 Tour & Travels',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `About ${BRAND.name} | Ranchi, Jharkhand`,
    description:
      'Dedicated domestic Indian travel planners in Ranchi, Jharkhand under MSR management.',
    images: [TOUR_ASSETS.jharkhandFalls.src],
  },
};

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <Section spacing="default" surface="canvas">
        <Container className="space-y-10">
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
              <li className="font-medium text-foreground">About Us</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Heading variant="eyebrow" as="p">
                {BRAND.name} · Management: {BRAND.management}
              </Heading>
              <Heading variant="h1" as="h1">
                {BRAND.tagline} — Domestic Indian Travel Coordinated from Ranchi
              </Heading>
              <p className="font-devanagari text-base sm:text-lg text-secondary-accent dark:text-accent">
                {BRAND.hindiTagline} — रांची, झारखण्ड से सम्पूर्ण भारत की आत्मीय यात्रा।
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Headquartered in <strong>{BRAND.headquarters.fullLocation}</strong> under{' '}
                <strong>{BRAND.management}</strong> management, {BRAND.name} focuses solely on
                domestic tourism within India. Every journey—whether a weekend Jharkhand
                waterfall drive or an extended Char Dham Yatra—is planned directly through
                transparent phone and WhatsApp consultation without automated call centres.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="primary" size="md">
                  <Link href="/explore-india">Explore India Circuits</Link>
                </Button>
                <Button asChild variant="outline" size="md">
                  <Link href="/custom-tour">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    Custom Tour Planner
                  </Link>
                </Button>
                <Button asChild variant="accent" size="md">
                  <a
                    href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp {BRAND.contact.phoneDisplay}
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-muted">
                <SafeImage
                  src={TOUR_ASSETS.jharkhandFalls}
                  alt="Chota Nagpur waterfall canyon representing No.1 Tour & Travels home base in Ranchi Jharkhand"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Verified Brand Identity & Core Principles */}
      <Section spacing="default" surface="subtle">
        <Container className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <Heading variant="eyebrow" as="p">
              How We Work
            </Heading>
            <Heading variant="h2" as="h2">
              Personal Accountability, Honest Pricing &amp; Domestic Focus
            </Heading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <Card key={pillar.index} variant="elevated" padding="md" className="space-y-2.5">
                <p className="font-display text-2xl font-semibold text-secondary-accent dark:text-accent tabular-nums">
                  {pillar.index}
                </p>
                <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
            <Card variant="elevated" padding="lg" className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                Verified Operational Commitments
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                Transparent Domestic Planning Policy
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-foreground">All-India Scope Only:</strong> We plan
                    exclusively Indian domestic tours across all states and union territories—never
                    international travel.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-foreground">Pricing On Request:</strong> Custom quotes
                    reflect your exact family headcount, travel month, vehicle choice, and room tier—no
                    misleading base fares.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-foreground">Illustrative Sample Stays:</strong> Sample
                    itineraries, meal plans, and hotels shown online remain illustrative and subject
                    to written confirmation.
                  </span>
                </li>
              </ul>
            </Card>

            <Card id="departures" variant="elevated" padding="lg" className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                Confirmed Desk Details
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                Reach Our Ranchi Coordination Desk Directly
              </h3>
              <dl className="space-y-2.5 text-sm border-t border-border pt-3">
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted-foreground">Brand Name</dt>
                  <dd className="font-semibold text-foreground">{BRAND.name}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted-foreground">Management</dt>
                  <dd className="font-semibold text-foreground">{BRAND.management}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted-foreground">Base Location</dt>
                  <dd className="font-semibold text-foreground">{BRAND.headquarters.fullLocation}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted-foreground">Phone &amp; WhatsApp</dt>
                  <dd className="font-semibold text-primary tabular-nums">
                    <a href={`tel:${BRAND.contact.phoneRaw}`} className="hover:underline">
                      {BRAND.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted-foreground">Desk Hours</dt>
                  <dd className="font-medium text-foreground">{BRAND.contact.deskHours}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button asChild variant="primary" size="sm">
                  <Link href="/contact">Open Contact &amp; Enquiry Page</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href={`tel:${BRAND.contact.phoneRaw}`}>
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call Now
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}

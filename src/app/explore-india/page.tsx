import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Compass, MapPin, MessageCircle } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { TOUR_CATEGORY_CONFIGS } from '@/data/categories';
import { TOUR_ASSETS } from '@/data/tours';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { getAllDestinationGuides } from '@/services/destination-service';
import { getRegionalShowcases } from '@/services/tour-service';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { JsonLd } from '@/components/shared/JsonLd';
import { SafeImage } from '@/components/shared/SafeImage';

export const metadata: Metadata = {
  title: `Explore India Domestic Tourism Hub | ${BRAND.name}`,
  description:
    'Explore All-India domestic tourism from Ranchi, Jharkhand across all 28 States, 8 Union Territories, 7 travel categories, and 20 curated holiday circuits under MSR management.',
  keywords: [
    'domestic tour packages from Ranchi',
    'Jharkhand tour operators',
    'spiritual tourism India',
    'heritage tourism India',
    'customized Indian holiday packages',
  ],
  alternates: {
    canonical: '/explore-india',
  },
  openGraph: {
    title: `Explore Incredible India from Ranchi | ${BRAND.name}`,
    description:
      'Discover North, South, East, West, Central, and Northeast India travel guides, pilgrimage routes, heritage circuits, hill stations, beaches, and custom tours.',
    type: 'website',
    url: '/explore-india',
    images: [
      {
        url: TOUR_ASSETS.udaipurLake.src,
        width: TOUR_ASSETS.udaipurLake.width,
        height: TOUR_ASSETS.udaipurLake.height,
        alt: 'Explore All-India domestic travel hubs curated from Ranchi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Explore Incredible India from Ranchi | ${BRAND.name}`,
    description:
      'Explore domestic Indian tour categories, 6 regional zones, and 36 state and UT guides curated from Ranchi.',
    images: [TOUR_ASSETS.udaipurLake.src],
  },
};

export default function ExploreIndiaPage() {
  const regions = getRegionalShowcases();
  const destinations = getAllDestinationGuides();

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Explore India', path: '/explore-india' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero Editorial Overview */}
      <Section spacing="default" surface="canvas">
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
              <li className="font-medium text-foreground">Explore India</li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-3 border-b border-border pb-8">
            <Heading variant="eyebrow" as="p">
              All-India Domestic Tourism · Ranchi Dispatch
            </Heading>
            <Heading variant="h1" as="h1">
              Explore Incredible India — 28 States, 8 Union Territories &amp; 20 Curated Circuits
            </Heading>
            <p className="font-devanagari text-base text-secondary-accent dark:text-accent">
              अतुल्य भारत दर्शन — झारखण्ड से सम्पूर्ण भारत के तीर्थ, धरोहर, पर्वत, वन्यजीव और समुद्र तटों की आत्मीय यात्रा।
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {BRAND.name} operates exclusively across domestic India from our Ranchi, Jharkhand
              headquarters under {BRAND.management} management. Choose between 7 dedicated travel
              themes, inspect state-by-state cultural and seasonal guides, or request custom dates.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild variant="primary" size="md">
                <Link href="/tours">Browse All 20 Tour Packages</Link>
              </Button>
              <Button asChild variant="outline" size="md">
                <Link href="/destinations">Full Landmarks &amp; States Atlas</Link>
              </Button>
              <Button asChild variant="accent" size="md">
                <Link href="/custom-tour">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Plan Custom Tour
                </Link>
              </Button>
            </div>
          </div>

          {/* 7 Travel Category Hubs */}
          <div className="space-y-5">
            <div className="space-y-1.5">
              <Heading variant="eyebrow" as="p">
                Browse by Travel Style
              </Heading>
              <Heading variant="h2" as="h2">
                7 Dedicated Domestic Tour Categories
              </Heading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TOUR_CATEGORY_CONFIGS.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/${cat.slug}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface-elevated hover:border-primary/40 transition-colors"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                      <SafeImage
                        src={cat.heroImage}
                        alt={cat.heroImageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5 space-y-1.5">
                      <p className="font-devanagari text-xs text-secondary-accent dark:text-accent">
                        {cat.hindiTitle}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-border px-5 py-3 flex items-center justify-between text-xs font-semibold text-primary">
                    <span>Open Category Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 6 Regional Zones */}
      <Section spacing="default" surface="subtle">
        <Container className="space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <Heading variant="eyebrow" as="p">
              Regional Corridors
            </Heading>
            <Heading variant="h2" as="h2">
              Explore India Across All Six Geographic Regions
            </Heading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {regions.map((reg) => (
              <Card key={reg.zone} variant="elevated" padding="md" className="space-y-3">
                <div className="flex items-baseline justify-between gap-2 border-b border-border pb-2">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {reg.zone}
                  </h3>
                  <span className="font-devanagari text-xs text-secondary-accent dark:text-accent">
                    {reg.hindiZone}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-foreground">{reg.headline}</p>
                <p className="text-xs text-muted-foreground">
                  <strong>States Covered:</strong> {reg.keyStates}
                </p>
                <p className="text-xs text-muted-foreground">
                  <strong>Recommended Window:</strong> {reg.bestWindow}
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/destinations?zone=${encodeURIComponent(reg.zone)}`}>
                      State Guides
                    </Link>
                  </Button>
                  <Button asChild variant="subtle" size="sm">
                    <Link href={`/tours?zone=${encodeURIComponent(reg.zone)}`}>
                      View Tours
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Complete 36 States & Union Territories Index */}
      <Section spacing="default" surface="canvas">
        <Container className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-1.5">
              <Heading variant="eyebrow" as="p">
                State &amp; Union Territory Travel Guides
              </Heading>
              <Heading variant="h2" as="h2">
                All 36 Indian Destination Guides
              </Heading>
            </div>
            <Button asChild variant="accent" size="sm">
              <a
                href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp Ranchi Desk
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {destinations.map((dest) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="flex flex-col justify-between gap-1 rounded-md border border-border bg-surface-elevated p-3.5 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-foreground">
                    <MapPin
                      className="h-3.5 w-3.5 text-secondary-accent dark:text-accent shrink-0"
                      aria-hidden="true"
                    />
                    {dest.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground shrink-0">
                    {dest.entityType === 'Union Territory' ? 'UT' : 'State'}
                  </span>
                </div>
                <p className="font-devanagari text-[11px] text-muted-foreground truncate">
                  {dest.hindiName}
                </p>
                <p className="text-[11px] text-primary font-medium pt-1">
                  {dest.linkedTourSlugs.length > 0
                    ? `${dest.linkedTourSlugs.length} Package Match${dest.linkedTourSlugs.length > 1 ? 'es' : ''} · Open Guide →`
                    : 'Custom Tour Guide →'}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

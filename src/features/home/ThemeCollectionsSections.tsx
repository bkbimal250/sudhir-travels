'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getTourBySlug } from '@/services/tour-service';
import { formatDuration } from '@/lib/format';
import type { IndiaRegion } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { SafeImage } from '@/components/shared/SafeImage';

interface SectionActionProps {
  onPlanTrip: (circuitTitle?: string, region?: IndiaRegion) => void;
}

const PILGRIMAGE_SLUGS = [
  'char-dham-yatra',
  'kashi-ayodhya-prayagraj',
  'maharashtra-jyotirlinga-tour',
] as const;

const LANDSCAPE_SLUGS = [
  'darjeeling-gangtok',
  'andaman-island-escape',
  'madhya-pradesh-heritage-wildlife',
  'leh-ladakh-adventure',
] as const;

export function PilgrimageSection({ onPlanTrip }: SectionActionProps) {
  const pilgrimageTours = React.useMemo(
    () =>
      PILGRIMAGE_SLUGS.map((slug) => getTourBySlug(slug)).filter((tour) =>
        Boolean(tour)
      ),
    []
  );

  const kashiTour = getTourBySlug('kashi-ayodhya-prayagraj');

  return (
    <Section id="pilgrimage" spacing="default" surface="heritage">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <Heading variant="eyebrow" tone="heritage" as="p">
                Spiritual &amp; Pilgrimage Journeys
              </Heading>
              <Heading variant="h2" tone="heritage" as="h2">
                Sacred riverfronts and temple yatras with unhurried care
              </Heading>
              <p className="font-devanagari text-sm sm:text-base font-medium text-heritage-terracotta">
                चार धाम, काशी, अयोध्या, प्रयागराज एवं ज्योतिर्लिंग की श्रद्धापूर्ण पारिवारिक यात्रा।
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Designed around elders and multi-generational families from Jharkhand and
                across India — featuring calm morning darshan schedules, illustrative clean
                vegetarian-friendly stays, and reliable vehicle support.
              </p>
            </div>

            <div className="space-y-3 border-t border-heritage-gold/40 pt-5">
              {pilgrimageTours.map((tour) => {
                if (!tour) return null;
                return (
                  <div
                    key={tour.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-heritage-gold/35 bg-card p-4 shadow-xs"
                  >
                    <div className="space-y-0.5">
                      <h3 className="font-sans text-base font-semibold text-foreground">
                        <Link
                          href={`/tours/${tour.slug}`}
                          className="hover:text-primary transition-colors"
                        >
                          {tour.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {tour.destinations.slice(0, 3).join(' · ')} ·{' '}
                        {formatDuration(
                          tour.duration.days,
                          tour.duration.nights,
                          tour.duration.isFlexible
                        )}{' '}
                        · Pricing: {tour.pricingStatus}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="heritage"
                      size="sm"
                      onClick={() => onPlanTrip(tour.title, tour.region)}
                    >
                      Enquire Yatra
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            {kashiTour && (
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px] w-full overflow-hidden rounded-lg border border-heritage-gold/45 bg-muted shadow-sm">
                <SafeImage
                  src={kashiTour.featuredImage.image}
                  alt={kashiTour.featuredImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-heritage-gold">
                    Sacred Heartland Circuit · On Request
                  </p>
                  <p className="font-display text-xl font-semibold mt-1">
                    {kashiTour.featuredImage.caption}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function HeritageSection({ onPlanTrip }: SectionActionProps) {
  const rajasthanTour = getTourBySlug('royal-rajasthan-darshan');
  const goldenTriangleTour = getTourBySlug('delhi-agra-jaipur');

  return (
    <Section id="heritage" spacing="default" surface="white">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2">
            <Heading variant="eyebrow" tone="heritage" as="p">
              Historical Places &amp; Indian Heritage
            </Heading>
            <Heading variant="h2" tone="heritage" as="h2">
              Stone citadels, royal lakes, and timeless architecture
            </Heading>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Experience India&apos;s living architectural record from Rajput lake palaces and
              Taj Mahal marble symmetry to South Indian temple corridors and Gujarat stepwells.
            </p>
          </div>
          {rajasthanTour && (
            <Button
              type="button"
              variant="heritage"
              size="md"
              onClick={() => onPlanTrip(rajasthanTour.title, rajasthanTour.region)}
            >
              Plan Heritage Circuit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {rajasthanTour && (
            <Card variant="heritage" padding="none" className="lg:col-span-7 overflow-hidden flex flex-col">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                <SafeImage
                  src={rajasthanTour.coverImage.image}
                  alt={rajasthanTour.coverImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-heritage-terracotta">
                    {rajasthanTour.state} ·{' '}
                    {formatDuration(
                      rajasthanTour.duration.days,
                      rajasthanTour.duration.nights,
                      rajasthanTour.duration.isFlexible
                    )}{' '}
                    · Pricing: {rajasthanTour.pricingStatus}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-navy">
                    <Link
                      href={`/tours/${rajasthanTour.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {rajasthanTour.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {rajasthanTour.shortDescription}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/tours/${rajasthanTour.slug}`}>View 7-Day Plan</Link>
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => onPlanTrip(rajasthanTour.title, rajasthanTour.region)}
                  >
                    Enquire Rajasthan
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {goldenTriangleTour && (
            <Card variant="elevated" padding="none" className="lg:col-span-5 overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <SafeImage
                  src={goldenTriangleTour.featuredImage.image}
                  alt={goldenTriangleTour.featuredImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-heritage-terracotta">
                    {goldenTriangleTour.state} ·{' '}
                    {formatDuration(
                      goldenTriangleTour.duration.days,
                      goldenTriangleTour.duration.nights,
                      goldenTriangleTour.duration.isFlexible
                    )}{' '}
                    · Pricing: {goldenTriangleTour.pricingStatus}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    <Link
                      href={`/tours/${goldenTriangleTour.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {goldenTriangleTour.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {goldenTriangleTour.shortDescription}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/tours/${goldenTriangleTour.slug}`}>View Itinerary</Link>
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      onPlanTrip(goldenTriangleTour.title, goldenTriangleTour.region)
                    }
                  >
                    Enquire Golden Triangle
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </Container>
    </Section>
  );
}

export function LandscapesSection({ onPlanTrip }: SectionActionProps) {
  const landscapeTours = React.useMemo(
    () =>
      LANDSCAPE_SLUGS.map((slug) => getTourBySlug(slug)).filter((tour) =>
        Boolean(tour)
      ),
    []
  );

  return (
    <Section id="landscapes" spacing="default" surface="subtle">
      <Container>
        <div className="max-w-2xl space-y-2 mb-10">
          <Heading variant="eyebrow" as="p">
            Hill Stations · Beaches · Wildlife · Adventure
          </Heading>
          <Heading variant="h2" as="h2">
            Every Indian landscape, thoughtfully arranged
          </Heading>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Pair cool mountain tea slopes with quiet coral bays, tiger reserves, or
            high-altitude Himalayan valleys — all within India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {landscapeTours.map((tour) => {
            if (!tour) return null;
            return (
              <Card
                key={tour.id}
                variant="elevated"
                padding="none"
                className="flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <SafeImage
                    src={tour.featuredImage.image}
                    alt={tour.featuredImage.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-heritage-terracotta">
                      {tour.categories[0]}
                    </p>
                    <h3 className="font-sans text-lg font-semibold text-foreground">
                      <Link
                        href={`/tours/${tour.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {tour.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {tour.destinations.slice(0, 3).join(' · ')}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                      {tour.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <Link href={`/tours/${tour.slug}`}>Itinerary</Link>
                    </Button>
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      onClick={() => onPlanTrip(tour.title, tour.region)}
                    >
                      Enquire
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

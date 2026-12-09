'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Expand, RotateCcw } from 'lucide-react';
import {
  getAllTours,
  getPopularHomeTours,
  getRegionalShowcases,
  getTravelInterests,
  queryTours,
} from '@/services/tour-service';
import { formatDuration } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { IndiaRegion, TravelStyle } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { LazyLightbox } from '@/components/shared/LazyLightbox';
import { SafeImage } from '@/components/shared/SafeImage';
import type { DiscoverySearchCriteria } from '@/features/home/TravelDiscoveryPanel';

interface DiscoveryShowcaseProps {
  criteria: DiscoverySearchCriteria;
  onResetCriteria: () => void;
  onSelectInterestFilter: (region: IndiaRegion, category: TravelStyle) => void;
  onPlanTrip: (circuitTitle?: string, region?: IndiaRegion) => void;
}

export function TravelInterestsSection({
  onSelectInterestFilter,
}: {
  onSelectInterestFilter: (region: IndiaRegion, category: TravelStyle) => void;
}) {
  const interests = React.useMemo(() => getTravelInterests(), []);

  return (
    <Section id="interests" spacing="default" surface="canvas" className="pt-10 sm:pt-14">
      <Container>
        <div className="max-w-2xl space-y-2 mb-10">
          <Heading variant="eyebrow" as="p">
            Explore by Travel Interest
          </Heading>
          <Heading variant="h2" as="h2">
            Journeys shaped around how your family travels
          </Heading>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Whether seeking quiet temple darshan, historic forts, mountain passes, or coastal
            retreats across India, begin with the pace that suits you best.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {interests.map((interest) => (
            <button
              key={interest.id}
              type="button"
              onClick={() => onSelectInterestFilter(interest.region, interest.category)}
              className="group text-left rounded-lg border border-border bg-card overflow-hidden shadow-xs transition-all hover:border-primary/45 hover:shadow-sm cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <SafeImage
                  src={interest.image}
                  alt={interest.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <h3 className="font-sans text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {interest.title}
                  </h3>
                  <p className="font-devanagari text-xs font-medium text-heritage-terracotta">
                    {interest.hindiTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1">
                    {interest.description}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground border-t border-border pt-3">
                  {interest.samplePlaces}
                </p>
              </div>
            </button>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function PopularPackagesSection({
  criteria,
  onResetCriteria,
  onPlanTrip,
}: Pick<DiscoveryShowcaseProps, 'criteria' | 'onResetCriteria' | 'onPlanTrip'>) {
  const [lightboxIndex, setLightboxIndex] = React.useState(-1);

  const hasActiveFilter =
    criteria.region !== 'All' ||
    criteria.category !== 'All' ||
    criteria.durationBand !== 'all';

  const totalCatalogCount = React.useMemo(() => getAllTours().length, []);

  const displayedTours = React.useMemo(() => {
    if (!hasActiveFilter) {
      return getPopularHomeTours(6);
    }
    return queryTours({
      region: criteria.region,
      category: criteria.category,
      durationBand: criteria.durationBand,
    });
  }, [criteria, hasActiveFilter]);

  const slides = React.useMemo(
    () =>
      displayedTours.map((tour) => ({
        src: tour.featuredImage.image.src,
        alt: tour.featuredImage.alt,
        title: `${tour.title} — ${tour.state}`,
      })),
    [displayedTours]
  );

  return (
    <Section id="popular-tours" spacing="default" surface="subtle">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <Heading variant="eyebrow" as="p">
              Popular Domestic Tour Packages
            </Heading>
            <Heading variant="h2" as="h2">
              Curated circuits from Ranchi and across India
            </Heading>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {hasActiveFilter
                ? `Showing ${displayedTours.length} matching package${displayedTours.length === 1 ? '' : 's'} out of ${totalCatalogCount}`
                : `Featured highlights from our ${totalCatalogCount} domestic India packages`}
              {criteria.travelMonth !== 'Any Month' ? ` · Target: ${criteria.travelMonth}` : ''}
              {` · ${criteria.travellers} traveller${criteria.travellers === 1 ? '' : 's'} · Illustrative plans subject to confirmation`}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {hasActiveFilter && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onResetCriteria}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Filters
              </Button>
            )}
            <Button asChild variant="outline" size="sm">
              <Link href="/tours">
                Explore All {totalCatalogCount} Packages
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        {displayedTours.length === 0 ? (
          <Card variant="elevated" padding="lg" className="text-center space-y-4">
            <Heading variant="h3" as="h3">
              No preset circuit matched those exact filters
            </Heading>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              Our Ranchi operations desk builds custom All-India domestic itineraries under
              Apni Pasand Ka India Tour for any combination of dates, states, and group sizes.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Button
                type="button"
                variant="primary"
                onClick={() =>
                  onPlanTrip(
                    'Apni Pasand Ka India Tour',
                    criteria.region === 'All' ? 'Jharkhand & East' : criteria.region
                  )
                }
              >
                Request Custom Itinerary
              </Button>
              <Button type="button" variant="outline" onClick={onResetCriteria}>
                Reset Filters
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedTours.map((tour, idx) => (
              <Card
                key={tour.id}
                variant="elevated"
                padding="none"
                className="flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <SafeImage
                    src={tour.thumbnailImage.image}
                    alt={tour.thumbnailImage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Preview photo of ${tour.title}`}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-navy/80 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-navy transition-colors cursor-pointer"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground mb-2">
                    <span>{tour.state}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {formatDuration(
                        tour.duration.days,
                        tour.duration.nights,
                        tour.duration.isFlexible
                      )}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>From {tour.primaryDepartureCity}</span>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-lg sm:text-xl">
                      <Link
                        href={`/tours/${tour.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {tour.title}
                      </Link>
                    </CardTitle>
                    <p className="font-devanagari text-xs font-medium text-heritage-terracotta">
                      {tour.hindiTitle}
                    </p>
                  </CardHeader>

                  <CardContent className="flex-1 space-y-3">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {tour.shortDescription}
                    </p>
                    <ul className="space-y-1 text-xs text-muted-foreground border-t border-border pt-3">
                      {tour.highlights.slice(0, 3).map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        Pricing: {tour.pricingStatus}
                      </p>
                      <p className="text-xs font-medium text-foreground">
                        {tour.availabilityStatus}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/tours/${tour.slug}`}>Itinerary</Link>
                      </Button>
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => onPlanTrip(tour.title, tour.region)}
                      >
                        Enquire
                      </Button>
                    </div>
                  </CardFooter>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Container>

      <LazyLightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={slides}
        withPlugins={false}
      />
    </Section>
  );
}

export function RegionalDiscoverySection({
  onPlanTrip,
}: {
  onPlanTrip: (circuitTitle?: string, region?: IndiaRegion) => void;
}) {
  const regionalShowcases = React.useMemo(() => getRegionalShowcases(), []);

  return (
    <Section id="regions" spacing="default" surface="canvas">
      <Container>
        <div className="max-w-2xl space-y-2 mb-10">
          <Heading variant="eyebrow" as="p">
            Discover India by Region
          </Heading>
          <Heading variant="h2" as="h2">
            Six domestic zones, one unified Ranchi desk
          </Heading>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Explore North, South, East, West, Central, and Northeast India with routes tailored
            to seasonal weather and comfortable transit connections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regionalShowcases.map((item) => (
            <Card
              key={item.zone}
              variant="default"
              padding="none"
              className="overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white flex items-baseline justify-between gap-2">
                  <span className="font-display text-xl font-semibold">{item.zone}</span>
                  <span className="font-devanagari text-xs text-heritage-gold">{item.hindiZone}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">{item.keyStates}</p>
                  <h3 className="font-sans text-lg font-semibold text-foreground leading-snug">
                    {item.headline}
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="text-xs text-muted-foreground">
                    Best: {item.bestWindow}
                  </span>
                  <button
                    type="button"
                    onClick={() => onPlanTrip(item.signatureTourTitle, item.region)}
                    className={cn(
                      'inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0'
                    )}
                  >
                    <span>Plan {item.zone}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

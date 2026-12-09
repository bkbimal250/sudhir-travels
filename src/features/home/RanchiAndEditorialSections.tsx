'use client';

import * as React from 'react';
import Link from 'next/link';
import { Calendar, Compass, MapPin } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { ENQUIRY_STEPS, WHY_CHOOSE_PILLARS } from '@/data/homepage';
import { getRanchiDepartures, getTourBySlug } from '@/services/tour-service';
import type { IndiaRegion } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { SafeImage } from '@/components/shared/SafeImage';

interface RanchiEditorialProps {
  onPlanTrip: (circuitTitle?: string, region?: IndiaRegion) => void;
}

export function RanchiDeparturesSection({ onPlanTrip }: RanchiEditorialProps) {
  const ranchiDepartures = React.useMemo(() => getRanchiDepartures(), []);

  return (
    <Section id="upcoming" spacing="default" surface="canvas">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2">
            <Heading variant="eyebrow" as="p">
              Departing from {BRAND.headquarters.fullLocation}
            </Heading>
            <Heading variant="h2" as="h2">
              Upcoming journeys from Ranchi — dates on request
            </Heading>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              We operate private and small-family departures tailored to your preferred
              calendar dates rather than forcing rigid fixed-group schedules. Availability is
              always confirmed on written confirmation.
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() =>
              onPlanTrip('Jharkhand Nature & Waterfalls', 'Jharkhand & East')
            }
          >
            Request Custom Ranchi Dates
          </Button>
        </div>

        <div className="divide-y divide-border rounded-lg border border-border bg-card shadow-xs">
          {ranchiDepartures.map((dep) => (
            <div
              key={dep.id}
              className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 sm:p-6"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-semibold text-heritage-terracotta">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Ranchi Departure
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{dep.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {dep.departureSchedule}
                  </span>
                </div>
                <h3 className="font-sans text-lg sm:text-xl font-semibold text-foreground">
                  <Link
                    href={`/tours/${dep.tourSlug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {dep.title}
                  </Link>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">{dep.routeLine}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/tours/${dep.tourSlug}`}>View Plan</Link>
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => onPlanTrip(dep.title, dep.region)}
                >
                  Request Dates
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function FeaturedEditorialSection({ onPlanTrip }: RanchiEditorialProps) {
  const jharkhandTour = getTourBySlug('jharkhand-nature-waterfalls');
  const northeastTour = getTourBySlug('assam-meghalaya-discovery');

  return (
    <Section id="featured" spacing="default" surface="heritage">
      <Container className="space-y-16">
        {/* Editorial Feature 1: Jharkhand Home Plateau */}
        {jharkhandTour && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-heritage-gold/45 bg-muted shadow-sm">
                <SafeImage
                  src={jharkhandTour.featuredImage.image}
                  alt={jharkhandTour.featuredImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <Heading variant="eyebrow" tone="heritage" as="p">
                Featured Destination Editorial · Home State
              </Heading>
              <Heading variant="h2" tone="heritage" as="h2">
                {jharkhandTour.title}: Our Ranchi Backyard
              </Heading>
              <p className="font-devanagari text-sm sm:text-base font-medium text-heritage-terracotta">
                {jharkhandTour.hindiTitle}
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {jharkhandTour.detailedOverview}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => onPlanTrip(jharkhandTour.title, jharkhandTour.region)}
                >
                  Enquire Jharkhand Circuit
                </Button>
                <Button asChild variant="outline" size="md">
                  <Link href={`/tours/${jharkhandTour.slug}`}>Full Itinerary</Link>
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Editorial Feature 2: Northeast Rivers */}
        {northeastTour && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-8 border-t border-heritage-gold/40">
            <div className="lg:col-span-6 lg:order-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-heritage-gold/45 bg-muted shadow-sm">
                <SafeImage
                  src={northeastTour.featuredImage.image}
                  alt={northeastTour.featuredImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1 space-y-4">
              <Heading variant="eyebrow" tone="heritage" as="p">
                Featured Destination Editorial · Northeast India
              </Heading>
              <Heading variant="h2" tone="heritage" as="h2">
                {northeastTour.title}
              </Heading>
              <p className="font-devanagari text-sm sm:text-base font-medium text-heritage-terracotta">
                {northeastTour.hindiTitle}
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {northeastTour.detailedOverview}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => onPlanTrip(northeastTour.title, northeastTour.region)}
                >
                  Plan Northeast Journey
                </Button>
                <Button asChild variant="outline" size="md">
                  <Link href={`/tours/${northeastTour.slug}`}>Full Itinerary</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}

export function WhyChooseSection() {
  return (
    <Section id="why-us" spacing="default" surface="canvas">
      <Container>
        <div className="max-w-2xl space-y-2 mb-10">
          <Heading variant="eyebrow" as="p">
            About &amp; Commitments
          </Heading>
          <Heading variant="h2" as="h2">
            Why families travel with {BRAND.name}
          </Heading>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Built around direct accountability from {BRAND.headquarters.fullLocation} under{' '}
            {BRAND.management} management — no exaggerated claims, only dependable domestic care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <Card key={pillar.index} variant="elevated" padding="md" className="space-y-3">
              <span className="font-display text-2xl font-bold text-heritage-terracotta tabular-nums block">
                {pillar.index}.
              </span>
              <h3 className="font-sans text-lg font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function EnquiryProcessSection({ onPlanTrip }: RanchiEditorialProps) {
  return (
    <Section id="process" spacing="default" surface="subtle">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2">
            <Heading variant="eyebrow" as="p">
              How It Works
            </Heading>
            <Heading variant="h2" as="h2">
              Step-by-step travel enquiry process
            </Heading>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Clear human coordination from initial request to your safe return home.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onPlanTrip()}
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Start Step 01
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENQUIRY_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-lg border border-border bg-card p-6 shadow-xs space-y-2.5"
            >
              <p className="text-xs font-semibold tracking-wider text-primary tabular-nums">
                Step {item.step}
              </p>
              <h3 className="font-sans text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

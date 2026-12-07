'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calendar,
  ChevronRight,
  Compass,
  Hotel,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { getDestinationGuideWhatsAppUrl } from '@/services/destination-service';
import { getCustomTour, getTourBySlug } from '@/services/tour-service';
import type { DestinationGuide, TourPackage } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { SafeImage } from '@/components/shared/SafeImage';
import { EnquiryDrawer } from '@/features/enquiry/EnquiryDrawer';
import { TourCard } from '@/features/tours/TourCard';

interface DestinationDetailsViewProps {
  destination: DestinationGuide;
  relatedDestinations: DestinationGuide[];
}

export function DestinationDetailsView({
  destination,
  relatedDestinations,
}: DestinationDetailsViewProps) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const relatedTours = React.useMemo(
    () =>
      destination.linkedTourSlugs
        .map((slug) => getTourBySlug(slug))
        .filter((tour): tour is TourPackage => Boolean(tour)),
    [destination.linkedTourSlugs]
  );

  const customTour = React.useMemo(() => getCustomTour(), []);
  const whatsappUrl = React.useMemo(
    () => getDestinationGuideWhatsAppUrl(destination),
    [destination]
  );

  return (
    <>
      <Section spacing="compact" surface="canvas" className="pt-6 sm:pt-8 pb-10">
        <Container className="space-y-8">
          {/* Breadcrumb */}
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
              <li>
                <Link href="/destinations" className="hover:text-foreground hover:underline">
                  Destinations Atlas
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link
                  href={`/destinations?zone=${encodeURIComponent(destination.macroZone)}`}
                  className="hover:text-foreground hover:underline"
                >
                  {destination.macroZone}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="font-medium text-foreground">{destination.name}</li>
            </ol>
          </nav>

          {/* Editorial Hero Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground">
                <span className="font-semibold text-secondary-accent dark:text-accent">
                  {destination.macroZone}
                </span>
                <span aria-hidden="true">·</span>
                <span>Indian {destination.entityType}</span>
                <span aria-hidden="true">·</span>
                <span>Capital: {destination.capitalCity}</span>
              </div>

              <div className="space-y-2">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em] text-foreground">
                  {destination.name} Travel Guide
                </h1>
                <p className="font-devanagari text-base sm:text-lg text-secondary-accent dark:text-accent">
                  {destination.hindiName}
                </p>
              </div>

              <p className="font-display text-lg sm:text-xl text-foreground/90 leading-snug">
                {destination.headline}
              </p>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {destination.introduction}
              </p>

              <p className="font-devanagari text-xs sm:text-sm text-muted-foreground border-l-2 border-accent pl-3 py-0.5">
                {destination.hindiOverview}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  className="max-w-full whitespace-normal text-center h-auto min-h-10 py-2"
                  onClick={() => setDrawerOpen(true)}
                >
                  <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Plan Custom {destination.name} Tour
                </Button>
                <Button asChild variant="accent" size="md">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                </Button>
                <Button asChild variant="outline" size="md">
                  <a href={`tel:${BRAND.contact.phoneRaw}`} className="tabular-nums">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {BRAND.contact.phoneDisplay}
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-muted">
                <SafeImage
                  src={destination.heroImage}
                  alt={destination.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[11px] text-amber-200">{destination.macroZone}</p>
                  <p className="font-display text-base font-semibold">
                    {destination.name} · {destination.capitalCity}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Main Guide Content + Seasonal & Accommodation Sidebar */}
      <Section spacing="default" surface="subtle">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Columns: Structured Destination Essay & Tables */}
            <div className="lg:col-span-8 space-y-10">
              {/* Major Tourist Attractions */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Heading variant="eyebrow" as="p">
                    Sightseeing &amp; Natural Landmarks
                  </Heading>
                  <Heading variant="h2" as="h2">
                    Major Tourist Attractions in {destination.name}
                  </Heading>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {destination.majorAttractions.map((item) => (
                    <Card key={item.name} variant="elevated" padding="md" className="space-y-2">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.location}</span>
                      </p>
                      <h3 className="font-display text-base font-semibold text-foreground leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {item.summary}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Historical Significance & Famous Temples */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border pt-8">
                <Card variant="elevated" padding="md" className="space-y-3">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                    <Landmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Historical Significance
                  </p>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Heritage &amp; Past Epochs
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {destination.historicalSignificance}
                  </p>
                </Card>

                <Card variant="elevated" padding="md" className="space-y-3">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                    <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Sacred Shrines &amp; Heritage Temples
                  </p>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Famous Temples &amp; Sanctuaries
                  </h2>
                  <ul className="space-y-3">
                    {destination.famousTemples.map((temple) => (
                      <li key={temple.name} className="border-t border-border/70 pt-2.5 first:border-t-0 first:pt-0">
                        <p className="text-sm font-semibold text-foreground">
                          {temple.name}{' '}
                          <span className="text-xs font-normal text-muted-foreground">
                            — {temple.city}
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                          {temple.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>

              {/* Local Culture & Popular Foods */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border pt-8">
                <Card variant="elevated" padding="md" className="space-y-3">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    People, Arts &amp; Customs
                  </p>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Local Culture &amp; Hospitality
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {destination.localCulture}
                  </p>
                </Card>

                <Card variant="elevated" padding="md" className="space-y-3">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                    <Utensils className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Regional Cuisine
                  </p>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Popular Local Foods
                  </h2>
                  <ul className="space-y-2.5">
                    {destination.popularFoods.map((food) => (
                      <li key={food.dish} className="border-t border-border/70 pt-2 first:border-t-0 first:pt-0">
                        <p className="text-sm font-semibold text-foreground">{food.dish}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                          {food.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>

              {/* Recommended Experiences */}
              <Card variant="elevated" padding="md" className="space-y-3 border-t border-border">
                <Heading variant="eyebrow" as="p">
                  Curated Moments
                </Heading>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Recommended Experiences in {destination.name}
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  {destination.recommendedExperiences.map((exp) => (
                    <li key={exp} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                      />
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Right 4 Columns: Seasonal Guidance, Accommodation & Custom Tour Action */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <Card variant="elevated" padding="md" className="space-y-3">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                  <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Seasonal Planning
                </p>
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Best Window: {destination.seasonalGuidance.bestMonths}
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {destination.seasonalGuidance.summary}
                </p>
              </Card>

              <Card variant="elevated" padding="md" className="space-y-3">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                  <Hotel className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Illustrative Stays
                </p>
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Accommodation Guidance
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {destination.accommodationInfo}
                </p>
                <p className="text-[11px] text-muted-foreground border-t border-border pt-2.5">
                  All illustrative hotel and transport pairings remain subject to availability and
                  written confirmation by No.1 Tour &amp; Travels (MSR Management).
                </p>
              </Card>

              <Card variant="subtle" padding="md" className="space-y-3">
                <Heading variant="eyebrow" as="p">
                  Tailored Ranchi Departure
                </Heading>
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Enquire About {destination.name}
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Travelling from Ranchi or anywhere in Jharkhand? Customize travel dates, rail/flight
                  connects, family rooms, and vegetarian meals directly with our desk.
                </p>
                <div className="space-y-2 pt-1">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => setDrawerOpen(true)}
                  >
                    Request Custom Itinerary
                  </Button>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href={`/custom-tour?destinations=${encodeURIComponent(destination.name)}`}>
                      Open 4-Step Custom Planner
                    </Link>
                  </Button>
                </div>
              </Card>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Related Available Tour Packages (Strict 20-Record Catalog) */}
      <Section spacing="default" surface="canvas">
        <Container className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-1.5">
              <Heading variant="eyebrow" as="p">
                Domestic Packages Linked to {destination.name}
              </Heading>
              <Heading variant="h2" as="h2">
                {relatedTours.length > 0
                  ? `Related Tour Packages Covering ${destination.name}`
                  : `Custom Domestic Tours to ${destination.name}`}
              </Heading>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/tours">
                View All 20 Packages
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          {relatedTours.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} viewMode="grid" headingAs="h3" />
              ))}
              {customTour && !relatedTours.some((t) => t.id === customTour.id) && (
                <TourCard tour={customTour} viewMode="grid" headingAs="h3" />
              )}
            </div>
          ) : (
            <Card variant="elevated" padding="lg" className="space-y-4">
              <div className="space-y-2 max-w-2xl">
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Arranged via Apni Pasand Ka India Tour (Custom Domestic Circuit)
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {destination.name} is not bundled into a fixed preset circuit among our 20
                  packages—instead, our Ranchi MSR desk arranges it flexibly around your family
                  dates, train or flight schedule, and room preference under{' '}
                  <strong>{customTour?.title ?? 'Apni Pasand Ka India Tour'}</strong>.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  variant="primary"
                  size="md"
                  className="max-w-full whitespace-normal text-center h-auto min-h-10 py-2"
                >
                  <Link href={`/custom-tour?destinations=${encodeURIComponent(destination.name)}`}>
                    Build Custom {destination.name} Plan
                  </Link>
                </Button>
                {customTour && (
                  <Button
                    asChild
                    variant="outline"
                    size="md"
                    className="max-w-full whitespace-normal text-center h-auto min-h-10 py-2"
                  >
                    <Link href={`/tours/${customTour.slug}`}>
                      Inspect Custom Tour Overview
                    </Link>
                  </Button>
                )}
                <Button
                  asChild
                  variant="accent"
                  size="md"
                  className="max-w-full whitespace-normal text-center h-auto min-h-10 py-2"
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    WhatsApp for {destination.name}
                  </a>
                </Button>
              </div>
            </Card>
          )}
        </Container>
      </Section>

      {/* Explore Nearby States in Zone */}
      {relatedDestinations.length > 0 && (
        <Section spacing="compact" surface="subtle">
          <Container className="space-y-5">
            <div className="flex items-baseline justify-between gap-4">
              <Heading variant="h3" as="h2">
                More Destination Guides in {destination.macroZone} &amp; India
              </Heading>
              <Link
                href="/destinations"
                className="text-xs font-semibold text-primary hover:underline underline-offset-4"
              >
                All 36 States &amp; UTs →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedDestinations.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/destinations/${rel.slug}`}
                  className="rounded-lg border border-border bg-surface-elevated p-4 hover:border-primary/40 transition-colors space-y-1.5"
                >
                  <p className="text-[11px] font-medium text-secondary-accent dark:text-accent">
                    {rel.macroZone} · {rel.entityType}
                  </p>
                  <p className="font-display text-base font-semibold text-foreground">
                    {rel.name}
                  </p>
                  <p className="font-devanagari text-xs text-muted-foreground">
                    {rel.hindiName}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <EnquiryDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        defaultCircuit={`Custom ${destination.name} Tour`}
        defaultRegion={destination.defaultEnquiryRegion}
      />
    </>
  );
}

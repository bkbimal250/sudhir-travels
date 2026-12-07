'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  ChevronRight,
  Compass,
  MapPin,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  getDestinationGuidesByZone,
  getDestinationGuideWhatsAppUrl,
} from '@/services/destination-service';
import {
  getCustomDestinationWhatsAppUrl,
  getLandmarksByFilter,
  getTourBySlug,
} from '@/services/tour-service';
import type {
  IndiaRegion,
  LandmarkCategory,
  MacroIndiaZone,
} from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { EnquiryDrawer } from '@/features/enquiry/EnquiryDrawer';

type ZoneFilter = 'All' | Exclude<MacroIndiaZone, 'All India'>;

const ZONES: ZoneFilter[] = [
  'All',
  'North India',
  'South India',
  'East India',
  'West India',
  'Central India',
  'Northeast India',
];

const LANDMARK_CATEGORIES: Array<'All' | LandmarkCategory> = [
  'All',
  'Beaches',
  'Temples',
  'Forts',
  'Monuments',
  'Hill Stations',
  'Forests',
  'Wildlife Parks',
  'Historical Landmarks',
];

function mapZoneToDefaultRegion(zone: Exclude<MacroIndiaZone, 'All India'>): IndiaRegion {
  switch (zone) {
    case 'East India':
    case 'Northeast India':
      return 'Jharkhand & East';
    case 'North India':
      return 'North & Himalayas';
    case 'West India':
      return 'Rajasthan & Heritage';
    case 'Central India':
      return 'Spiritual Heartland';
    case 'South India':
      return 'South & Backwaters';
  }
}

export function DestinationsDirectory() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialZone = searchParams.get('zone');
  const initialLandmark = searchParams.get('landmark');

  const [activeZone, setActiveZone] = React.useState<ZoneFilter>(
    ZONES.includes(initialZone as ZoneFilter) ? (initialZone as ZoneFilter) : 'All'
  );
  const [activeLandmark, setActiveLandmark] = React.useState<'All' | LandmarkCategory>(
    LANDMARK_CATEGORIES.includes(initialLandmark as LandmarkCategory)
      ? (initialLandmark as LandmarkCategory)
      : 'All'
  );

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [drawerCircuit, setDrawerCircuit] = React.useState<string>('Apni Pasand Ka India Tour');
  const [drawerRegion, setDrawerRegion] = React.useState<IndiaRegion>('Jharkhand & East');

  React.useEffect(() => {
    const z = searchParams.get('zone');
    const lm = searchParams.get('landmark');
    setActiveZone(ZONES.includes(z as ZoneFilter) ? (z as ZoneFilter) : 'All');
    setActiveLandmark(
      LANDMARK_CATEGORIES.includes(lm as LandmarkCategory)
        ? (lm as LandmarkCategory)
        : 'All'
    );
  }, [searchParams]);

  const updateParams = React.useCallback(
    (nextZone: ZoneFilter, nextLandmark: 'All' | LandmarkCategory) => {
      const params = new URLSearchParams();
      if (nextZone !== 'All') params.set('zone', nextZone);
      if (nextLandmark !== 'All') params.set('landmark', nextLandmark);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  const destinationGuides = React.useMemo(
    () => getDestinationGuidesByZone(activeZone),
    [activeZone]
  );

  // Group all 36 States & Union Territories cleanly by MacroIndiaZone
  const groupedStates = React.useMemo(() => {
    const zoneOrder: Array<Exclude<MacroIndiaZone, 'All India'>> = [
      'East India',
      'North India',
      'West India',
      'South India',
      'Central India',
      'Northeast India',
    ];
    return zoneOrder
      .map((zone) => ({
        zone,
        states: destinationGuides.filter((dest) => dest.macroZone === zone),
      }))
      .filter((group) => group.states.length > 0);
  }, [destinationGuides]);

  const landmarks = React.useMemo(
    () => getLandmarksByFilter(activeLandmark, activeZone),
    [activeLandmark, activeZone]
  );

  const openCustomEnquiry = (zone: Exclude<MacroIndiaZone, 'All India'>) => {
    setDrawerCircuit('Apni Pasand Ka India Tour');
    setDrawerRegion(mapZoneToDefaultRegion(zone));
    setDrawerOpen(true);
  };

  return (
    <>
      {/* 1. Header & Region Selector */}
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
              <li className="font-medium text-foreground">Destinations Atlas</li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border pb-8">
            <div className="max-w-3xl space-y-2.5">
              <Heading variant="eyebrow" as="p">
                All-India Domestic Destinations Atlas
              </Heading>
              <Heading variant="h1" as="h1">
                Explore India by Region, State &amp; Landmark
              </Heading>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Browse destinations grouped across North, South, East, West, Central, and
                Northeast India. States covered in our 20 curated tour packages link directly
                to full itineraries; additional Indian states and landmarks are transparently
                marked as custom-tour enquiry opportunities via{' '}
                <strong>Apni Pasand Ka India Tour</strong>.
              </p>
            </div>
            <Button asChild variant="primary" size="md" className="w-fit shrink-0">
              <Link href="/tours">
                Filter All 20 Tours
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          {/* Interactive Region Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter destinations by Indian region"
              className="flex flex-wrap items-center gap-1.5 rounded-md border border-border bg-surface p-1.5"
            >
              {ZONES.map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => {
                    setActiveZone(zone);
                    updateParams(zone, activeLandmark);
                  }}
                  className={cn(
                    'whitespace-nowrap shrink-0 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    activeZone === zone
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {zone === 'All' ? 'All India Regions' : zone}
                </button>
              ))}
            </div>

            {(activeZone !== 'All' || activeLandmark !== 'All') && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setActiveZone('All');
                  setActiveLandmark('All');
                  updateParams('All', 'All');
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Region &amp; Landmark
              </Button>
            )}
          </div>

          {/* 2. Landmarks & Landscapes Discovery Section */}
          <div className="space-y-5">
            <div className="space-y-1.5">
              <Heading variant="eyebrow" as="p">
                Discovery by Travel Theme
              </Heading>
              <Heading variant="h2" as="h2">
                Beaches, Temples, Forts, Monuments, Hills &amp; Wildlife
              </Heading>
            </div>

            <div
              role="group"
              aria-label="Filter landmarks by category"
              className="flex flex-wrap items-center gap-1.5 rounded-md border border-border bg-surface p-1.5 w-fit max-w-full"
            >
              {LANDMARK_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveLandmark(category);
                    updateParams(activeZone, category);
                  }}
                  className={cn(
                    'whitespace-nowrap shrink-0 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    activeLandmark === category
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {category === 'All' ? 'All Landmarks' : category}
                </button>
              ))}
            </div>

            {landmarks.length === 0 ? (
              <Card variant="subtle" padding="md" className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  No preset landmark entry matched {activeLandmark} in {activeZone}. You can
                  still plan this combination under our flexible Apni Pasand Ka India Tour.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setActiveLandmark('All');
                      updateParams(activeZone, 'All');
                    }}
                  >
                    Show All Landmarks
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      openCustomEnquiry(activeZone === 'All' ? 'East India' : activeZone)
                    }
                  >
                    Request Custom Tour
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {landmarks.map((item) => {
                  const primarySlug = item.linkedTourSlugs[0];
                  const linkedTour = primarySlug ? getTourBySlug(primarySlug) : undefined;
                  const isCustomOnly = item.coverageType === 'custom-only';

                  return (
                    <Card
                      key={item.id}
                      variant="elevated"
                      padding="md"
                      className="flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                          <span>{item.landmarkCategories.join(' / ')}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.macroZone}</span>
                        </div>
                        <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-xs font-medium text-secondary-accent dark:text-accent">
                          {item.state} ·{' '}
                          {isCustomOnly
                            ? 'Custom Tour Enquiry Opportunity'
                            : 'Covered in Preset Package'}
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                        {isCustomOnly ? (
                          <>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => openCustomEnquiry(item.macroZone)}
                            >
                              Enquire Custom Visit
                            </Button>
                            <Button asChild variant="accent" size="sm">
                              <a
                                href={getCustomDestinationWhatsAppUrl(item.name, item.state)}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                WhatsApp
                              </a>
                            </Button>
                          </>
                        ) : (
                          <>
                            {linkedTour && (
                              <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="max-w-full whitespace-normal text-left h-auto min-h-8 py-1.5"
                              >
                                <Link href={`/tours/${linkedTour.slug}`}>
                                  View {linkedTour.title}
                                </Link>
                              </Button>
                            )}
                            <Button asChild variant="accent" size="sm">
                              <a
                                href={getCustomDestinationWhatsAppUrl(item.name, item.state)}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                WhatsApp
                              </a>
                            </Button>
                          </>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </Container>
      </Section>

      {/* 3. All 28 States & 8 Union Territories Directory */}
      <Section spacing="default" surface="subtle">
        <Container className="space-y-12">
          <div className="max-w-3xl space-y-2">
            <Heading variant="eyebrow" as="p">
              All 28 States &amp; 8 Union Territories (36 Guides)
            </Heading>
            <Heading variant="h2" as="h2">
              India destinations grouped by region, state &amp; union territory
            </Heading>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Open any Indian state or union territory below to read its dedicated destination
              guide (temples, history, local culture, popular dishes, and seasonal timing), or inspect
              linked packages from our 20-tour catalog.
            </p>
          </div>

          <div className="space-y-10">
            {groupedStates.map((group) => (
              <div key={group.zone} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2.5">
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {group.zone}
                  </h3>
                  <Link
                    href={`/tours?zone=${encodeURIComponent(group.zone)}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4"
                  >
                    <span>Explore {group.zone} Tours</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.states.map((dest) => {
                    const tours = dest.linkedTourSlugs
                      .map((slug) => getTourBySlug(slug))
                      .filter((t) => Boolean(t));
                    const isCustomOnly = tours.length === 0;

                    return (
                      <Card
                        key={dest.id}
                        variant="elevated"
                        padding="md"
                        className="flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-0.5 min-w-0">
                              <h4 className="font-display text-lg font-semibold text-foreground flex items-center gap-1.5">
                                <MapPin
                                  className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0"
                                  aria-hidden="true"
                                />
                                <Link
                                  href={`/destinations/${dest.slug}`}
                                  className="hover:text-primary hover:underline underline-offset-4"
                                >
                                  {dest.name}
                                </Link>
                              </h4>
                              <p className="font-devanagari text-xs text-secondary-accent dark:text-accent">
                                {dest.hindiName}
                              </p>
                            </div>
                            <span className="text-[11px] font-medium text-muted-foreground whitespace-nowrap shrink-0">
                              {isCustomOnly
                                ? 'Custom Tour Only'
                                : `${tours.length} Preset Tour${tours.length === 1 ? '' : 's'}`}
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                            {dest.introduction}
                          </p>

                          <p className="text-xs text-muted-foreground border-t border-border pt-2.5">
                            <strong className="text-foreground">Attractions:</strong>{' '}
                            {dest.majorAttractions.map((a) => a.name).join(' · ')}
                          </p>
                        </div>

                        <div className="space-y-2 border-t border-border pt-3">
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="w-full justify-between whitespace-normal text-left h-auto min-h-8 py-1.5"
                          >
                            <Link href={`/destinations/${dest.slug}`}>
                              <span>Read {dest.name} Travel Guide</span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                          </Button>

                          {isCustomOnly ? (
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                              <Button
                                type="button"
                                variant="subtle"
                                size="sm"
                                onClick={() => openCustomEnquiry(dest.macroZone)}
                              >
                                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                                Plan Custom
                              </Button>
                              <Button asChild variant="accent" size="sm">
                                <a
                                  href={getDestinationGuideWhatsAppUrl(dest)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  WhatsApp
                                </a>
                              </Button>
                            </div>
                          ) : (
                            <div className="flex flex-col gap-1.5">
                              {tours.map((t) => {
                                if (!t) return null;
                                return (
                                  <Link
                                    key={t.id}
                                    href={`/tours/${t.slug}`}
                                    className="inline-flex items-center justify-between gap-2 rounded-sm border border-border bg-surface/70 px-3 py-2 text-xs font-medium text-foreground hover:bg-surface transition-colors"
                                  >
                                    <span className="truncate">{t.title}</span>
                                    <ArrowRight className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <EnquiryDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        defaultCircuit={drawerCircuit}
        defaultRegion={drawerRegion}
      />
    </>
  );
}

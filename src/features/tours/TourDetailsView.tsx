'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Bus,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Hotel,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Ticket,
  UserCheck,
  Utensils,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { cn } from '@/lib/cn';
import { formatDuration } from '@/lib/format';
import { getRelatedTours, getTourWhatsAppUrl } from '@/services/tour-service';
import type { TourPackage } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { TourEnquiryModal } from '@/features/enquiry/TourEnquiryModal';
import { TourAccommodationSection } from '@/features/tours/TourAccommodationSection';
import { TourCallbackSidebar } from '@/features/tours/TourCallbackSidebar';
import { TourCard } from '@/features/tours/TourCard';
import { TourFacilitiesSection } from '@/features/tours/TourFacilitiesSection';
import { TourGalleryHeader } from '@/features/tours/TourGalleryHeader';
import { TourGallerySection } from '@/features/tours/TourGallerySection';
import { TourItinerarySection } from '@/features/tours/TourItinerarySection';
import { TourMealsSection } from '@/features/tours/TourMealsSection';
import { TourRouteMapSection } from '@/features/tours/TourRouteMapSection';

const SECTION_NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'itinerary', label: 'Itinerary' },
  { id: 'hotels', label: 'Hotels' },
  { id: 'meals', label: 'Meals' },
  { id: 'inclusions', label: 'Inclusions' },
  { id: 'exclusions', label: 'Exclusions' },
  { id: 'route-map', label: 'Route Map' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'faqs', label: 'FAQs' },
] as const;

interface TourDetailsViewProps {
  tour: TourPackage;
}

export function TourDetailsView({ tour }: TourDetailsViewProps) {
  const [activeSection, setActiveSection] = React.useState<string>('overview');
  const [openFaqId, setOpenFaqId] = React.useState<string>(tour.faqs[0]?.id ?? '');
  const [mobileEnquiryOpen, setMobileEnquiryOpen] = React.useState(false);

  const relatedTours = React.useMemo(
    () => getRelatedTours(tour.slug, 3),
    [tour.slug]
  );

  const whatsappUrl = React.useMemo(() => getTourWhatsAppUrl(tour), [tour]);

  const culturalAttractions = React.useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const day of tour.itinerary) {
      for (const spot of day.sightseeingAttractions) {
        if (!seen.has(spot)) {
          seen.add(spot);
          list.push(spot);
        }
      }
    }
    return list;
  }, [tour.itinerary]);

  // Track active sticky navigation link via IntersectionObserver
  React.useEffect(() => {
    const sectionIds = SECTION_NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-120px 0px -60% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const durationLabel = formatDuration(
    tour.duration.days,
    tour.duration.nights,
    tour.duration.isFlexible
  );

  const travelTypeLabel =
    tour.packageType === 'custom'
      ? '100% Custom Domestic India Itinerary'
      : 'Private & Small-Family Domestic Tour';

  return (
    <div className="pb-20 lg:pb-0">
      {/* 1. Breadcrumb Navigation + 2. Gallery Header + 3. Tour Identity + 4. Quick Facility Overview */}
      <Section spacing="compact" surface="canvas" className="pt-6 sm:pt-8 pb-8">
        <Container className="space-y-6">
          {/* 1. Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-foreground hover:underline underline-offset-4">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link
                  href="/tours"
                  className="hover:text-foreground hover:underline underline-offset-4"
                >
                  Explore Tours
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link
                  href={`/tours?zone=${encodeURIComponent(tour.macroZone)}`}
                  className="hover:text-foreground hover:underline underline-offset-4"
                >
                  {tour.macroZone}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="font-medium text-foreground truncate max-w-[220px] sm:max-w-none">
                {tour.title}
              </li>
            </ol>
          </nav>

          {/* 3. Tour Identity Header */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
              <span className="font-semibold text-secondary-accent dark:text-accent">
                {tour.categories.join(' · ')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{tour.macroZone}</span>
              <span aria-hidden="true">·</span>
              <span>{tour.state}</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em] text-foreground">
                  {tour.title}
                </h1>
                <p className="font-devanagari text-sm sm:text-base text-secondary-accent dark:text-accent">
                  {tour.hindiTitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-muted-foreground border-t lg:border-t-0 border-border pt-3 lg:pt-0">
                <span className="font-semibold text-foreground tabular-nums">
                  {durationLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{travelTypeLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-foreground">
                  Availability: {tour.availabilityStatus}
                </span>
              </div>
            </div>

            {/* Key Identity Metadata Line */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-lg border border-border bg-surface p-4 text-xs">
              <div className="min-w-0">
                <p className="text-muted-foreground">Destination Coverage</p>
                <p className="font-medium text-foreground mt-0.5 break-words">
                  {tour.destinations.join(', ')}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground">Proposed Departure City</p>
                <p className="font-medium text-foreground mt-0.5 break-words">
                  {tour.primaryDepartureCity}, Jharkhand (All-India Connect)
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground">Proposed Joining Location</p>
                <p className="font-medium text-foreground mt-0.5 break-words">
                  {tour.proposedJoiningPoint}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground">Best Season &amp; Pace</p>
                <p className="font-medium text-foreground mt-0.5 break-words">
                  {tour.bestTravelSeason} · {tour.physicalDifficulty}
                </p>
              </div>
            </div>
          </div>

          {/* 2. Premium Image Gallery Header */}
          <TourGalleryHeader
            primaryImage={tour.featuredImage}
            gallery={tour.gallery}
            tourTitle={tour.title}
          />

          {/* 4. Quick Facility Overview */}
          <div
            aria-label="Quick facility overview"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 rounded-lg border border-border bg-surface-elevated p-4"
          >
            <div className="space-y-1 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Hotel className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                Hotels
              </p>
              <p className="text-xs font-medium text-foreground leading-snug break-words">
                {tour.hotelCategory}
              </p>
            </div>

            <div className="space-y-1 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Bus className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                Transport
              </p>
              <p className="text-xs font-medium text-foreground leading-snug break-words">
                {tour.proposedTransportModes[0] ?? 'Private AC Vehicle (Proposed)'}
              </p>
            </div>

            <div className="space-y-1 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Utensils className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                Meals
              </p>
              <p className="text-xs font-medium text-foreground leading-snug break-words">
                Breakfast: {tour.mealsSummary.breakfast} · Dinner: {tour.mealsSummary.dinner}
              </p>
            </div>

            <div className="space-y-1 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Compass className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                Sightseeing
              </p>
              <p className="text-xs font-medium text-foreground leading-snug break-words">
                {tour.packageType === 'custom'
                  ? 'Custom Daily Plan'
                  : `${tour.itinerary.length}-Day Guided Sightseeing`}
              </p>
            </div>

            <div className="space-y-1 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <UserCheck className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                Tour Guide
              </p>
              <p className="text-xs font-medium text-foreground leading-snug break-words">
                {tour.travelGuideStatus}
              </p>
            </div>

            <div className="space-y-1 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                Pickup / Drop
              </p>
              <p className="text-xs font-medium text-foreground leading-snug break-words">
                {tour.returnDropOffPoint}
              </p>
            </div>

            <div className="space-y-1 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Ticket className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                Entry Tickets
              </p>
              <p className="text-xs font-medium text-foreground leading-snug break-words">
                {tour.entryTicketStatus}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. Sticky Section Navigation */}
      <nav
        aria-label="Tour package sections"
        className="sticky top-16 z-30 border-y border-border bg-background/95 backdrop-blur-md"
      >
        <Container>
          <div className="flex items-center gap-1 overflow-x-auto py-2.5 no-scrollbar">
            {SECTION_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    'whitespace-nowrap shrink-0 rounded-sm px-3 py-1.5 text-xs sm:text-[13px] font-medium transition-colors cursor-pointer',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-surface'
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Container>
      </nav>

      {/* 6. Main Content Area + 7. Desktop Sticky Enquiry Sidebar */}
      <Section spacing="default" surface="canvas" className="pt-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT COLUMN: Rich Information Sections (8 cols) */}
            <div className="lg:col-span-8 space-y-14 min-w-0">
              {/* SECTION: OVERVIEW */}
              <section id="overview" className="scroll-mt-32 space-y-5">
                <div className="space-y-2">
                  <Heading variant="eyebrow" as="p">
                    Overview &amp; Suitability
                  </Heading>
                  <Heading variant="h2" as="h2">
                    Journey Overview
                  </Heading>
                </div>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {tour.detailedOverview}
                </p>

                <div className="flex items-start gap-2.5 rounded-md border border-border bg-surface p-4 text-xs sm:text-sm text-muted-foreground">
                  <Info className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{tour.illustrativeDisclaimer}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  <Card variant="subtle" padding="sm" className="space-y-1">
                    <p className="text-xs font-semibold text-foreground">Suitable Age Groups</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {tour.suitableAgeGroups.join(', ')}
                    </p>
                  </Card>
                  <Card variant="subtle" padding="sm" className="space-y-1">
                    <p className="text-xs font-semibold text-foreground">Family Comfort</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {tour.familySuitability}
                    </p>
                  </Card>
                  <Card variant="subtle" padding="sm" className="space-y-1">
                    <p className="text-xs font-semibold text-foreground">Senior Citizen Care</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {tour.seniorCitizenSuitability}
                    </p>
                  </Card>
                </div>

                {tour.customizableOptions && (
                  <Card variant="elevated" padding="md" className="space-y-4">
                    <Heading variant="h3" as="h3">
                      Flexible Custom Tour Options (Apni Pasand)
                    </Heading>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <p className="font-semibold text-foreground mb-1.5">
                          Selectable Indian Regions
                        </p>
                        <ul className="space-y-1 text-muted-foreground">
                          {tour.customizableOptions.selectableMacroZones.map((zone) => (
                            <li key={zone}>• {zone}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground mb-1.5">
                          Stay Tiers (Illustrative)
                        </p>
                        <ul className="space-y-1 text-muted-foreground">
                          {tour.customizableOptions.selectableStayCategories.map((stay) => (
                            <li key={stay}>• {stay}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground mb-1.5">
                          Vehicle &amp; Transit Options
                        </p>
                        <ul className="space-y-1 text-muted-foreground">
                          {tour.customizableOptions.selectableTransportOptions.map((opt) => (
                            <li key={opt}>• {opt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="border-t border-border pt-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-muted-foreground">
                        Ready to build this trip across 4 simple steps?
                      </p>
                      <Button asChild variant="primary" size="sm">
                        <Link href="/custom-tour">Open 4-Step Custom Tour Planner</Link>
                      </Button>
                    </div>
                  </Card>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setMobileEnquiryOpen(true)}
                  >
                    Open Tour Enquiry Modal
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <Link href="/custom-tour">Customize This Route →</Link>
                  </Button>
                </div>
              </section>

              {/* SECTION: HIGHLIGHTS */}
              <section id="highlights" className="scroll-mt-32 space-y-6 border-t border-border pt-10">
                <div className="space-y-2">
                  <Heading variant="eyebrow" as="p">
                    Experiences &amp; Landmarks
                  </Heading>
                  <Heading variant="h2" as="h2">
                    Top Experiences, Destinations &amp; Attractions
                  </Heading>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Top Experiences
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-muted-foreground">
                    {tour.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-md border border-border bg-surface/60 p-3.5"
                      >
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Major Destinations Covered
                    </h3>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {tour.destinations.map((dest) => (
                        <li key={dest} className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-secondary-accent dark:text-accent shrink-0" aria-hidden="true" />
                          <span>{dest}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Historical, Cultural &amp; Scenic Attractions
                    </h3>
                    <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                      {culturalAttractions.slice(0, 8).map((spot) => (
                        <li key={spot}>• {spot}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* SECTION: VERTICAL TIMELINE DAY-WISE ITINERARY */}
              <TourItinerarySection tour={tour} />

              {/* SECTION: ACCOMMODATION & TRANSPORT */}
              <TourAccommodationSection tour={tour} />

              {/* SECTION: DAY-WISE MEAL MATRIX */}
              <TourMealsSection tour={tour} />

              {/* SECTION: INCLUSIONS, COMPLIMENTARY, EXCLUSIONS & PAID EXTRAS */}
              <TourFacilitiesSection tour={tour} />

              {/* SECTION: SCHEMATIC ROUTE MAP (OPENSTREETMAP) */}
              <TourRouteMapSection tour={tour} />

              {/* SECTION: FILTERABLE PHOTO GALLERY */}
              <TourGallerySection tour={tour} />

              {/* INSTRUCTIONS, PACKING & CANCELLATION / CONFIRMATION POLICY */}
              <section className="space-y-5 border-t border-border pt-10">
                <div className="space-y-2">
                  <Heading variant="eyebrow" as="p">
                    Travel Preparation &amp; Terms
                  </Heading>
                  <Heading variant="h2" as="h2">
                    Instructions, Packing &amp; Confirmation Policy
                  </Heading>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Card variant="subtle" padding="md" className="space-y-3">
                    <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                      Important Travel Instructions
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                      {tour.importantInstructions.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </Card>

                  <Card variant="subtle" padding="md" className="space-y-3">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Packing Recommendations
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                      {tour.packingRecommendations.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </Card>
                </div>

                <Card variant="elevated" padding="md" className="space-y-2.5">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Confirmation &amp; Cancellation Policy (Domestic Tours)
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    All itineraries, proposed hotels, room categories, and transport plans on this
                    page are illustrative planning references. No online payment or instant
                    booking occurs on this website. Final package tariff, hotel vouchers,
                    advance deposit milestones, and exact railway/airline/hotel cancellation rules
                    are shared in writing by {BRAND.name} ({BRAND.management} Management, Ranchi)
                    before you confirm your trip.
                  </p>
                </Card>
              </section>

              {/* SECTION: FAQS */}
              <section id="faqs" className="scroll-mt-32 space-y-5 border-t border-border pt-10">
                <div className="space-y-2">
                  <Heading variant="eyebrow" as="p">
                    Package Clarity
                  </Heading>
                  <Heading variant="h2" as="h2">
                    Frequently Asked Questions
                  </Heading>
                </div>

                <div className="divide-y divide-border rounded-lg border border-border bg-surface-elevated">
                  {tour.faqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div key={faq.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                          className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left hover:bg-surface/60 transition-colors cursor-pointer"
                        >
                          <span className="font-display text-base font-semibold text-foreground">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200',
                              isOpen && 'rotate-180'
                            )}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 sm:px-5 pb-4 text-sm text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN: 7. Desktop Sticky Enquiry Sidebar (4 cols) */}
            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <TourCallbackSidebar tour={tour} />
            </div>
          </div>

          {/* RELATED PACKAGES */}
          <div className="mt-16 border-t border-border pt-12 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <Heading variant="eyebrow" as="p">
                  Continue Exploring India
                </Heading>
                <Heading variant="h2" as="h2">
                  Related Domestic Tour Packages
                </Heading>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/tours">View All 20 Tours</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTours.map((relTour) => (
                <TourCard
                  key={relTour.id}
                  tour={relTour}
                  viewMode="grid"
                  headingAs="h3"
                />
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 8. Mobile Sticky Bottom Action Bar (Call · WhatsApp · Enquire) */}
      <div
        aria-label="Mobile quick actions"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border bg-surface-elevated/95 backdrop-blur-md px-3 py-2 shadow-lg"
      >
        <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
          <Button asChild variant="outline" size="sm" className="h-10 px-2 sm:px-3.5">
            <a href={`tel:${BRAND.contact.phoneRaw}`}>
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Call</span>
            </a>
          </Button>
          <Button asChild variant="accent" size="sm" className="h-10 px-2 sm:px-3.5">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            className="h-10 px-2 sm:px-3.5"
            onClick={() => setMobileEnquiryOpen(true)}
          >
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Enquire</span>
          </Button>
        </div>
      </div>

      <TourEnquiryModal
        tour={tour}
        open={mobileEnquiryOpen}
        onOpenChange={setMobileEnquiryOpen}
      />
    </div>
  );
}

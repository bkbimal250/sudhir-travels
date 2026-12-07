'use client';

import * as React from 'react';
import {
  BedDouble,
  Bus,
  Check,
  ChevronDown,
  Clock,
  Info,
  MapPin,
  Navigation,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Utensils,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { buildEnrichedItinerary, type MatrixMealStatus } from '@/lib/tour-details-adapters';
import type { TourPackage } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { SafeImage } from '@/components/shared/SafeImage';

interface TourItinerarySectionProps {
  tour: TourPackage;
}

function getMealStatusClass(status: MatrixMealStatus): string {
  if (status === 'Included') {
    return 'text-emerald-700 dark:text-emerald-300 border-emerald-600/30 bg-emerald-500/10';
  }
  if (status === 'To Be Confirmed') {
    return 'text-amber-800 dark:text-amber-300 border-amber-500/35 bg-amber-500/10';
  }
  return 'text-muted-foreground border-border bg-surface';
}

export function TourItinerarySection({ tour }: TourItinerarySectionProps) {
  const days = React.useMemo(() => buildEnrichedItinerary(tour), [tour]);
  const [expandedDays, setExpandedDays] = React.useState<number[]>(() =>
    days.slice(0, 2).map((d) => d.dayNumber)
  );

  const allExpanded = days.length > 0 && expandedDays.length === days.length;

  const toggleDay = (dayNumber: number) => {
    setExpandedDays((prev) =>
      prev.includes(dayNumber)
        ? prev.filter((d) => d !== dayNumber)
        : [...prev, dayNumber]
    );
  };

  const expandAll = () => setExpandedDays(days.map((d) => d.dayNumber));
  const collapseAll = () => setExpandedDays([]);

  return (
    <section
      id="itinerary"
      className="scroll-mt-32 space-y-6 border-t border-border pt-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <Heading variant="eyebrow" as="p">
            Day-Wise Illustrative Schedule
          </Heading>
          <Heading variant="h2" as="h2">
            Day-by-Day Travel Itinerary ({days.length}{' '}
            {tour.packageType === 'custom' ? 'Planning Stages' : 'Days'})
          </Heading>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Detailed daily breakdown showing route transfers, sightseeing focus, suggested
            hotel check-in/out cadence, meal status, and optional paid extras.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={expandAll}
            disabled={allExpanded}
          >
            Expand All
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={collapseAll}
            disabled={expandedDays.length === 0}
          >
            Collapse All
          </Button>
        </div>
      </div>

      {/* Vertical Editorial Timeline */}
      <div className="relative space-y-4 pl-5 sm:pl-7">
        {/* Continuous vertical timeline spine */}
        <div
          aria-hidden="true"
          className="absolute left-[11px] sm:left-[15px] top-6 bottom-6 w-px bg-border"
        />

        {days.map((day) => {
          const isOpen = expandedDays.includes(day.dayNumber);
          return (
            <div key={day.dayNumber} className="relative">
              {/* Timeline marker dot */}
              <div
                aria-hidden="true"
                className={cn(
                  'absolute -left-5 sm:-left-7 top-5 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-sm border text-[11px] font-semibold tabular-nums transition-colors',
                  isOpen
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface-elevated text-foreground'
                )}
              >
                {String(day.dayNumber).padStart(2, '0')}
              </div>

              <Card
                variant="elevated"
                padding="none"
                className="overflow-hidden"
              >
                {/* Collapsible Day Header */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleDay(day.dayNumber)}
                  className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left hover:bg-surface/65 transition-colors cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-muted-foreground">
                      <span className="font-semibold text-secondary-accent dark:text-accent">
                        Day {String(day.dayNumber).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{day.departureLocation}</span>
                      <span aria-hidden="true">→</span>
                      <span className="text-foreground font-medium">
                        {day.arrivalLocation}
                      </span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-foreground">
                      {day.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Overnight: {day.overnightCity} · {day.meals.planLabel}
                    </p>
                  </div>

                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {/* Expanded Day Body */}
                {isOpen && (
                  <div className="border-t border-border p-4 sm:p-5 space-y-5 bg-surface/35">
                    {/* Top Row: Photo + Overview & Route Metadata */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                      <div className="md:col-span-5 relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-muted">
                        <SafeImage
                          src={day.photograph.image}
                          alt={day.photograph.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 35vw"
                          className="object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-2.5 text-white">
                          <p className="text-[11px] font-medium truncate">
                            {day.photograph.caption}
                          </p>
                          <p className="text-[10px] text-white/80 truncate">
                            {day.photograph.location}
                          </p>
                        </div>
                      </div>

                      <div className="md:col-span-7 space-y-3 text-xs">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {day.summary}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-md border border-border bg-surface-elevated p-3">
                          <div className="space-y-0.5">
                            <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                              <Navigation className="h-3 w-3 text-primary" aria-hidden="true" />
                              Departure → Arrival
                            </p>
                            <p className="font-medium text-foreground">
                              {day.departureLocation} → {day.arrivalLocation}
                            </p>
                          </div>
                          <div className="space-y-0.5">
                            <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                              <Bus className="h-3 w-3 text-primary" aria-hidden="true" />
                              Proposed Transport
                            </p>
                            <p className="font-medium text-foreground">
                              {day.proposedTransport}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Morning / Afternoon / Evening Periods */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="rounded-md border border-border bg-surface-elevated p-3.5 space-y-1.5">
                        <p className="font-semibold text-foreground inline-flex items-center gap-1.5">
                          <Sunrise className="h-3.5 w-3.5 text-secondary-accent dark:text-accent" aria-hidden="true" />
                          Morning Activities
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          {day.morningActivities}
                        </p>
                      </div>

                      <div className="rounded-md border border-border bg-surface-elevated p-3.5 space-y-1.5">
                        <p className="font-semibold text-foreground inline-flex items-center gap-1.5">
                          <Sun className="h-3.5 w-3.5 text-secondary-accent dark:text-accent" aria-hidden="true" />
                          Afternoon Activities
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          {day.afternoonActivities}
                        </p>
                      </div>

                      <div className="rounded-md border border-border bg-surface-elevated p-3.5 space-y-1.5">
                        <p className="font-semibold text-foreground inline-flex items-center gap-1.5">
                          <Sunset className="h-3.5 w-3.5 text-secondary-accent dark:text-accent" aria-hidden="true" />
                          Evening Activities
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          {day.eveningActivities}
                        </p>
                      </div>
                    </div>

                    {/* Sightseeing + Overnight Stay & Check-in/out + Meals */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="rounded-md border border-border bg-surface-elevated p-3.5 space-y-2.5">
                        <p className="font-semibold text-foreground flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                          Sightseeing Places &amp; Included Activities
                        </p>
                        <ul className="space-y-1.5 text-muted-foreground">
                          {day.includedActivities.map((spot) => (
                            <li key={spot} className="flex items-start gap-1.5">
                              <Check
                                className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{spot}</span>
                            </li>
                          ))}
                        </ul>

                        {day.optionalPaidActivities.length > 0 && (
                          <div className="border-t border-border pt-2.5 space-y-1.5">
                            <p className="font-semibold text-secondary-accent dark:text-accent flex items-center gap-1.5">
                              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                              Optional Paid Activities (Extra Charge)
                            </p>
                            <ul className="space-y-1 text-muted-foreground">
                              {day.optionalPaidActivities.map((paid) => (
                                <li key={paid}>• {paid}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="rounded-md border border-border bg-surface-elevated p-3.5 space-y-3">
                        <div className="space-y-1.5">
                          <p className="font-semibold text-foreground flex items-center gap-1.5">
                            <BedDouble className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            Overnight Stay &amp; Check-In / Out
                          </p>
                          <p className="text-muted-foreground">
                            Overnight City:{' '}
                            <strong className="text-foreground">{day.overnightCity}</strong>
                          </p>
                          <p className="text-muted-foreground">
                            Suggested Category:{' '}
                            <span className="text-foreground">{day.hotelCategory}</span>
                          </p>
                          <p className="text-muted-foreground flex items-start gap-1.5 pt-0.5">
                            <Clock className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{day.checkInOutInfo}</span>
                          </p>
                        </div>

                        <div className="border-t border-border pt-2.5 space-y-1.5">
                          <p className="font-semibold text-foreground flex items-center gap-1.5">
                            <Utensils className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            Day {day.dayNumber} Meal Status
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <div
                              className={cn(
                                'rounded-sm border px-2 py-1.5',
                                getMealStatusClass(day.meals.breakfast.status)
                              )}
                            >
                              <p className="text-[10px] uppercase tracking-wider opacity-80">
                                Breakfast
                              </p>
                              <p className="font-semibold text-[11px] leading-tight">
                                {day.meals.breakfast.status}
                              </p>
                            </div>
                            <div
                              className={cn(
                                'rounded-sm border px-2 py-1.5',
                                getMealStatusClass(day.meals.lunch.status)
                              )}
                            >
                              <p className="text-[10px] uppercase tracking-wider opacity-80">
                                Lunch
                              </p>
                              <p className="font-semibold text-[11px] leading-tight">
                                {day.meals.lunch.status}
                              </p>
                            </div>
                            <div
                              className={cn(
                                'rounded-sm border px-2 py-1.5',
                                getMealStatusClass(day.meals.dinner.status)
                              )}
                            >
                              <p className="text-[10px] uppercase tracking-wider opacity-80">
                                Dinner
                              </p>
                              <p className="font-semibold text-[11px] leading-tight">
                                {day.meals.dinner.status}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Important Day Note */}
                    <div className="flex items-start gap-2 rounded-md border border-border bg-surface px-3.5 py-2.5 text-xs text-muted-foreground">
                      <Info
                        className="h-3.5 w-3.5 text-secondary-accent dark:text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-foreground">Important Note:</strong>{' '}
                        {day.importantNotes}
                      </span>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          );
        })}
      </div>
    </section>
  );
}

'use client';

import * as React from 'react';
import {
  BedDouble,
  Bus,
  Check,
  Clock,
  Info,
  MapPin,
  Moon,
  RefreshCw,
  Users,
  Utensils,
} from 'lucide-react';
import { buildDetailedAccommodations } from '@/lib/tour-details-adapters';
import type { TourPackage } from '@/types/travel';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { SafeImage } from '@/components/shared/SafeImage';

interface TourAccommodationSectionProps {
  tour: TourPackage;
}

export function TourAccommodationSection({
  tour,
}: TourAccommodationSectionProps) {
  const hotelCards = React.useMemo(
    () => buildDetailedAccommodations(tour),
    [tour]
  );

  return (
    <section
      id="hotels"
      className="scroll-mt-32 space-y-6 border-t border-border pt-10"
    >
      <div className="space-y-2">
        <Heading variant="eyebrow" as="p">
          Accommodation &amp; Transit
        </Heading>
        <Heading variant="h2" as="h2">
          Suggested Stays &amp; Proposed Transport
        </Heading>
      </div>

      {/* Explicit Illustrative Notice */}
      <div className="flex items-start gap-2.5 rounded-md border border-border bg-surface p-4 text-xs sm:text-sm text-muted-foreground">
        <Info
          className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <span>
          <strong className="text-foreground">
            Suggested &amp; Subject to Final Confirmation:
          </strong>{' '}
          All accommodation options below represent illustrative room standards
          and categories. Exact property names are locked and shared in writing
          upon booking confirmation.
        </span>
      </div>

      {/* Professional Hotel Stay Cards */}
      <div className="space-y-5">
        {hotelCards.map((hotel) => (
          <Card
            key={hotel.id}
            variant="elevated"
            padding="none"
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Hotel Photograph */}
              <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:min-h-[260px] bg-muted">
                <SafeImage
                  src={hotel.photograph.image}
                  alt={hotel.photograph.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[11px] uppercase tracking-wider text-amber-200">
                    Suggested Tier · Subject to Confirmation
                  </p>
                  <p className="font-display text-sm font-semibold">
                    {hotel.tierLabel}
                  </p>
                </div>
              </div>

              {/* Hotel Details Body */}
              <div className="md:col-span-7 p-5 space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-medium text-secondary-accent dark:text-accent">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {hotel.city}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      {hotel.nightsLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                    {hotel.proposedNameOrCategory}
                  </h3>
                </div>

                {/* Structured Attributes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-md border border-border bg-surface p-3.5 text-xs">
                  <div>
                    <p className="text-muted-foreground inline-flex items-center gap-1">
                      <BedDouble className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Room Type
                    </p>
                    <p className="font-medium text-foreground mt-0.5">
                      {hotel.roomType}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Occupancy
                    </p>
                    <p className="font-medium text-foreground mt-0.5">
                      {hotel.occupancy}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground inline-flex items-center gap-1">
                      <Utensils className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Meal Plan
                    </p>
                    <p className="font-medium text-foreground mt-0.5">
                      {hotel.mealPlan}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      Check-In / Check-Out
                    </p>
                    <p className="font-medium text-foreground mt-0.5">
                      {hotel.checkInOutInfo}
                    </p>
                  </div>
                </div>

                {/* Facilities */}
                <div className="space-y-1.5 text-xs">
                  <p className="font-semibold text-foreground">
                    Expected Room &amp; Property Facilities
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-muted-foreground">
                    {hotel.facilities.map((facility) => (
                      <li key={facility} className="flex items-start gap-1.5">
                        <Check
                          className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{facility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Alternative Accommodation Policy */}
                <div className="flex items-start gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                  <RefreshCw
                    className="h-3.5 w-3.5 text-secondary-accent dark:text-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-foreground">
                      Alternative Stay Guarantee:
                    </strong>{' '}
                    {hotel.alternativeInfo}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Dedicated Transport & Transfer Card */}
      <Card variant="subtle" padding="md" className="space-y-3 text-xs sm:text-sm">
        <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
          <Bus className="h-4 w-4 text-primary" aria-hidden="true" />
          Transport, Fleet &amp; Transfer Scope
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-muted-foreground">
          <div>
            <p className="font-semibold text-foreground">
              Proposed Transport Modes
            </p>
            <p className="mt-0.5">{tour.proposedTransportModes.join(' / ')}</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">
              Local Sightseeing Vehicle
            </p>
            <p className="mt-0.5">{tour.localTransportation}</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">
              Room &amp; Occupancy Standard
            </p>
            <p className="mt-0.5">
              {tour.roomType} ({tour.occupancy})
            </p>
          </div>
          <div>
            <p className="font-semibold text-foreground">
              Pickup &amp; Drop-off Points
            </p>
            <p className="mt-0.5">
              Join at {tour.proposedJoiningPoint} · Drop-off at{' '}
              {tour.returnDropOffPoint}
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}

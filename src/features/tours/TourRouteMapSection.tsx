'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { Info, MapPin, Plane, Route, Ship } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buildRouteMapModel } from '@/lib/tour-details-adapters';
import type { TourPackage } from '@/types/travel';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';

const TourRouteMap = dynamic(() => import('@/features/tours/TourRouteMap'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[340px] sm:h-[400px] w-full items-center justify-center rounded-lg border border-border bg-surface text-sm text-muted-foreground">
      Loading OpenStreetMap schematic corridor...
    </div>
  ),
});

interface TourRouteMapSectionProps {
  tour: TourPackage;
}

export function TourRouteMapSection({ tour }: TourRouteMapSectionProps) {
  const mapModel = React.useMemo(() => buildRouteMapModel(tour), [tour]);
  const [activeStopOrder, setActiveStopOrder] = React.useState<number | undefined>(
    mapModel.stops[0]?.order
  );

  return (
    <section
      id="route-map"
      className="scroll-mt-32 space-y-5 border-t border-border pt-10"
    >
      <div className="space-y-2">
        <Heading variant="eyebrow" as="p">
          Schematic Route Visualization
        </Heading>
        <Heading variant="h2" as="h2">
          Ranchi to Destination Schematic Route Map
        </Heading>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Interactive schematic map plotted from real city coordinates using
          OpenStreetMap. Straight lines indicate proposed transit sequence — not
          turn-by-turn road driving directions or fixed travel times.
        </p>
      </div>

      {/* Explicit Schematic & Multi-Modal Notice */}
      <div className="flex items-start gap-2.5 rounded-md border border-border bg-surface p-3.5 text-xs text-muted-foreground">
        <Info
          className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <span>
          <strong className="text-foreground">Schematic Corridor Only:</strong>{' '}
          {mapModel.hasFerryLeg
            ? 'Long-haul connects from Ranchi use proposed flights/rail, and island hops use scheduled ferries — never overland roads over water.'
            : 'Air/rail links from Ranchi and regional overland stops are shown schematically without invented driving distances or timings.'}
        </span>
      </div>

      {/* SSR-Safe Leaflet OpenStreetMap */}
      <TourRouteMap
        stops={mapModel.stops}
        segments={mapModel.segments}
        activeStopOrder={activeStopOrder}
        onSelectStop={setActiveStopOrder}
      />

      {/* Interactive Route Legend */}
      <Card variant="subtle" padding="sm" className="space-y-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="font-semibold text-foreground">Map Legend:</span>
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#E69A35] text-[9px] font-bold text-[#172521] border border-[#123C32]">
              1
            </span>
            Primary Departure HQ (Ranchi)
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1D5E4F] text-[9px] font-bold text-white border border-white">
              2
            </span>
            Joining / Return Hub
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#123C32] text-[9px] font-bold text-white border border-white">
              3
            </span>
            Destination / Overnight Stay
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-2.5">
          <span className="font-semibold text-foreground">
            Schematic Segments:
          </span>
          {mapModel.hasAirRailLeg && (
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Plane className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              <span className="inline-block w-5 border-t-2 border-dashed border-indigo-600 dark:border-indigo-400" />
              Proposed Flight / Rail Connect
            </span>
          )}
          {mapModel.hasFerryLeg && (
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Ship className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span className="inline-block w-5 border-t-2 border-dotted border-sky-600 dark:border-sky-400" />
              Proposed Inter-Island Ferry Leg
            </span>
          )}
          {mapModel.hasOverlandLeg && (
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Route className="h-3.5 w-3.5 text-secondary-accent dark:text-accent" aria-hidden="true" />
              <span className="inline-block w-5 border-t-2 border-dashed border-[#B85C38]" />
              Overland Schematic Sequence
            </span>
          )}
        </div>
      </Card>

      {/* Numbered Stop List (Click to Focus + Open Popup) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {mapModel.stops.map((stop) => {
          const isSelected = activeStopOrder === stop.order;
          return (
            <button
              key={`${stop.order}-${stop.city}`}
              type="button"
              onClick={() => setActiveStopOrder(stop.order)}
              className={cn(
                'flex items-start justify-between gap-3 rounded-md border p-3.5 text-left text-xs transition-colors cursor-pointer',
                isSelected
                  ? 'border-primary bg-surface-elevated'
                  : 'border-border bg-surface/60 hover:bg-surface'
              )}
            >
              <div className="space-y-1 min-w-0">
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 text-secondary-accent dark:text-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {stop.order}. {stop.city}, {stop.state}
                  </span>
                </p>
                <p className="text-muted-foreground">{stop.popupRoleLabel}</p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {stop.landmarks.join(' · ')}
                </p>
              </div>
              <span className="text-[11px] text-muted-foreground tabular-nums shrink-0">
                {stop.coordinates.lat.toFixed(2)}°N, {stop.coordinates.lng.toFixed(2)}°E
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

'use client';

import { Check, Gift, Info, Sparkles, X } from 'lucide-react';
import type { TourPackage } from '@/types/travel';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';

interface TourFacilitiesSectionProps {
  tour: TourPackage;
}

export function TourFacilitiesSection({ tour }: TourFacilitiesSectionProps) {
  const hasConfirmedComplimentary =
    tour.proposedComplimentaryActivities.length > 0;

  return (
    <>
      {/* SECTION: PACKAGE INCLUSIONS + CONFIRMED COMPLIMENTARY SERVICES */}
      <section
        id="inclusions"
        className="scroll-mt-32 space-y-6 border-t border-border pt-10"
      >
        <div className="space-y-2">
          <Heading variant="eyebrow" as="p">
            Inclusions &amp; Confirmed Extras
          </Heading>
          <Heading variant="h2" as="h2">
            Package Inclusions &amp; Complimentary Services
          </Heading>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {/* 1. Package Inclusions */}
          <Card variant="subtle" padding="md" className="space-y-4">
            <div className="space-y-1">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Included Facilities &amp; Services
              </h3>
              <p className="text-xs text-muted-foreground">
                Standard proposed inclusions considered in our custom quote
                preparation.
              </p>
            </div>

            <ul className="space-y-2 text-sm text-muted-foreground">
              {tour.includedFacilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="h-4 w-4 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-border pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-semibold text-foreground">
                  Monument / Temple Entry Tickets
                </p>
                <p className="text-muted-foreground mt-0.5">
                  {tour.entryTicketStatus}
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  Tour Escort &amp; Local Guides
                </p>
                <p className="text-muted-foreground mt-0.5">
                  {tour.travelGuideStatus}
                </p>
              </div>
            </div>
          </Card>

          {/* 2. Confirmed / Proposed Complimentary Services */}
          <Card variant="elevated" padding="md" className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <Gift className="h-4 w-4 text-primary" aria-hidden="true" />
                Complimentary Services
              </h3>
              <span className="text-[11px] font-semibold text-primary">
                {hasConfirmedComplimentary
                  ? 'Confirmed Complimentary Only'
                  : 'Transparent Itemization'}
              </span>
            </div>

            {hasConfirmedComplimentary ? (
              <>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  {tour.proposedComplimentaryActivities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="h-4 w-4 text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground border-t border-border pt-2.5">
                  Only the explicitly noted items above are marked complimentary
                  when confirmed in your final itinerary; optional paid extras are
                  listed separately below.
                </p>
              </>
            ) : (
              <div className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                <Info
                  className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  No standalone complimentary add-ons are pre-bundled by default on
                  this tour. Every hotel night, transfer, and sightseeing service is
                  transparently itemized in your Ranchi quote, and optional paid
                  experiences remain strictly separate.
                </span>
              </div>
            )}
          </Card>
        </div>
      </section>

      {/* SECTION: PACKAGE EXCLUSIONS + OPTIONAL PAID EXTRAS */}
      <section
        id="exclusions"
        className="scroll-mt-32 space-y-6 border-t border-border pt-10"
      >
        <div className="space-y-2">
          <Heading variant="eyebrow" as="p">
            Exclusions &amp; Paid Add-Ons
          </Heading>
          <Heading variant="h2" as="h2">
            Package Exclusions &amp; Optional Paid Extras
          </Heading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 3. Package Exclusions */}
          <Card variant="subtle" padding="md" className="space-y-3">
            <div className="space-y-1">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Package Exclusions
              </h3>
              <p className="text-xs text-muted-foreground">
                Items outside the standard proposed land package unless requested.
              </p>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              {tour.excludedFacilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <X
                    className="h-4 w-4 text-destructive shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* 4. Optional Paid Extras */}
          <Card variant="elevated" padding="md" className="space-y-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                  <Sparkles
                    className="h-4 w-4 text-secondary-accent dark:text-accent"
                    aria-hidden="true"
                  />
                  Optional Paid Extras
                </h3>
                <span className="text-[11px] font-semibold text-secondary-accent dark:text-accent">
                  Extra Charge · On Request
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                These activities carry additional operator fees and are never
                included by default.
              </p>
            </div>

            {tour.optionalPaidActivities.length > 0 ? (
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                {tour.optionalPaidActivities.map((act) => (
                  <li key={act} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="text-secondary-accent dark:text-accent font-bold mt-0.5"
                    >
                      +
                    </span>
                    <span>
                      {act}{' '}
                      <span className="text-[11px] text-muted-foreground">
                        (Paid Extra)
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground">
                All optional upgrades, adventure passes, or extra excursions are
                quoted transparently at actuals if requested.
              </p>
            )}
          </Card>
        </div>
      </section>
    </>
  );
}

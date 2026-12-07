'use client';

import * as React from 'react';
import { Check, HelpCircle, Minus, Utensils } from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  buildEnrichedItinerary,
  type MatrixMealStatus,
} from '@/lib/tour-details-adapters';
import type { TourPackage } from '@/types/travel';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';

interface TourMealsSectionProps {
  tour: TourPackage;
}

function MealMatrixCell({
  status,
  rawLabel,
}: {
  status: MatrixMealStatus;
  rawLabel: string;
}) {
  if (status === 'Included') {
    return (
      <span
        title={rawLabel}
        className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-600/30 bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
      >
        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Included</span>
      </span>
    );
  }

  if (status === 'To Be Confirmed') {
    return (
      <span
        title={rawLabel}
        className="inline-flex items-center gap-1.5 rounded-sm border border-amber-500/35 bg-amber-500/10 px-2 py-1 text-xs font-medium text-amber-800 dark:text-amber-300"
      >
        <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>To Be Confirmed</span>
      </span>
    );
  }

  return (
    <span
      title={rawLabel}
      className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-2 py-1 text-xs font-medium text-muted-foreground"
    >
      <Minus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Not Included</span>
    </span>
  );
}

export function TourMealsSection({ tour }: TourMealsSectionProps) {
  const days = React.useMemo(() => buildEnrichedItinerary(tour), [tour]);

  return (
    <section
      id="meals"
      className="scroll-mt-32 space-y-6 border-t border-border pt-10"
    >
      <div className="space-y-2">
        <Heading variant="eyebrow" as="p">
          Dining &amp; Meal Plan
        </Heading>
        <Heading variant="h2" as="h2">
          Day-Wise Meal Matrix &amp; Dietary Care
        </Heading>
      </div>

      {/* Overview Card + Legend */}
      <Card variant="elevated" padding="md" className="space-y-4">
        <div className="flex items-start gap-2.5">
          <Utensils
            className="h-4 w-4 text-primary shrink-0 mt-1"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">
              {tour.mealsSummary.planOverview}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Pure vegetarian, Jain (no onion / garlic), and regional Indian meals can
              be coordinated in advance before tour confirmation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs border-t border-border pt-3.5">
          <div className="rounded-md border border-border bg-surface p-3">
            <p className="text-muted-foreground">Package Breakfast Standard</p>
            <p className="font-semibold text-foreground mt-0.5">
              {tour.mealsSummary.breakfast}
            </p>
          </div>
          <div className="rounded-md border border-border bg-surface p-3">
            <p className="text-muted-foreground">Package Lunch Standard</p>
            <p className="font-semibold text-foreground mt-0.5">
              {tour.mealsSummary.lunch}
            </p>
          </div>
          <div className="rounded-md border border-border bg-surface p-3">
            <p className="text-muted-foreground">Package Dinner Standard</p>
            <p className="font-semibold text-foreground mt-0.5">
              {tour.mealsSummary.dinner}
            </p>
          </div>
        </div>

        {/* Status Distinction Legend */}
        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-3 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Matrix Key:</span>
          <MealMatrixCell status="Included" rawLabel="Included in illustrative tier" />
          <MealMatrixCell status="Not Included" rawLabel="Not included / self-arranged" />
          <MealMatrixCell status="To Be Confirmed" rawLabel="Confirmed based on selected plan" />
        </div>
      </Card>

      {/* Desktop Semantic Meal Matrix Table */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-border bg-surface-elevated">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-border bg-surface text-muted-foreground">
              <th scope="col" className="py-3 px-4 font-semibold">
                Day &amp; Overnight Base
              </th>
              <th scope="col" className="py-3 px-4 font-semibold">
                Breakfast
              </th>
              <th scope="col" className="py-3 px-4 font-semibold">
                Lunch
              </th>
              <th scope="col" className="py-3 px-4 font-semibold">
                Dinner
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {days.map((day, idx) => (
              <tr
                key={day.dayNumber}
                className={cn(idx % 2 === 1 && 'bg-surface/40')}
              >
                <td className="py-3 px-4">
                  <p className="font-semibold text-foreground">
                    Day {String(day.dayNumber).padStart(2, '0')} · {day.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Overnight: {day.overnightCity}
                  </p>
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <MealMatrixCell
                    status={day.meals.breakfast.status}
                    rawLabel={day.meals.breakfast.rawLabel}
                  />
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <MealMatrixCell
                    status={day.meals.lunch.status}
                    rawLabel={day.meals.lunch.rawLabel}
                  />
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <MealMatrixCell
                    status={day.meals.dinner.status}
                    rawLabel={day.meals.dinner.rawLabel}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Compact Stacked Meal Matrix */}
      <div className="md:hidden space-y-2.5">
        {days.map((day) => (
          <Card key={day.dayNumber} variant="elevated" padding="sm" className="space-y-2.5">
            <div>
              <p className="text-xs font-semibold text-foreground">
                Day {String(day.dayNumber).padStart(2, '0')} · {day.title}
              </p>
              <p className="text-[11px] text-muted-foreground">
                Overnight: {day.overnightCity}
              </p>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2 rounded-sm border border-border/60 bg-surface/50 px-2.5 py-1.5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Breakfast
                </p>
                <MealMatrixCell
                  status={day.meals.breakfast.status}
                  rawLabel={day.meals.breakfast.rawLabel}
                />
              </div>
              <div className="flex items-center justify-between gap-2 rounded-sm border border-border/60 bg-surface/50 px-2.5 py-1.5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Lunch
                </p>
                <MealMatrixCell
                  status={day.meals.lunch.status}
                  rawLabel={day.meals.lunch.rawLabel}
                />
              </div>
              <div className="flex items-center justify-between gap-2 rounded-sm border border-border/60 bg-surface/50 px-2.5 py-1.5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Dinner
                </p>
                <MealMatrixCell
                  status={day.meals.dinner.status}
                  rawLabel={day.meals.dinner.rawLabel}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

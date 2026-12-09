'use client';

import Link from 'next/link';
import { Bus, Hotel, MapPin, MessageCircle, Utensils } from 'lucide-react';
import { formatDuration } from '@/lib/format';
import { cn } from '@/lib/cn';
import { getTourWhatsAppUrl } from '@/services/tour-service';
import type { TourPackage } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SafeImage } from '@/components/shared/SafeImage';

interface TourCardProps {
  tour: TourPackage;
  viewMode: 'grid' | 'list';
  headingAs?: 'h2' | 'h3';
}

function getTransportShortLabel(tour: TourPackage): string {
  const raw = tour.proposedTransportModes.join(' ').toLowerCase();
  const parts: string[] = [];
  if (raw.includes('flight') || raw.includes('ixr')) parts.push('Flight');
  if (raw.includes('rail') || raw.includes('express') || raw.includes('rajdhani')) parts.push('Rail');
  if (raw.includes('innova') || raw.includes('sedan') || raw.includes('tempo') || raw.includes('car')) {
    parts.push('AC Cab');
  }
  if (raw.includes('ferry') || raw.includes('cruise')) parts.push('Ferry');
  if (raw.includes('gypsy') || raw.includes('safari')) parts.push('Safari');
  return parts.length > 0 ? `${parts.slice(0, 2).join(' + ')} (Proposed)` : 'Private AC Cab (Proposed)';
}

function getHotelShortLabel(tour: TourPackage): string {
  if (tour.packageType === 'custom') return 'Custom Stay Tiers (Illustrative)';
  return `${tour.hotelCategory.replace(/\s*\(Illustrative\)/i, '')} (Illustrative)`;
}

function getMealShortLabel(tour: TourPackage): string {
  if (tour.packageType === 'custom') return 'EP / CP / MAP / AP Options';
  const hasB = tour.mealsSummary.breakfast.includes('Included');
  const hasL = tour.mealsSummary.lunch.includes('Included');
  const hasD = tour.mealsSummary.dinner.includes('Included');
  if (hasB && hasL && hasD) return 'B, L & D (Illustrative)';
  if (hasB && hasD) return 'Breakfast & Dinner (Illustrative)';
  if (hasB) return 'Daily Breakfast (Illustrative)';
  return 'Custom Meal Plan';
}

export function TourCard({ tour, viewMode, headingAs = 'h2' }: TourCardProps) {
  const HeadingTag = headingAs;
  const whatsappUrl = getTourWhatsAppUrl(tour);
  const durationLabel = formatDuration(
    tour.duration.days,
    tour.duration.nights,
    tour.duration.isFlexible
  );
  const primaryCategory = tour.categories[0] ?? 'Custom Domestic Tour';

  return (
    <Card
      variant="elevated"
      padding="none"
      className={cn(
        'overflow-hidden flex transition-colors hover:border-primary/45',
        viewMode === 'list' ? 'flex-col md:flex-row' : 'flex-col'
      )}
    >
      {/* Thumbnail */}
      <div
        className={cn(
          'relative overflow-hidden bg-muted shrink-0',
          viewMode === 'list'
            ? 'aspect-[16/10] md:aspect-auto md:w-72 lg:w-80'
            : 'aspect-[4/3] w-full'
        )}
      >
        <SafeImage
          src={tour.thumbnailImage.image}
          alt={tour.thumbnailImage.alt}
          fill
          sizes={
            viewMode === 'list'
              ? '(max-width: 768px) 100vw, 320px'
              : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          }
          className="object-cover transition-transform duration-300 hover:scale-[1.03]"
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-4 min-w-0">
        <div className="space-y-3">
          {/* Unboxed Top Metadata Line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span className="font-semibold text-heritage-terracotta">
              {primaryCategory}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {tour.macroZone} ({tour.state})
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums font-medium text-foreground">{durationLabel}</span>
          </div>

          {/* Title & Departure */}
          <div className="space-y-1">
            <HeadingTag className="font-sans text-lg sm:text-xl font-bold tracking-tight text-foreground leading-snug">
              <Link
                href={`/tours/${tour.slug}`}
                className="hover:text-primary transition-colors"
              >
                {tour.title}
              </Link>
            </HeadingTag>
            <p className="font-devanagari text-xs text-muted-foreground">{tour.hindiTitle}</p>
            <p className="flex items-start gap-1.5 text-xs text-muted-foreground pt-0.5 min-w-0">
              <MapPin className="h-3.5 w-3.5 text-heritage-terracotta shrink-0 mt-0.5" aria-hidden="true" />
              <span className="min-w-0 break-words">
                Proposed Departure: {tour.primaryDepartureCity} · Join: {tour.proposedJoiningPoint}
              </span>
            </p>
          </div>

          {/* Important Highlights */}
          <ul
            className={cn(
              'text-xs text-muted-foreground space-y-1',
              viewMode === 'list' && 'grid sm:grid-cols-2 gap-x-4 gap-y-1 space-y-0'
            )}
          >
            {tour.highlights.slice(0, viewMode === 'list' ? 4 : 3).map((item) => (
              <li key={item} className="leading-relaxed">
                • {item}
              </li>
            ))}
          </ul>

          {/* Hotel, Transport & Meals Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-t border-border pt-3 text-[11px] text-muted-foreground">
            <div className="flex items-start gap-1.5 min-w-0">
              <Hotel className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span className="truncate" title={getHotelShortLabel(tour)}>
                {getHotelShortLabel(tour)}
              </span>
            </div>
            <div className="flex items-start gap-1.5 min-w-0">
              <Bus className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span className="truncate" title={getTransportShortLabel(tour)}>
                {getTransportShortLabel(tour)}
              </span>
            </div>
            <div className="flex items-start gap-1.5 min-w-0">
              <Utensils className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span className="truncate" title={getMealShortLabel(tour)}>
                {getMealShortLabel(tour)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer: Price on Request + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Price {tour.pricingStatus}
            </p>
            <p className="text-xs font-medium text-foreground">{tour.availabilityStatus}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button asChild variant="outline" size="sm">
              <Link href={`/tours/${tour.slug}`}>View Tour Details</Link>
            </Button>
            <Button asChild variant="whatsapp" size="sm">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

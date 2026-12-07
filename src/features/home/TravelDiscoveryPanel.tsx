'use client';

import * as React from 'react';
import { Search } from 'lucide-react';
import { INDIA_REGIONS } from '@/lib/validators';
import type { IndiaRegion, TravelStyle } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Input, Label, Select } from '@/components/ui/input';
import { Container } from '@/components/ui/section';

export interface DiscoverySearchCriteria {
  region: 'All' | IndiaRegion;
  category: 'All' | TravelStyle;
  travelMonth: string;
  durationBand: 'all' | 'short' | 'medium' | 'extended' | 'flexible';
  travellers: number;
}

interface TravelDiscoveryPanelProps {
  criteria: DiscoverySearchCriteria;
  onChange: (next: DiscoverySearchCriteria) => void;
  onSearchSubmit: () => void;
}

const CATEGORIES: Array<'All' | TravelStyle> = [
  'All',
  'Pilgrimage & Spiritual',
  'Family Retreat',
  'Heritage & Culture',
  'Mountains & Adventure',
  'Nature & Waterfalls',
  'Beach & Islands',
  'Wildlife & Safari',
  'Custom Domestic Tour',
];

const MONTHS = [
  'Any Month',
  'January 2027',
  'February 2027',
  'March 2027',
  'April 2027',
  'May 2027',
  'October 2027',
  'November 2027',
  'December 2027',
];

export function TravelDiscoveryPanel({
  criteria,
  onChange,
  onSearchSubmit,
}: TravelDiscoveryPanelProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <div className="relative z-20 -mt-10 sm:-mt-12 pb-6">
      <Container>
        <form
          onSubmit={handleSubmit}
          aria-label="Travel discovery search"
          className="rounded-lg border border-border bg-surface-elevated p-5 sm:p-6 shadow-md"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-3">
              <Label htmlFor="search-destination">Destination Region (India)</Label>
              <Select
                id="search-destination"
                value={criteria.region}
                onChange={(e) =>
                  onChange({
                    ...criteria,
                    region: e.target.value as DiscoverySearchCriteria['region'],
                  })
                }
              >
                <option value="All">All India Domestic Regions</option>
                {INDIA_REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </Select>
            </div>

            <div className="lg:col-span-3">
              <Label htmlFor="search-category">Travel Category</Label>
              <Select
                id="search-category"
                value={criteria.category}
                onChange={(e) =>
                  onChange({
                    ...criteria,
                    category: e.target.value as DiscoverySearchCriteria['category'],
                  })
                }
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category === 'All' ? 'All Travel Interests' : category}
                  </option>
                ))}
              </Select>
            </div>

            <div className="lg:col-span-2">
              <Label htmlFor="search-month">Travel Month</Label>
              <Select
                id="search-month"
                value={criteria.travelMonth}
                onChange={(e) =>
                  onChange({ ...criteria, travelMonth: e.target.value })
                }
              >
                {MONTHS.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </Select>
            </div>

            <div className="lg:col-span-2">
              <Label htmlFor="search-duration">Duration</Label>
              <Select
                id="search-duration"
                value={criteria.durationBand}
                onChange={(e) =>
                  onChange({
                    ...criteria,
                    durationBand: e.target.value as DiscoverySearchCriteria['durationBand'],
                  })
                }
              >
                <option value="all">Any Duration</option>
                <option value="short">3–4 Days</option>
                <option value="medium">5–6 Days</option>
                <option value="extended">7+ Days</option>
                <option value="flexible">Flexible (Custom)</option>
              </Select>
            </div>

            <div className="lg:col-span-1">
              <Label htmlFor="search-travellers">Travellers</Label>
              <Input
                id="search-travellers"
                type="number"
                min={1}
                max={40}
                className="tabular-nums"
                value={criteria.travellers}
                onChange={(e) =>
                  onChange({
                    ...criteria,
                    travellers: Math.max(1, Number(e.target.value) || 1),
                  })
                }
              />
            </div>

            <div className="lg:col-span-1">
              <Button type="submit" variant="primary" className="w-full h-10 px-3">
                <Search className="h-4 w-4" aria-hidden="true" />
                <span className="lg:sr-only">Find Tours</span>
              </Button>
            </div>
          </div>
        </form>
      </Container>
    </div>
  );
}

'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  ChevronRight,
  LayoutGrid,
  List,
  MessageCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  getAllTours,
  getCustomTour,
  getFilterStateOptions,
  getTourWhatsAppUrl,
  queryTours,
} from '@/services/tour-service';
import type {
  MacroIndiaZone,
  PhysicalDifficulty,
  TourAudienceFit,
  TourQueryFilters,
  TourSeasonFilter,
  TourSortOption,
  TourTransportFilter,
  TravelStyle,
} from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Heading } from '@/components/ui/heading';
import { Input, Label, Select } from '@/components/ui/input';
import { Container, Section } from '@/components/ui/section';
import { TourCard } from '@/features/tours/TourCard';

const MACRO_ZONES: Array<'All' | MacroIndiaZone> = [
  'All',
  'North India',
  'South India',
  'East India',
  'West India',
  'Central India',
  'Northeast India',
  'All India',
];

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

const DURATION_OPTIONS: Array<{
  value: NonNullable<TourQueryFilters['durationBand']>;
  label: string;
}> = [
  { value: 'all', label: 'Any Duration' },
  { value: 'short', label: 'Short Trips (3–4 Days)' },
  { value: 'medium', label: 'Classic (5–6 Days)' },
  { value: 'extended', label: 'Extended (7+ Days)' },
  { value: 'flexible', label: 'Flexible (Custom Days)' },
];

const AUDIENCE_OPTIONS: TourAudienceFit[] = [
  'All',
  'Family',
  'Couple',
  'Group',
  'Senior-Friendly',
];

const SEASON_OPTIONS: TourSeasonFilter[] = [
  'All',
  'Winter (Oct – Feb)',
  'Spring & Summer (Mar – Jun)',
  'Monsoon (Jul – Sep)',
  'Autumn (Sep – Nov)',
  'Year-Round',
];

const DIFFICULTY_OPTIONS: Array<'All' | PhysicalDifficulty> = [
  'All',
  'Easy',
  'Easy to Moderate',
  'Moderate',
  'Moderate to Challenging',
  'Customizable',
];

const TRANSPORT_OPTIONS: TourTransportFilter[] = [
  'All',
  'Road / Private Car',
  'Rail Connect',
  'Flight Connect',
  'Ferry / Safari Vehicle',
];

const SORT_OPTIONS: Array<{ value: TourSortOption; label: string }> = [
  { value: 'featured', label: 'Featured Order (Curated 1–20)' },
  { value: 'duration-asc', label: 'Duration: Short to Extended' },
  { value: 'duration-desc', label: 'Duration: Extended to Short' },
  { value: 'name-asc', label: 'Tour Name: A to Z' },
  { value: 'name-desc', label: 'Tour Name: Z to A' },
];

interface FilterState {
  search: string;
  macroZone: 'All' | MacroIndiaZone;
  state: 'All' | string;
  category: 'All' | TravelStyle;
  durationBand: NonNullable<TourQueryFilters['durationBand']>;
  audience: TourAudienceFit;
  season: TourSeasonFilter;
  difficulty: 'All' | PhysicalDifficulty;
  transport: TourTransportFilter;
  sortBy: TourSortOption;
  viewMode: 'grid' | 'list';
}

const DEFAULT_FILTERS: FilterState = {
  search: '',
  macroZone: 'All',
  state: 'All',
  category: 'All',
  durationBand: 'all',
  audience: 'All',
  season: 'All',
  difficulty: 'All',
  transport: 'All',
  sortBy: 'featured',
  viewMode: 'grid',
};

function parseSearchParams(params: URLSearchParams): FilterState {
  const macroZoneParam = params.get('zone');
  const categoryParam = params.get('category');
  const durationParam = params.get('duration');
  const audienceParam = params.get('audience');
  const seasonParam = params.get('season');
  const difficultyParam = params.get('difficulty');
  const transportParam = params.get('transport');
  const sortParam = params.get('sort');
  const viewParam = params.get('view');

  return {
    search: params.get('q') ?? '',
    macroZone: MACRO_ZONES.includes(macroZoneParam as MacroIndiaZone)
      ? (macroZoneParam as MacroIndiaZone)
      : 'All',
    state: params.get('state') ?? 'All',
    category: CATEGORIES.includes(categoryParam as TravelStyle)
      ? (categoryParam as TravelStyle)
      : 'All',
    durationBand: DURATION_OPTIONS.some((o) => o.value === durationParam)
      ? (durationParam as NonNullable<TourQueryFilters['durationBand']>)
      : 'all',
    audience: AUDIENCE_OPTIONS.includes(audienceParam as TourAudienceFit)
      ? (audienceParam as TourAudienceFit)
      : 'All',
    season: SEASON_OPTIONS.includes(seasonParam as TourSeasonFilter)
      ? (seasonParam as TourSeasonFilter)
      : 'All',
    difficulty: DIFFICULTY_OPTIONS.includes(difficultyParam as PhysicalDifficulty)
      ? (difficultyParam as PhysicalDifficulty)
      : 'All',
    transport: TRANSPORT_OPTIONS.includes(transportParam as TourTransportFilter)
      ? (transportParam as TourTransportFilter)
      : 'All',
    sortBy: SORT_OPTIONS.some((o) => o.value === sortParam)
      ? (sortParam as TourSortOption)
      : 'featured',
    viewMode: viewParam === 'list' ? 'list' : 'grid',
  };
}

function FilterControlsBody({
  state,
  stateOptions,
  onUpdate,
  onClear,
  activeCount,
}: {
  state: FilterState;
  stateOptions: string[];
  onUpdate: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onClear: () => void;
  activeCount: number;
}) {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="tour-search">Search Name or Destination</Label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="tour-search"
            type="search"
            value={state.search}
            onChange={(e) => onUpdate('search', e.target.value)}
            placeholder="e.g. Kashi, Goa, Kashmir..."
            className="pl-9"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="filter-zone">Indian Region</Label>
        <Select
          id="filter-zone"
          value={state.macroZone}
          onChange={(e) =>
            onUpdate('macroZone', e.target.value as FilterState['macroZone'])
          }
        >
          {MACRO_ZONES.map((zone) => (
            <option key={zone} value={zone}>
              {zone === 'All' ? 'All Indian Regions' : zone}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="filter-state">Indian State / UT</Label>
        <Select
          id="filter-state"
          value={state.state}
          onChange={(e) => onUpdate('state', e.target.value)}
        >
          <option value="All">All Covered States</option>
          {stateOptions.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="filter-category">Tour Category</Label>
        <Select
          id="filter-category"
          value={state.category}
          onChange={(e) =>
            onUpdate('category', e.target.value as FilterState['category'])
          }
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'All Categories' : cat}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="filter-duration">Duration</Label>
        <Select
          id="filter-duration"
          value={state.durationBand}
          onChange={(e) =>
            onUpdate('durationBand', e.target.value as FilterState['durationBand'])
          }
        >
          {DURATION_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="filter-audience">Traveller Type</Label>
        <Select
          id="filter-audience"
          value={state.audience}
          onChange={(e) =>
            onUpdate('audience', e.target.value as TourAudienceFit)
          }
        >
          {AUDIENCE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'All' ? 'All Traveller Types' : opt}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="filter-season">Best Travel Season</Label>
        <Select
          id="filter-season"
          value={state.season}
          onChange={(e) =>
            onUpdate('season', e.target.value as TourSeasonFilter)
          }
        >
          {SEASON_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'All' ? 'All Seasons' : opt}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="filter-difficulty">Difficulty Level</Label>
        <Select
          id="filter-difficulty"
          value={state.difficulty}
          onChange={(e) =>
            onUpdate('difficulty', e.target.value as FilterState['difficulty'])
          }
        >
          {DIFFICULTY_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'All' ? 'Any Pace / Difficulty' : opt}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="filter-transport">Proposed Transport</Label>
        <Select
          id="filter-transport"
          value={state.transport}
          onChange={(e) =>
            onUpdate('transport', e.target.value as TourTransportFilter)
          }
        >
          {TRANSPORT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'All' ? 'All Transport Modes' : opt}
            </option>
          ))}
        </Select>
      </div>

      {activeCount > 0 && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full"
          onClick={onClear}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Clear Filters ({activeCount})
        </Button>
      )}
    </div>
  );
}

export function ExploreToursClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const stateOptions = React.useMemo(() => getFilterStateOptions(), []);
  const totalCount = React.useMemo(() => getAllTours().length, []);
  const customTour = React.useMemo(() => getCustomTour(), []);

  const [filters, setFilters] = React.useState<FilterState>(() =>
    parseSearchParams(new URLSearchParams(searchParams.toString()))
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);

  // Sync if user navigates via Back/Forward or external links
  React.useEffect(() => {
    const next = parseSearchParams(new URLSearchParams(searchParams.toString()));
    setFilters(next);
  }, [searchParams]);

  const syncUrl = React.useCallback(
    (next: FilterState) => {
      const params = new URLSearchParams();
      if (next.search.trim()) params.set('q', next.search.trim());
      if (next.macroZone !== 'All') params.set('zone', next.macroZone);
      if (next.state !== 'All') params.set('state', next.state);
      if (next.category !== 'All') params.set('category', next.category);
      if (next.durationBand !== 'all') params.set('duration', next.durationBand);
      if (next.audience !== 'All') params.set('audience', next.audience);
      if (next.season !== 'All') params.set('season', next.season);
      if (next.difficulty !== 'All') params.set('difficulty', next.difficulty);
      if (next.transport !== 'All') params.set('transport', next.transport);
      if (next.sortBy !== 'featured') params.set('sort', next.sortBy);
      if (next.viewMode !== 'grid') params.set('view', next.viewMode);

      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  const updateFilter = React.useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      setFilters((prev) => {
        const next = { ...prev, [key]: value };
        syncUrl(next);
        return next;
      });
    },
    [syncUrl]
  );

  const clearAllFilters = React.useCallback(() => {
    setFilters((prev) => {
      const next: FilterState = { ...DEFAULT_FILTERS, viewMode: prev.viewMode };
      syncUrl(next);
      return next;
    });
  }, [syncUrl]);

  const activeFilterCount = React.useMemo(() => {
    let count = 0;
    if (filters.search.trim()) count++;
    if (filters.macroZone !== 'All') count++;
    if (filters.state !== 'All') count++;
    if (filters.category !== 'All') count++;
    if (filters.durationBand !== 'all') count++;
    if (filters.audience !== 'All') count++;
    if (filters.season !== 'All') count++;
    if (filters.difficulty !== 'All') count++;
    if (filters.transport !== 'All') count++;
    return count;
  }, [filters]);

  const matchedTours = React.useMemo(
    () =>
      queryTours({
        search: filters.search,
        macroZone: filters.macroZone,
        state: filters.state,
        category: filters.category,
        durationBand: filters.durationBand,
        audience: filters.audience,
        season: filters.season,
        difficulty: filters.difficulty,
        transport: filters.transport,
        sortBy: filters.sortBy,
      }),
    [filters]
  );

  return (
    <Section spacing="default" surface="canvas">
      <Container>
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-6">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-foreground hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="font-medium text-foreground">Explore Tours</li>
          </ol>
        </nav>

        {/* Header Area */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border pb-8 mb-8">
          <div className="max-w-3xl space-y-2.5">
            <Heading variant="eyebrow" as="p">
              Explore Domestic Tours · All 20 Records
            </Heading>
            <Heading variant="h1" as="h1">
              Explore India Tour Packages
            </Heading>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Filter our {totalCount} curated All-India tours departing Ranchi across pilgrimage
              routes, heritage trails, Himalayan passes, beaches, and custom itineraries.
              All stays, schedules, and transport are illustrative with Pricing On Request.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            size="md"
            className="w-fit max-w-full whitespace-normal text-center h-auto min-h-10 py-2"
          >
            <Link href="/destinations">Browse by Indian States &amp; Landmarks</Link>
          </Button>
        </div>

        {/* Main 2-Column Layout: Sidebar Filters + Catalog Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar Filters */}
          <aside
            aria-label="Filter domestic tours"
            className="hidden lg:block lg:col-span-3 rounded-lg border border-border bg-surface-elevated p-5 sticky top-24"
          >
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3 mb-4">
              <h2 className="font-display text-base font-semibold text-foreground">
                Refine Domestic Tours
              </h2>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-medium text-primary hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <FilterControlsBody
              state={filters}
              stateOptions={stateOptions}
              onUpdate={updateFilter}
              onClear={clearAllFilters}
              activeCount={activeFilterCount}
            />
          </aside>

          {/* Main Catalog Column */}
          <div className="lg:col-span-9 space-y-6">
            {/* Toolbar: Mobile Filter Trigger + Result Count + Sort + View Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-3.5 sm:px-5">
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setMobileDrawerOpen(true)}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                  </span>
                </Button>

                <p className="text-xs sm:text-sm text-muted-foreground tabular-nums">
                  Showing <strong className="text-foreground">{matchedTours.length}</strong> of{' '}
                  {totalCount} domestic packages
                </p>

                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Clear filters
                  </button>
                )}
              </div>

              <div className="flex w-full sm:w-auto items-center gap-2 sm:gap-2.5 sm:ml-auto">
                <label htmlFor="sort-tours" className="sr-only">
                  Sort tours
                </label>
                <Select
                  id="sort-tours"
                  value={filters.sortBy}
                  onChange={(e) =>
                    updateFilter('sortBy', e.target.value as TourSortOption)
                  }
                  className="h-9 flex-1 min-w-0 sm:flex-none sm:w-56 text-xs"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>

                <div
                  role="group"
                  aria-label="Layout view switcher"
                  className="inline-flex items-center rounded-md border border-border bg-surface-elevated p-0.5"
                >
                  <button
                    type="button"
                    aria-label="Grid view"
                    aria-pressed={filters.viewMode === 'grid'}
                    onClick={() => updateFilter('viewMode', 'grid')}
                    className={cn(
                      'inline-flex h-8 w-8 items-center justify-center rounded-sm transition-colors cursor-pointer',
                      filters.viewMode === 'grid'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    aria-pressed={filters.viewMode === 'list'}
                    onClick={() => updateFilter('viewMode', 'list')}
                    className={cn(
                      'inline-flex h-8 w-8 items-center justify-center rounded-sm transition-colors cursor-pointer',
                      filters.viewMode === 'list'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <List className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Empty State or Results */}
            {matchedTours.length === 0 ? (
              <Card variant="elevated" padding="lg" className="text-center space-y-4">
                <Heading variant="h3" as="h2">
                  No preset package matches your active filters
                </Heading>
                <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
                  Looking for a specific combination of Indian states, transport mode, or pace?
                  Reset your filters to view all {totalCount} packages, or enquire about{' '}
                  <strong>Apni Pasand Ka India Tour</strong> for a tailored plan from Ranchi.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <Button type="button" variant="outline" onClick={clearAllFilters}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Clear All Filters
                  </Button>
                  {customTour && (
                    <Button asChild variant="primary">
                      <Link href={`/tours/${customTour.slug}`}>
                        Design Apni Pasand Tour
                      </Link>
                    </Button>
                  )}
                  {customTour && (
                    <Button asChild variant="accent">
                      <a
                        href={getTourWhatsAppUrl(customTour)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        WhatsApp Custom Enquiry
                      </a>
                    </Button>
                  )}
                </div>
              </Card>
            ) : (
              <div
                className={cn(
                  filters.viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                    : 'flex flex-col gap-5'
                )}
              >
                {matchedTours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} viewMode={filters.viewMode} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Mobile Filter Drawer */}
      <Drawer open={mobileDrawerOpen} onOpenChange={setMobileDrawerOpen}>
        <DrawerContent side="left" className="w-[calc(100vw-2rem)] sm:max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Filter Domestic Tours</DrawerTitle>
            <DrawerDescription>
              Showing {matchedTours.length} of {totalCount} India tour packages.
            </DrawerDescription>
          </DrawerHeader>

          <div className="pt-4 pb-8">
            <FilterControlsBody
              state={filters}
              stateOptions={stateOptions}
              onUpdate={updateFilter}
              onClear={clearAllFilters}
              activeCount={activeFilterCount}
            />
            <Button
              type="button"
              variant="primary"
              className="w-full mt-5"
              onClick={() => setMobileDrawerOpen(false)}
            >
              Show {matchedTours.length} Tour{matchedTours.length === 1 ? '' : 's'}
            </Button>
          </div>
        </DrawerContent>
      </Drawer>
    </Section>
  );
}

import { BRAND } from '@/data/brand';
import {
  INDIA_LANDMARKS_ATLAS,
  INDIA_STATE_DESTINATIONS,
} from '@/data/destinations-atlas';
import {
  HERO_SLIDES,
  RANCHI_UPCOMING_DEPARTURES,
  REGIONAL_DISCOVERY,
  TRAVEL_INTERESTS,
} from '@/data/homepage';
import { DESTINATION_MEGA_MENU, HEADER_NAV_ITEMS } from '@/data/navigation';
import { TOUR_PACKAGES } from '@/data/tours';
import { ILLUSTRATIVE_TOUR_DISCLAIMER } from '@/data/tours/media';
import type { ITourCatalogService } from '@/services/contracts';
import type {
  DestinationLandmarkItem,
  HeroSlide,
  LandmarkCategory,
  MacroIndiaZone,
  MapHub,
  MegaMenuZone,
  NavItem,
  RanchiDepartureItem,
  RegionalShowcase,
  ServiceResponse,
  StateDestinationGroup,
  TourAudienceFit,
  TourPackage,
  TourQueryFilters,
  TourSeasonFilter,
  TourSortOption,
  TourTransportFilter,
  TravelInterest,
} from '@/types/travel';

function wrapResponse<T>(data: T, total: number): ServiceResponse<T> {
  return {
    data,
    meta: {
      total,
      source: 'local-catalog',
      pricingPolicy: 'On Request',
      availabilityPolicy: 'Subject to Confirmation',
      illustrativeNotice: ILLUSTRATIVE_TOUR_DISCLAIMER,
    },
  };
}

export function getAllTours(): readonly TourPackage[] {
  return TOUR_PACKAGES;
}

export function getFixedTours(): readonly TourPackage[] {
  return TOUR_PACKAGES.filter((tour) => tour.packageType === 'fixed');
}

export function getCustomTour(): TourPackage | undefined {
  return TOUR_PACKAGES.find((tour) => tour.packageType === 'custom');
}

export function getTourBySlug(slug: string): TourPackage | undefined {
  return TOUR_PACKAGES.find((tour) => tour.slug === slug);
}

export function getTourById(id: string): TourPackage | undefined {
  return TOUR_PACKAGES.find((tour) => tour.id === id);
}

export function getTourByTitle(title: string): TourPackage | undefined {
  return TOUR_PACKAGES.find((tour) => tour.title === title);
}

export function getTourWhatsAppUrl(tour: Pick<TourPackage, 'title' | 'duration' | 'primaryDepartureCity'>): string {
  const durationLabel = tour.duration.isFlexible
    ? 'Flexible Custom Duration'
    : `${tour.duration.days} Days / ${tour.duration.nights} Nights`;
  const text = [
    `Namaste ${BRAND.name} (MSR Desk),`,
    `Please share illustrative details, dates, and On-Request pricing for:`,
    `Package: ${tour.title}`,
    `Duration: ${durationLabel}`,
    `Departure City: ${tour.primaryDepartureCity} (or preferred Indian city)`,
  ].join('\n');

  return `https://wa.me/${BRAND.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getCustomDestinationWhatsAppUrl(destinationName: string, stateName: string): string {
  const text = [
    `Namaste ${BRAND.name} (MSR Desk),`,
    `I would like to plan a Custom India Tour (Apni Pasand Ka India Tour) covering:`,
    `Destination: ${destinationName} (${stateName})`,
    `Preferred Departure: Ranchi / Custom Indian Hub`,
  ].join('\n');

  return `https://wa.me/${BRAND.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getFilterStateOptions(): string[] {
  return [
    'Andaman & Nicobar Islands',
    'Assam & Meghalaya',
    'Delhi',
    'Goa',
    'Gujarat',
    'Himachal Pradesh',
    'Jammu & Kashmir',
    'Jharkhand',
    'Kerala',
    'Ladakh',
    'Madhya Pradesh',
    'Maharashtra',
    'Odisha',
    'Rajasthan',
    'Tamil Nadu',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal & Sikkim',
    'All India Custom',
  ];
}

function matchesAudience(tour: TourPackage, audience: TourAudienceFit): boolean {
  if (audience === 'All') return true;
  const ageText = tour.suitableAgeGroups.join(' ').toLowerCase();
  const familyText = tour.familySuitability.toLowerCase();
  const seniorText = tour.seniorCitizenSuitability.toLowerCase();
  const tagText = tour.tags.join(' ').toLowerCase();
  const transportText = tour.proposedTransportModes.join(' ').toLowerCase();

  switch (audience) {
    case 'Family':
      return (
        ageText.includes('famil') ||
        ageText.includes('all ages') ||
        familyText.includes('famil')
      );
    case 'Couple':
      return (
        ageText.includes('couple') ||
        ageText.includes('honeymoon') ||
        tagText.includes('honeymoon') ||
        tour.packageType === 'custom'
      );
    case 'Group':
      return (
        ageText.includes('group') ||
        transportText.includes('tempo traveller') ||
        tour.packageType === 'custom'
      );
    case 'Senior-Friendly':
      return (
        (ageText.includes('senior') || seniorText.includes('senior')) &&
        tour.physicalDifficulty !== 'Moderate to Challenging'
      );
    default:
      return true;
  }
}

function matchesSeason(tour: TourPackage, season: TourSeasonFilter): boolean {
  if (season === 'All') return true;
  const text = tour.bestTravelSeason.toLowerCase();

  if (text.includes('year-round')) {
    return true;
  }

  switch (season) {
    case 'Winter (Oct – Feb)':
      return (
        text.includes('october') ||
        text.includes('november') ||
        text.includes('december') ||
        text.includes('january') ||
        text.includes('february') ||
        text.includes('october – march') ||
        text.includes('september – march') ||
        text.includes('september – april') ||
        text.includes('october – april') ||
        text.includes('october – may') ||
        text.includes('october – june') ||
        text.includes('july – march')
      );
    case 'Spring & Summer (Mar – Jun)':
      return (
        text.includes('march') ||
        text.includes('april') ||
        text.includes('may') ||
        text.includes('june')
      );
    case 'Monsoon (Jul – Sep)':
      return (
        text.includes('july') ||
        text.includes('august') ||
        text.includes('september') ||
        text.includes('march – october') ||
        (!text.includes('october – february') && text.includes('monsoon'))
      );
    case 'Autumn (Sep – Nov)':
      return (
        text.includes('september') ||
        text.includes('october') ||
        text.includes('november') ||
        text.includes('march – october')
      );
    case 'Year-Round':
      return text.includes('year-round');
    default:
      return true;
  }
}

function matchesTransport(tour: TourPackage, transport: TourTransportFilter): boolean {
  if (transport === 'All') return true;
  const text = `${tour.proposedTransportModes.join(' ')} ${tour.localTransportation}`.toLowerCase();

  switch (transport) {
    case 'Road / Private Car':
      return (
        text.includes('sedan') ||
        text.includes('innova') ||
        text.includes('ertiga') ||
        text.includes('tempo traveller') ||
        text.includes('car') ||
        text.includes('suv')
      );
    case 'Rail Connect':
      return (
        text.includes('rail') ||
        text.includes('express') ||
        text.includes('rajdhani') ||
        text.includes('vande bharat') ||
        text.includes('hatia')
      );
    case 'Flight Connect':
      return text.includes('flight') || text.includes('ixr') || text.includes('air');
    case 'Ferry / Safari Vehicle':
      return (
        text.includes('ferry') ||
        text.includes('cruise') ||
        text.includes('gypsy') ||
        text.includes('safari')
      );
    default:
      return true;
  }
}

function sortTours(tours: TourPackage[], sortBy: TourSortOption = 'featured'): TourPackage[] {
  const copy = [...tours];

  switch (sortBy) {
    case 'duration-asc':
      return copy.sort((a, b) => {
        const daysA = a.duration.isFlexible ? 999 : a.duration.days;
        const daysB = b.duration.isFlexible ? 999 : b.duration.days;
        if (daysA !== daysB) return daysA - daysB;
        return a.order - b.order;
      });
    case 'duration-desc':
      return copy.sort((a, b) => {
        const daysA = a.duration.isFlexible ? -1 : a.duration.days;
        const daysB = b.duration.isFlexible ? -1 : b.duration.days;
        if (daysA !== daysB) return daysB - daysA;
        return a.order - b.order;
      });
    case 'name-asc':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'name-desc':
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    case 'featured':
    default:
      return copy.sort((a, b) => a.order - b.order);
  }
}

export function queryTours(filters: TourQueryFilters = {}): TourPackage[] {
  const normalizedSearch = filters.search?.trim().toLowerCase() ?? '';

  const filtered = TOUR_PACKAGES.filter((tour) => {
    if (filters.region && filters.region !== 'All' && tour.region !== filters.region) {
      return false;
    }

    if (filters.macroZone && filters.macroZone !== 'All') {
      if (filters.macroZone === 'All India') {
        if (tour.macroZone !== 'All India') return false;
      } else if (tour.macroZone !== filters.macroZone && tour.macroZone !== 'All India') {
        return false;
      }
    }

    if (filters.state && filters.state !== 'All') {
      const targetState = filters.state.toLowerCase();
      if (targetState === 'all india custom') {
        if (tour.packageType !== 'custom') return false;
      } else {
        const stateMatch =
          tour.state.toLowerCase().includes(targetState) ||
          tour.destinations.some((d) => d.toLowerCase().includes(targetState));
        if (!stateMatch) return false;
      }
    }

    if (
      filters.category &&
      filters.category !== 'All' &&
      !tour.categories.includes(filters.category)
    ) {
      return false;
    }

    if (filters.durationBand && filters.durationBand !== 'all') {
      if (filters.durationBand === 'flexible' && !tour.duration.isFlexible) {
        return false;
      }
      if (
        filters.durationBand === 'short' &&
        (tour.duration.isFlexible || tour.duration.days > 4)
      ) {
        return false;
      }
      if (
        filters.durationBand === 'medium' &&
        (tour.duration.isFlexible || tour.duration.days < 5 || tour.duration.days > 6)
      ) {
        return false;
      }
      if (
        filters.durationBand === 'extended' &&
        (tour.duration.isFlexible || tour.duration.days < 7)
      ) {
        return false;
      }
    }

    if (filters.audience && !matchesAudience(tour, filters.audience)) {
      return false;
    }

    if (filters.season && !matchesSeason(tour, filters.season)) {
      return false;
    }

    if (
      filters.difficulty &&
      filters.difficulty !== 'All' &&
      tour.physicalDifficulty !== filters.difficulty
    ) {
      return false;
    }

    if (filters.transport && !matchesTransport(tour, filters.transport)) {
      return false;
    }

    if (normalizedSearch.length > 0) {
      const searchable = [
        tour.title,
        tour.hindiTitle,
        tour.state,
        tour.region,
        tour.macroZone,
        tour.shortDescription,
        tour.proposedJoiningPoint,
        ...tour.destinations,
        ...tour.tags,
        ...tour.highlights,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(normalizedSearch)) {
        return false;
      }
    }

    return true;
  });

  return sortTours(filtered, filters.sortBy);
}

export function getPopularHomeTours(limit = 6): TourPackage[] {
  const featuredSlugs = [
    'jharkhand-nature-waterfalls',
    'kashi-ayodhya-prayagraj',
    'royal-rajasthan-darshan',
    'darjeeling-gangtok',
    'kerala-gods-own-country',
    'apni-pasand-ka-india-tour',
  ];

  const picked = featuredSlugs
    .map((slug) => getTourBySlug(slug))
    .filter((item): item is TourPackage => Boolean(item));

  return picked.slice(0, limit);
}

export function getRelatedTours(currentSlug: string, limit = 3): TourPackage[] {
  const current = getTourBySlug(currentSlug);
  if (!current) {
    return TOUR_PACKAGES.slice(0, limit);
  }

  const scored = TOUR_PACKAGES.filter((t) => t.slug !== current.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.macroZone === current.macroZone) score += 3;
      if (candidate.region === current.region) score += 2;
      const sharedCats = candidate.categories.filter((c) =>
        current.categories.includes(c)
      ).length;
      score += sharedCats * 2;
      if (candidate.packageType === 'custom') score += 1;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || a.candidate.order - b.candidate.order);

  return scored.slice(0, limit).map((item) => item.candidate);
}

export function getStateDestinationsByZone(
  zone?: 'All' | Exclude<MacroIndiaZone, 'All India'>
): StateDestinationGroup[] {
  if (!zone || zone === 'All') {
    return INDIA_STATE_DESTINATIONS;
  }
  return INDIA_STATE_DESTINATIONS.filter((item) => item.macroZone === zone);
}

export function getLandmarksByFilter(
  landmarkCategory?: 'All' | LandmarkCategory,
  zone?: 'All' | Exclude<MacroIndiaZone, 'All India'>
): DestinationLandmarkItem[] {
  return INDIA_LANDMARKS_ATLAS.filter((item) => {
    if (
      landmarkCategory &&
      landmarkCategory !== 'All' &&
      !item.landmarkCategories.includes(landmarkCategory)
    ) {
      return false;
    }
    if (zone && zone !== 'All' && item.macroZone !== zone) {
      return false;
    }
    return true;
  });
}

export function getMapHubs(): MapHub[] {
  const ranchiTour = getTourBySlug('jharkhand-nature-waterfalls');
  const kashiTour = getTourBySlug('kashi-ayodhya-prayagraj');
  const rajasthanTour = getTourBySlug('royal-rajasthan-darshan');
  const ladakhTour = getTourBySlug('leh-ladakh-adventure');
  const keralaTour = getTourBySlug('kerala-gods-own-country');

  return [
    {
      id: 'hub-ranchi',
      name: 'Ranchi',
      state: 'Jharkhand',
      role: 'Headquarters',
      coordinates: ranchiTour?.confirmedCoordinates ?? { lat: 23.3441, lng: 85.3096 },
      summary:
        'Primary headquarters & departure desk for Jharkhand waterfall trails and All-India departures.',
      tourSlug: ranchiTour?.slug ?? 'jharkhand-nature-waterfalls',
    },
    {
      id: 'hub-varanasi',
      name: 'Varanasi & Ayodhya',
      state: 'Uttar Pradesh',
      role: 'Featured Hub',
      coordinates: kashiTour?.confirmedCoordinates ?? { lat: 25.3176, lng: 82.9739 },
      summary:
        'Sacred Ganga ghat corridor linking Kashi Vishwanath, Prayagraj Sangam, and Ayodhya Dham.',
      tourSlug: kashiTour?.slug ?? 'kashi-ayodhya-prayagraj',
    },
    {
      id: 'hub-udaipur',
      name: 'Jaipur & Udaipur',
      state: 'Rajasthan',
      role: 'Featured Hub',
      coordinates: rajasthanTour?.confirmedCoordinates ?? { lat: 26.9124, lng: 75.7873 },
      summary:
        'Royal Mewar lakes, Kumbhalgarh ramparts, and heritage cities of Western India.',
      tourSlug: rajasthanTour?.slug ?? 'royal-rajasthan-darshan',
    },
    {
      id: 'hub-leh',
      name: 'Leh Ladakh',
      state: 'Ladakh UT',
      role: 'Featured Hub',
      coordinates: ladakhTour?.confirmedCoordinates ?? { lat: 34.1526, lng: 77.5771 },
      summary:
        'High-altitude monasteries, Nubra Valley dunes, and Pangong Tso summer expeditions.',
      tourSlug: ladakhTour?.slug ?? 'leh-ladakh-adventure',
    },
    {
      id: 'hub-alleppey',
      name: 'Kochi & Alleppey',
      state: 'Kerala',
      role: 'Featured Hub',
      coordinates: keralaTour?.confirmedCoordinates ?? { lat: 9.4981, lng: 76.3388 },
      summary:
        'Munnar spice hills, Periyar wildlife valleys, and Vembanad backwater cruises.',
      tourSlug: keralaTour?.slug ?? 'kerala-gods-own-country',
    },
  ];
}

export function getHeroSlides(): readonly HeroSlide[] {
  return HERO_SLIDES;
}

export function getTravelInterests(): readonly TravelInterest[] {
  return TRAVEL_INTERESTS;
}

export function getRegionalShowcases(): readonly RegionalShowcase[] {
  return REGIONAL_DISCOVERY;
}

export function getRanchiDepartures(): readonly RanchiDepartureItem[] {
  return RANCHI_UPCOMING_DEPARTURES;
}

export function getMegaMenuZones(): readonly MegaMenuZone[] {
  return DESTINATION_MEGA_MENU;
}

export function getNavigationItems(): readonly NavItem[] {
  return HEADER_NAV_ITEMS;
}

export async function fetchAllTours(): Promise<ServiceResponse<readonly TourPackage[]>> {
  const tours = getAllTours();
  return Promise.resolve(wrapResponse(tours, tours.length));
}

export async function fetchTours(
  filters: TourQueryFilters = {}
): Promise<ServiceResponse<TourPackage[]>> {
  const tours = queryTours(filters);
  return Promise.resolve(wrapResponse(tours, tours.length));
}

export async function fetchTourBySlug(
  slug: string
): Promise<ServiceResponse<TourPackage | null>> {
  const tour = getTourBySlug(slug) ?? null;
  return Promise.resolve(wrapResponse(tour, tour ? 1 : 0));
}

export class LocalTourCatalogService implements ITourCatalogService {
  fetchAllTours(): Promise<ServiceResponse<readonly TourPackage[]>> {
    return fetchAllTours();
  }

  fetchTours(filters: TourQueryFilters = {}): Promise<ServiceResponse<TourPackage[]>> {
    return fetchTours(filters);
  }

  fetchTourBySlug(slug: string): Promise<ServiceResponse<TourPackage | null>> {
    return fetchTourBySlug(slug);
  }
}

export const tourCatalogService: ITourCatalogService = new LocalTourCatalogService();


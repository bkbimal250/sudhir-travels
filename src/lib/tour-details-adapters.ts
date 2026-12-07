import type {
  HotelOption,
  ItineraryDay,
  MealInclusionStatus,
  RouteStop,
  TourMediaItem,
  TourPackage,
} from '@/types/travel';

export type MatrixMealStatus = 'Included' | 'Not Included' | 'To Be Confirmed';

export interface ResolvedMealBadge {
  status: MatrixMealStatus;
  rawLabel: string;
}

export interface EnrichedItineraryDay {
  dayNumber: number;
  title: string;
  summary: string;
  morningActivities: string;
  afternoonActivities: string;
  eveningActivities: string;
  sightseeingAttractions: string[];
  photograph: TourMediaItem;
  departureLocation: string;
  arrivalLocation: string;
  proposedTransport: string;
  checkInOutInfo: string;
  overnightCity: string;
  hotelCategory: string;
  meals: {
    breakfast: ResolvedMealBadge;
    lunch: ResolvedMealBadge;
    dinner: ResolvedMealBadge;
    planLabel: string;
  };
  includedActivities: string[];
  optionalPaidActivities: string[];
  importantNotes: string;
}

export interface DetailedAccommodationCard {
  id: string;
  tierLabel: string;
  proposedNameOrCategory: string;
  city: string;
  photograph: TourMediaItem;
  roomType: string;
  occupancy: string;
  nightsLabel: string;
  facilities: string[];
  mealPlan: string;
  checkInOutInfo: string;
  alternativeInfo: string;
}

export type GalleryFilterCategory =
  | 'All'
  | 'Spiritual & Heritage'
  | 'Mountains & Nature'
  | 'Coastal & Backwaters'
  | 'Wildlife & Stays';

export interface CategorizedGalleryItem extends TourMediaItem {
  category: Exclude<GalleryFilterCategory, 'All'>;
}

export type RouteSegmentMode = 'air-rail' | 'ferry' | 'overland';

export interface SchematicRouteSegment {
  id: string;
  from: RouteStop;
  to: RouteStop;
  mode: RouteSegmentMode;
  modeLabel: string;
}

export interface EnrichedRouteStop extends RouteStop {
  isReturnLocation: boolean;
  landmarks: string[];
  popupRoleLabel: string;
}

function stripIllustrativeSuffix(value: string): string {
  return value.replace(/\s*\(Illustrative\)\s*/gi, '').trim();
}

export function resolveMealStatus(
  raw: MealInclusionStatus,
  isCustomTour = false
): ResolvedMealBadge {
  if (raw === 'Included (Illustrative)') {
    return {
      status: 'Included',
      rawLabel: isCustomTour ? 'As Chosen' : 'Included (Illustrative)',
    };
  }
  if (raw === 'On Request') {
    return {
      status: 'To Be Confirmed',
      rawLabel: 'To Be Confirmed (On Request)',
    };
  }
  if (raw === 'Self-Arranged') {
    return {
      status: 'Not Included',
      rawLabel: 'Not Included (Self-Arranged)',
    };
  }
  return {
    status: 'Not Included',
    rawLabel: 'Not Included',
  };
}

function pickDayPhoto(
  tour: TourPackage,
  day: ItineraryDay,
  index: number
): TourMediaItem {
  const pool = tour.gallery.length > 0 ? tour.gallery : [tour.featuredImage];
  const haystack = `${day.title} ${day.overnightCity} ${day.sightseeingAttractions.join(' ')}`.toLowerCase();

  const keywordMatch = pool.find((item) => {
    const words = `${item.caption} ${item.location} ${item.alt}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 5);
    return words.some((word) => haystack.includes(word));
  });

  if (keywordMatch && index > 0) {
    return keywordMatch;
  }

  return pool[index % pool.length] ?? tour.featuredImage;
}

function inferDayTransport(tour: TourPackage, day: ItineraryDay): string {
  const text = `${day.title} ${day.summary} ${day.sightseeingAttractions.join(' ')}`.toLowerCase();

  if (text.includes('ferry') || text.includes('havelock') || text.includes('neil island')) {
    return 'Scheduled inter-island cruise ferry & island AC transfer vehicle (proposed)';
  }
  if (text.includes('houseboat')) {
    return 'Private Kerala backwater houseboat cruise + AC road cab for transfers (proposed)';
  }
  if (text.includes('safari') || text.includes('national park') || text.includes('gir')) {
    return 'Regulated open Gypsy / safari zone vehicle + private AC circuit cab (proposed)';
  }
  if (text.includes('return transit') || day.dayNumber === tour.itinerary.length) {
    return `${tour.proposedTransportModes[0] ?? 'Private Transfer Vehicle'} (drop-off segment) · Return rail/flight from ${stripIllustrativeSuffix(tour.returnDropOffPoint)}`;
  }
  if (day.dayNumber === 1) {
    return tour.proposedTransportModes.join(' → ');
  }
  return tour.proposedTransportModes[tour.proposedTransportModes.length - 1] ?? tour.localTransportation;
}

function inferDayCheckInOut(
  tour: TourPackage,
  day: ItineraryDay,
  prevDay?: ItineraryDay
): string {
  if (tour.packageType === 'custom') {
    return 'Custom check-in/out windows aligned with your confirmed flight or train schedule.';
  }

  const currentCity = stripIllustrativeSuffix(day.overnightCity).toLowerCase();
  const prevCity = prevDay ? stripIllustrativeSuffix(prevDay.overnightCity).toLowerCase() : '';
  const isFinalReturn =
    day.dayNumber === tour.itinerary.length ||
    currentCity.includes('return transit');

  if (day.dayNumber === 1) {
    return `Proposed Check-in ~12:00 PM – 02:00 PM at ${stripIllustrativeSuffix(day.overnightCity)} (early arrival subject to room readiness).`;
  }

  if (isFinalReturn) {
    return `Hotel Check-out ~10:00 AM – 11:00 AM before transfer to ${stripIllustrativeSuffix(tour.returnDropOffPoint)}.`;
  }

  if (prevCity && prevCity === currentCity) {
    return `Continuity stay at ${stripIllustrativeSuffix(day.overnightCity)} — no room check-out required today.`;
  }

  return `Morning Check-out ~10:00 AM (${prevCity ? stripIllustrativeSuffix(prevDay!.overnightCity) : 'previous stay'}) · Afternoon Check-in ~01:00 PM – 02:00 PM at ${stripIllustrativeSuffix(day.overnightCity)}.`;
}

function buildDayTimePeriods(
  tour: TourPackage,
  day: ItineraryDay
): {
  morningActivities: string;
  afternoonActivities: string;
  eveningActivities: string;
} {
  const spots = day.sightseeingAttractions;
  const firstSpot = spots[0];
  const secondSpot = spots[1];
  const remainingSpots = spots.slice(2);
  const cleanOvernight = stripIllustrativeSuffix(day.overnightCity);

  const isFirstDay = day.dayNumber === 1 && tour.packageType === 'fixed';
  const isLastDay =
    (day.dayNumber === tour.itinerary.length && tour.packageType === 'fixed') ||
    cleanOvernight.toLowerCase().includes('return transit');

  const morningActivities = isFirstDay
    ? `Receive coordination support upon arrival at ${stripIllustrativeSuffix(tour.proposedJoiningPoint)} (connecting from ${tour.primaryDepartureCity}) and commence transfer towards ${cleanOvernight}.`
    : isLastDay
      ? `Enjoy breakfast, complete hotel check-out, and cover final en-route sights${firstSpot ? ` including ${firstSpot}` : ''}.`
      : `After breakfast, depart cleanly for today's sightseeing highlights${firstSpot ? `, beginning with ${firstSpot}` : ''}.`;

  const afternoonActivities =
    secondSpot || remainingSpots.length > 0
      ? `Continue guided sightseeing covering ${[secondSpot, ...remainingSpots].filter(Boolean).join(', ')} with flexible lunch stopover.`
      : day.summary;

  const eveningActivities = isLastDay
    ? `Drop-off at ${stripIllustrativeSuffix(tour.returnDropOffPoint)} for your onward train or flight back home to ${tour.primaryDepartureCity} / your departure city.`
    : `Arrive at ${cleanOvernight} by evening, check in / unwind at your suggested stay, and enjoy ${day.meals.dinner === 'Included (Illustrative)' ? 'included dinner' : 'local dinner exploration'}.`;

  return {
    morningActivities,
    afternoonActivities,
    eveningActivities,
  };
}

function matchOptionalPaidForDay(
  tour: TourPackage,
  day: ItineraryDay
): string[] {
  const dayText = `${day.title} ${day.summary} ${day.sightseeingAttractions.join(' ')}`.toLowerCase();
  const matched = tour.optionalPaidActivities.filter((activity) => {
    const keywords = activity
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4);
    return keywords.some((kw) => dayText.includes(kw));
  });

  return matched;
}

export function buildEnrichedItinerary(tour: TourPackage): EnrichedItineraryDay[] {
  return tour.itinerary.map((day, idx) => {
    const prevDay = idx > 0 ? tour.itinerary[idx - 1] : undefined;
    const isCustom = tour.packageType === 'custom';
    const isFinalReturn =
      day.dayNumber === tour.itinerary.length ||
      day.overnightCity.toLowerCase().includes('return transit');

    const departureLocation = isCustom
      ? `${tour.primaryDepartureCity} / Custom Joining Hub`
      : idx === 0
        ? `${stripIllustrativeSuffix(tour.proposedJoiningPoint)} (From ${tour.primaryDepartureCity})`
        : stripIllustrativeSuffix(prevDay?.overnightCity ?? tour.proposedJoiningPoint);

    const arrivalLocation = isCustom
      ? stripIllustrativeSuffix(day.overnightCity)
      : isFinalReturn
        ? stripIllustrativeSuffix(tour.returnDropOffPoint)
        : stripIllustrativeSuffix(day.overnightCity);

    const periods = buildDayTimePeriods(tour, day);
    const optionalForDay = matchOptionalPaidForDay(tour, day);

    const includedActivities =
      day.sightseeingAttractions.length > 0
        ? day.sightseeingAttractions.map((spot) =>
            spot.toLowerCase().includes('optional')
              ? `${spot} (transfer/assistance only — activity ticket extra)`
              : `${spot} (scheduled sightseeing stop per route)`
          )
        : ['Route assistance and scheduled local transfers'];

    return {
      dayNumber: day.dayNumber,
      title: day.title,
      summary: day.summary,
      morningActivities: periods.morningActivities,
      afternoonActivities: periods.afternoonActivities,
      eveningActivities: periods.eveningActivities,
      sightseeingAttractions: day.sightseeingAttractions,
      photograph: pickDayPhoto(tour, day, idx),
      departureLocation,
      arrivalLocation,
      proposedTransport: inferDayTransport(tour, day),
      checkInOutInfo: inferDayCheckInOut(tour, day, prevDay),
      overnightCity: day.overnightCity,
      hotelCategory:
        isFinalReturn && tour.packageType === 'fixed'
          ? 'No overnight hotel (Return departure day)'
          : tour.hotelCategory,
      meals: {
        breakfast: resolveMealStatus(day.meals.breakfast, isCustom),
        lunch: resolveMealStatus(day.meals.lunch, isCustom),
        dinner: resolveMealStatus(day.meals.dinner, isCustom),
        planLabel: day.meals.planLabel,
      },
      includedActivities,
      optionalPaidActivities: optionalForDay,
      importantNotes: day.illustrativeNote,
    };
  });
}

function countOvernightCities(tour: TourPackage): Map<string, number> {
  const counts = new Map<string, number>();
  for (const day of tour.itinerary) {
    const clean = stripIllustrativeSuffix(day.overnightCity);
    if (
      clean.toLowerCase().includes('return transit') ||
      clean.toLowerCase().includes('as per custom')
    ) {
      continue;
    }
    counts.set(clean, (counts.get(clean) ?? 0) + 1);
  }
  return counts;
}

function inferHotelFacilities(tour: TourPackage, option: HotelOption): string[] {
  const text = `${tour.title} ${tour.hotelCategory} ${option.tierLabel} ${option.illustrativeName}`.toLowerCase();
  const list = [
    'Clean private en-suite room with fresh linen',
    '24-hour running hot/cold water or geyser provision',
  ];

  if (text.includes('ladakh') || text.includes('char dham') || text.includes('shimla') || text.includes('kashmir') || text.includes('darjeeling')) {
    list.push('Warm blankets / winter room heating support in cold months');
  } else {
    list.push('Air-conditioned accommodation with elevator/ground-floor request option');
  }

  if (text.includes('houseboat')) {
    list.push('Onboard private dining deck and crewed safety assistance');
  } else {
    list.push('In-house dining or pure-vegetarian meal arrangement on request');
  }

  list.push('Travel desk coordination via Ranchi MSR support line');
  return list;
}

export function buildDetailedAccommodations(
  tour: TourPackage
): DetailedAccommodationCard[] {
  const nightMap = countOvernightCities(tour);
  const nightSummary = Array.from(nightMap.entries())
    .map(([city, n]) => `${n}N ${city}`)
    .join(' · ');

  return tour.hotelOptions.map((opt, idx) => {
    const photoPool = tour.gallery.length > 0 ? tour.gallery : [tour.coverImage];
    const photograph = photoPool[(idx + 1) % photoPool.length] ?? tour.coverImage;
    const totalNightsText =
      tour.packageType === 'custom'
        ? 'Flexible Nights (As per custom plan)'
        : nightSummary
          ? `${tour.duration.nights} Nights Total (${nightSummary})`
          : `${tour.duration.nights} Nights (Illustrative Split)`;

    return {
      id: `${tour.id}-hotel-${idx + 1}`,
      tierLabel: opt.tierLabel,
      proposedNameOrCategory: opt.illustrativeName,
      city: opt.location,
      photograph,
      roomType: opt.roomType,
      occupancy: opt.occupancy,
      nightsLabel: totalNightsText,
      facilities: inferHotelFacilities(tour, opt),
      mealPlan: tour.mealsSummary.planOverview,
      checkInOutInfo:
        tour.packageType === 'custom'
          ? 'Aligned to your chosen train/flight schedule; standard 12:00 PM check-in & 10:00 AM check-out applies.'
          : 'Standard Check-in ~12:00 PM – 02:00 PM · Check-out ~10:00 AM – 11:00 AM (subject to property availability).',
      alternativeInfo:
        'Suggested illustrative category only. If unavailable on your departure dates, an equivalent verified property in the same locality is confirmed in writing prior to booking.',
    };
  });
}

function classifyGalleryItem(
  item: TourMediaItem,
  tour: TourPackage
): Exclude<GalleryFilterCategory, 'All'> {
  const text = `${item.caption} ${item.location} ${item.alt}`.toLowerCase();

  if (
    text.includes('temple') ||
    text.includes('ghat') ||
    text.includes('aarti') ||
    text.includes('shrine') ||
    text.includes('fort') ||
    text.includes('palace') ||
    text.includes('heritage') ||
    text.includes('monument') ||
    text.includes('monastery')
  ) {
    return 'Spiritual & Heritage';
  }

  if (
    text.includes('beach') ||
    text.includes('island') ||
    text.includes('coast') ||
    text.includes('backwater') ||
    text.includes('houseboat') ||
    text.includes('resort') ||
    text.includes('hotel') ||
    text.includes('lake')
  ) {
    return 'Coastal & Backwaters';
  }

  if (
    text.includes('wildlife') ||
    text.includes('safari') ||
    text.includes('tiger') ||
    text.includes('forest') ||
    text.includes('camp') ||
    text.includes('stay')
  ) {
    return 'Wildlife & Stays';
  }

  if (tour.categories.includes('Beach & Islands') && text.includes('bay')) {
    return 'Coastal & Backwaters';
  }

  return 'Mountains & Nature';
}

export function buildCategorizedGallery(
  tour: TourPackage
): {
  items: CategorizedGalleryItem[];
  categories: GalleryFilterCategory[];
} {
  const merged = [tour.featuredImage, tour.coverImage, ...tour.gallery];
  const seen = new Set<string>();
  const unique: TourMediaItem[] = [];

  for (const media of merged) {
    const key = `${media.image.src}::${media.caption}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(media);
    }
  }

  const items: CategorizedGalleryItem[] = unique.map((item) => ({
    ...item,
    category: classifyGalleryItem(item, tour),
  }));

  const presentCategories = Array.from(
    new Set(items.map((item) => item.category))
  );

  return {
    items,
    categories: ['All', ...presentCategories],
  };
}

const LONG_HAUL_AIR_RAIL_HUBS = new Set([
  'port blair',
  'leh',
  'srinagar',
  'goa',
  'panaji',
  'kochi',
  'madurai',
  'ahmedabad',
  'pune',
  'mumbai',
  'guwahati',
  'chandigarh',
  'delhi',
  'amritsar',
  'jaipur',
  'haridwar',
  'dehradun',
]);

const WATER_ISLAND_STOPS = new Set([
  'port blair',
  'havelock island',
  'neil island',
  'swaraj dweep',
  'shaheed dweep',
]);

export function buildRouteMapModel(tour: TourPackage): {
  stops: EnrichedRouteStop[];
  segments: SchematicRouteSegment[];
  hasFerryLeg: boolean;
  hasAirRailLeg: boolean;
  hasOverlandLeg: boolean;
} {
  const dropOffClean = stripIllustrativeSuffix(tour.returnDropOffPoint).toLowerCase();

  const stops: EnrichedRouteStop[] = tour.proposedRouteStops.map((stop, idx) => {
    const cityLower = stop.city.toLowerCase();
    const isExplicitDrop = stop.role === 'Drop-off Point';
    const matchesReturnText =
      dropOffClean.includes(cityLower) ||
      (idx === 1 && dropOffClean.includes(cityLower));

    const isReturnLocation =
      tour.packageType === 'fixed' &&
      (isExplicitDrop ||
        (!tour.proposedRouteStops.some((s) => s.role === 'Drop-off Point') &&
          matchesReturnText));

    const relatedAttractions = tour.itinerary
      .filter(
        (day) =>
          day.overnightCity.toLowerCase().includes(cityLower) ||
          day.title.toLowerCase().includes(cityLower) ||
          day.summary.toLowerCase().includes(cityLower)
      )
      .flatMap((day) => day.sightseeingAttractions)
      .slice(0, 3);

    const popupRoleLabel = isReturnLocation
      ? stop.role === 'Joining Point'
        ? 'Joining & Return Transfer Hub'
        : 'Return Drop-off Point'
      : stop.role === 'Departure Hub'
        ? 'Primary Departure HQ (Ranchi)'
        : stop.role;

    return {
      ...stop,
      isReturnLocation,
      landmarks:
        relatedAttractions.length > 0
          ? relatedAttractions
          : stop.role === 'Departure Hub'
            ? ['No.1 Tour & Travels Coordination Desk (Ranchi)']
            : [tour.destinations.find((d) => d.toLowerCase().includes(cityLower)) ?? stop.city],
      popupRoleLabel,
    };
  });

  const segments: SchematicRouteSegment[] = [];
  let hasFerryLeg = false;
  let hasAirRailLeg = false;
  let hasOverlandLeg = false;

  for (let i = 0; i < stops.length - 1; i++) {
    const from = stops[i]!;
    const to = stops[i + 1]!;
    const fromCity = from.city.toLowerCase();
    const toCity = to.city.toLowerCase();

    let mode: RouteSegmentMode = 'overland';
    let modeLabel = 'Illustrative Overland Corridor (Schematic Sequence)';

    if (
      WATER_ISLAND_STOPS.has(fromCity) &&
      WATER_ISLAND_STOPS.has(toCity)
    ) {
      mode = 'ferry';
      modeLabel = 'Proposed Inter-Island Ferry Leg (Schematic Sea Crossing)';
      hasFerryLeg = true;
    } else if (
      tour.packageType === 'custom' ||
      (from.role === 'Departure Hub' && LONG_HAUL_AIR_RAIL_HUBS.has(toCity))
    ) {
      mode = 'air-rail';
      modeLabel =
        toCity === 'port blair'
          ? 'Proposed Flight Connect via Kolkata (Schematic Corridor)'
          : 'Proposed Rail / Flight Connect from Ranchi (Schematic Corridor)';
      hasAirRailLeg = true;
    } else if (from.role === 'Departure Hub') {
      mode = 'air-rail';
      modeLabel = 'Proposed Rail / Highway Connect from Ranchi (Schematic Corridor)';
      hasAirRailLeg = true;
    } else {
      hasOverlandLeg = true;
    }

    segments.push({
      id: `seg-${from.order}-${to.order}`,
      from,
      to,
      mode,
      modeLabel,
    });
  }

  return {
    stops,
    segments,
    hasFerryLeg,
    hasAirRailLeg,
    hasOverlandLeg,
  };
}

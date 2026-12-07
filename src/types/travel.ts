import type { StaticImageData } from 'next/image';

export type IndiaRegion =
  | 'Jharkhand & East'
  | 'North & Himalayas'
  | 'Rajasthan & Heritage'
  | 'Spiritual Heartland'
  | 'South & Backwaters';

export type MacroIndiaZone =
  | 'North India'
  | 'South India'
  | 'East India'
  | 'West India'
  | 'Central India'
  | 'Northeast India'
  | 'All India';

export type TravelStyle =
  | 'Pilgrimage & Spiritual'
  | 'Family Retreat'
  | 'Heritage & Culture'
  | 'Mountains & Adventure'
  | 'Nature & Waterfalls'
  | 'Beach & Islands'
  | 'Wildlife & Safari'
  | 'Custom Domestic Tour';

export type MealInclusionStatus =
  | 'Included (Illustrative)'
  | 'Not Included'
  | 'On Request'
  | 'Self-Arranged';

export type PhysicalDifficulty =
  | 'Easy'
  | 'Easy to Moderate'
  | 'Moderate'
  | 'Moderate to Challenging'
  | 'Customizable';

export type PricingStatus = 'On Request';
export type AvailabilityStatus = 'Subject to Confirmation';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface TourMediaItem {
  id: string;
  image: StaticImageData;
  alt: string;
  caption: string;
  location: string;
}

export interface DayMealPlan {
  breakfast: MealInclusionStatus;
  lunch: MealInclusionStatus;
  dinner: MealInclusionStatus;
  planLabel: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  summary: string;
  sightseeingAttractions: string[];
  overnightCity: string;
  meals: DayMealPlan;
  illustrativeNote: string;
}

export interface HotelOption {
  tierLabel: string;
  illustrativeName: string;
  location: string;
  roomType: string;
  occupancy: string;
  isIllustrative: true;
}

export interface RouteStop {
  order: number;
  city: string;
  state: string;
  role: 'Departure Hub' | 'Joining Point' | 'En-route Stop' | 'Destination Stay' | 'Drop-off Point';
  coordinates: Coordinates;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TourCustomizability {
  supportsFlexibleDestination: boolean;
  supportsFlexibleDuration: boolean;
  supportsFlexibleRoute: boolean;
  supportsFlexibleAccommodation: boolean;
  supportsFlexibleFacilities: boolean;
  selectableMacroZones: MacroIndiaZone[];
  selectableStayCategories: string[];
  selectableTransportOptions: string[];
}

export interface TourPackage {
  id: string;
  order: number;
  slug: string;
  packageType: 'fixed' | 'custom';
  title: string;
  hindiTitle: string;
  shortDescription: string;
  detailedOverview: string;
  state: string;
  region: IndiaRegion;
  macroZone: MacroIndiaZone;
  destinations: string[];
  categories: TravelStyle[];
  tags: string[];
  duration: {
    days: number;
    nights: number;
    label: string;
    isFlexible: boolean;
  };
  primaryDepartureCity: 'Ranchi';
  proposedJoiningPoint: string;
  returnDropOffPoint: string;
  proposedTransportModes: string[];
  featuredImage: TourMediaItem;
  thumbnailImage: TourMediaItem;
  coverImage: TourMediaItem;
  gallery: TourMediaItem[];
  highlights: string[];
  itinerary: ItineraryDay[];
  hotelCategory: string;
  hotelOptions: HotelOption[];
  roomType: string;
  occupancy: string;
  mealsSummary: {
    planOverview: string;
    breakfast: MealInclusionStatus;
    lunch: MealInclusionStatus;
    dinner: MealInclusionStatus;
  };
  includedFacilities: string[];
  excludedFacilities: string[];
  proposedComplimentaryActivities: string[];
  optionalPaidActivities: string[];
  localTransportation: string;
  entryTicketStatus: string;
  travelGuideStatus: string;
  bestTravelSeason: string;
  physicalDifficulty: PhysicalDifficulty;
  suitableAgeGroups: string[];
  familySuitability: string;
  seniorCitizenSuitability: string;
  packingRecommendations: string[];
  importantInstructions: string[];
  proposedRouteStops: RouteStop[];
  confirmedCoordinates: Coordinates;
  faqs: FaqItem[];
  pricingStatus: PricingStatus;
  availabilityStatus: AvailabilityStatus;
  illustrativeDisclaimer: string;
  seo: {
    title: string;
    description: string;
  };
  customizableOptions?: TourCustomizability;
}

export type TourAudienceFit =
  | 'All'
  | 'Family'
  | 'Couple'
  | 'Group'
  | 'Senior-Friendly';

export type TourSeasonFilter =
  | 'All'
  | 'Winter (Oct – Feb)'
  | 'Spring & Summer (Mar – Jun)'
  | 'Monsoon (Jul – Sep)'
  | 'Autumn (Sep – Nov)'
  | 'Year-Round';

export type TourTransportFilter =
  | 'All'
  | 'Road / Private Car'
  | 'Rail Connect'
  | 'Flight Connect'
  | 'Ferry / Safari Vehicle';

export type TourSortOption =
  | 'featured'
  | 'duration-asc'
  | 'duration-desc'
  | 'name-asc'
  | 'name-desc';

export type LandmarkCategory =
  | 'Beaches'
  | 'Temples'
  | 'Forts'
  | 'Monuments'
  | 'Hill Stations'
  | 'Forests'
  | 'Wildlife Parks'
  | 'Historical Landmarks';

export interface DestinationLandmarkItem {
  id: string;
  name: string;
  state: string;
  macroZone: Exclude<MacroIndiaZone, 'All India'>;
  landmarkCategories: LandmarkCategory[];
  summary: string;
  coverageType: 'package' | 'custom-only';
  linkedTourSlugs: string[];
}

export interface StateDestinationGroup {
  state: string;
  slug?: string;
  macroZone: Exclude<MacroIndiaZone, 'All India'>;
  coverageType: 'package' | 'custom-only';
  summary: string;
  keyPlaces: string[];
  linkedTourSlugs: string[];
}

export interface DestinationAttraction {
  name: string;
  location: string;
  summary: string;
}

export interface DestinationTempleItem {
  name: string;
  city: string;
  note: string;
}

export interface DestinationFoodItem {
  dish: string;
  note: string;
}

export interface DestinationGuide {
  id: string;
  slug: string;
  name: string;
  hindiName: string;
  entityType: 'State' | 'Union Territory';
  capitalCity: string;
  macroZone: Exclude<MacroIndiaZone, 'All India'>;
  headline: string;
  heroImage: StaticImageData;
  heroImageAlt: string;
  introduction: string;
  hindiOverview: string;
  majorAttractions: DestinationAttraction[];
  historicalSignificance: string;
  famousTemples: DestinationTempleItem[];
  localCulture: string;
  popularFoods: DestinationFoodItem[];
  recommendedExperiences: string[];
  seasonalGuidance: {
    bestMonths: string;
    summary: string;
  };
  accommodationInfo: string;
  linkedTourSlugs: string[];
  defaultEnquiryRegion: IndiaRegion;
}

export interface TourCategoryPageConfig {
  slug: string;
  title: string;
  hindiTitle: string;
  eyebrow: string;
  description: string;
  hindiSummary: string;
  heroImage: StaticImageData;
  heroImageAlt: string;
  travelStyle?: TravelStyle;
  matchTags?: string[];
  explicitSlugs?: string[];
  ranchiPlanningNote: string;
  planningChecklist: string[];
  faqs: FaqItem[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface TourQueryFilters {
  region?: 'All' | IndiaRegion;
  macroZone?: 'All' | MacroIndiaZone;
  state?: 'All' | string;
  category?: 'All' | TravelStyle;
  durationBand?: 'all' | 'short' | 'medium' | 'extended' | 'flexible';
  audience?: TourAudienceFit;
  season?: TourSeasonFilter;
  difficulty?: 'All' | PhysicalDifficulty;
  transport?: TourTransportFilter;
  search?: string;
  sortBy?: TourSortOption;
}

export interface ServiceResponse<T> {
  data: T;
  meta: {
    total: number;
    source: 'local-catalog';
    pricingPolicy: PricingStatus;
    availabilityPolicy: AvailabilityStatus;
    illustrativeNotice: string;
  };
}

export interface MapHub {
  id: string;
  name: string;
  state: string;
  role: 'Headquarters' | 'Featured Hub';
  coordinates: Coordinates;
  summary: string;
  tourSlug?: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface MegaMenuDestination {
  name: string;
  state: string;
  tourTitle: string;
  tourSlug: string;
  region: IndiaRegion;
}

export interface MegaMenuZone {
  zone: Exclude<MacroIndiaZone, 'All India'>;
  hindiZone: string;
  summary: string;
  destinations: MegaMenuDestination[];
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  hindiSubtitle: string;
  description: string;
  locationLabel: string;
  tourTitle: string;
  tourSlug: string;
  region: IndiaRegion;
  image: StaticImageData;
  imageAlt: string;
}

export interface TravelInterest {
  id: string;
  title: string;
  hindiTitle: string;
  description: string;
  samplePlaces: string;
  category: TravelStyle;
  region: IndiaRegion;
  image: StaticImageData;
  imageAlt: string;
}

export interface RegionalShowcase {
  zone: Exclude<MacroIndiaZone, 'All India'>;
  hindiZone: string;
  headline: string;
  keyStates: string;
  signatureTourTitle: string;
  signatureTourSlug: string;
  region: IndiaRegion;
  bestWindow: string;
  image: StaticImageData;
  imageAlt: string;
}

export interface RanchiDepartureItem {
  id: string;
  title: string;
  tourSlug: string;
  routeLine: string;
  duration: string;
  departureSchedule: string;
  region: IndiaRegion;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  category: string;
  image: StaticImageData;
  alt: string;
}

export interface EnquiryFormValues {
  fullName: string;
  phone: string;
  email?: string;
  departureCity: string;
  destinationRegion: IndiaRegion;
  preferredCircuit: string;
  travelMonth: string;
  travellers: number;
  notes?: string;
}

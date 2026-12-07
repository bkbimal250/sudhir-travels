import { INDIA_DESTINATION_GUIDES } from '@/data/destinations';
import { ILLUSTRATIVE_TOUR_DISCLAIMER } from '@/data/tours/media';
import type { IDestinationCatalogService } from '@/services/contracts';
import { getCustomDestinationWhatsAppUrl } from '@/services/tour-service';
import type { DestinationGuide, MacroIndiaZone, ServiceResponse } from '@/types/travel';

export function getAllDestinationGuides(): readonly DestinationGuide[] {
  return INDIA_DESTINATION_GUIDES;
}

export function getDestinationGuideBySlug(slug: string): DestinationGuide | undefined {
  return INDIA_DESTINATION_GUIDES.find((dest) => dest.slug === slug);
}

export function getDestinationGuidesByZone(
  zone?: 'All' | Exclude<MacroIndiaZone, 'All India'>
): DestinationGuide[] {
  if (!zone || zone === 'All') {
    return INDIA_DESTINATION_GUIDES;
  }
  return INDIA_DESTINATION_GUIDES.filter((dest) => dest.macroZone === zone);
}

export function getRelatedDestinationGuides(
  currentSlug: string,
  limit = 4
): DestinationGuide[] {
  const current = getDestinationGuideBySlug(currentSlug);
  if (!current) {
    return INDIA_DESTINATION_GUIDES.slice(0, limit);
  }
  const sameZone = INDIA_DESTINATION_GUIDES.filter(
    (item) => item.slug !== current.slug && item.macroZone === current.macroZone
  );
  if (sameZone.length >= limit) {
    return sameZone.slice(0, limit);
  }
  const others = INDIA_DESTINATION_GUIDES.filter(
    (item) => item.slug !== current.slug && item.macroZone !== current.macroZone
  );
  return [...sameZone, ...others].slice(0, limit);
}

export function getDestinationGuideWhatsAppUrl(dest: DestinationGuide): string {
  return getCustomDestinationWhatsAppUrl(`${dest.name} (${dest.entityType})`, dest.name);
}

function wrapDestinationResponse<T>(data: T, total: number): ServiceResponse<T> {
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

export async function fetchAllDestinations(): Promise<
  ServiceResponse<readonly DestinationGuide[]>
> {
  const destinations = getAllDestinationGuides();
  return Promise.resolve(wrapDestinationResponse(destinations, destinations.length));
}

export async function fetchDestinationsByZone(
  zone?: 'All' | Exclude<MacroIndiaZone, 'All India'>
): Promise<ServiceResponse<DestinationGuide[]>> {
  const destinations = getDestinationGuidesByZone(zone);
  return Promise.resolve(wrapDestinationResponse(destinations, destinations.length));
}

export async function fetchDestinationBySlug(
  slug: string
): Promise<ServiceResponse<DestinationGuide | null>> {
  const destination = getDestinationGuideBySlug(slug) ?? null;
  return Promise.resolve(wrapDestinationResponse(destination, destination ? 1 : 0));
}

export class LocalDestinationCatalogService implements IDestinationCatalogService {
  fetchAllDestinations(): Promise<ServiceResponse<readonly DestinationGuide[]>> {
    return fetchAllDestinations();
  }

  fetchDestinationsByZone(
    zone?: 'All' | Exclude<MacroIndiaZone, 'All India'>
  ): Promise<ServiceResponse<DestinationGuide[]>> {
    return fetchDestinationsByZone(zone);
  }

  fetchDestinationBySlug(slug: string): Promise<ServiceResponse<DestinationGuide | null>> {
    return fetchDestinationBySlug(slug);
  }
}

export const destinationCatalogService: IDestinationCatalogService =
  new LocalDestinationCatalogService();


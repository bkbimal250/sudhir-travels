import { EAST_INDIA_DESTINATIONS } from '@/data/destinations/east';
import { NORTH_INDIA_DESTINATIONS } from '@/data/destinations/north';
import { NORTHEAST_INDIA_DESTINATIONS } from '@/data/destinations/northeast';
import { SOUTH_INDIA_DESTINATIONS } from '@/data/destinations/south';
import { WEST_CENTRAL_DESTINATIONS } from '@/data/destinations/west-central';
import type { DestinationGuide } from '@/types/travel';

/**
 * Separate, scalable destination guide catalog covering all
 * 28 Indian States + 8 Union Territories (36 total records).
 * Kept strictly independent from the fixed 20 TourPackage records.
 */
export const INDIA_DESTINATION_GUIDES: DestinationGuide[] = [
  ...EAST_INDIA_DESTINATIONS,
  ...NORTH_INDIA_DESTINATIONS,
  ...WEST_CENTRAL_DESTINATIONS,
  ...SOUTH_INDIA_DESTINATIONS,
  ...NORTHEAST_INDIA_DESTINATIONS,
];

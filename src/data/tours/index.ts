import { NORTH_SPIRITUAL_TOURS } from '@/data/tours/north-spiritual';
import { WEST_CENTRAL_SOUTH_TOURS } from '@/data/tours/west-central-south';
import { EAST_CUSTOM_TOURS } from '@/data/tours/east-custom';
import type { TourPackage } from '@/types/travel';

/**
 * Exactly 20 curated domestic India tour package records ordered 1..20.
 */
export const TOUR_PACKAGES: readonly TourPackage[] = [
  ...NORTH_SPIRITUAL_TOURS,
  ...WEST_CENTRAL_SOUTH_TOURS,
  ...EAST_CUSTOM_TOURS,
].sort((a, b) => a.order - b.order);

if (TOUR_PACKAGES.length !== 20) {
  throw new Error(`Expected exactly 20 tour packages, received ${TOUR_PACKAGES.length}`);
}

export { TOUR_ASSETS } from '@/data/tours/media';

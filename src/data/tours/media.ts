import type { StaticImageData } from 'next/image';
import heroIndiaImg from '@/assets/images/hero_incredible_india_1796634936686.jpg';
import heroDarjeelingImg from '@/assets/images/hero_darjeeling_hills_1796635242280.jpg';
import heroHampiImg from '@/assets/images/hero_hampi_heritage_1796635243717.jpg';
import jharkhandFallsImg from '@/assets/images/dest_jharkhand_falls_1796634937453.jpg';
import ladakhMonasteryImg from '@/assets/images/dest_himalayas_ladakh_1796634937751.jpg';
import keralaBackwatersImg from '@/assets/images/dest_kerala_backwaters_1796634937641.jpg';
import varanasiGhatsImg from '@/assets/images/dest_varanasi_ghats_1796634938017.jpg';
import jaipurAmerImg from '@/assets/images/dest_jaipur_amer_1796635243564.jpg';
import meghalayaRiverImg from '@/assets/images/dest_meghalaya_northeast_1796635244612.jpg';
import andamanCoastImg from '@/assets/images/dest_goa_andaman_coast_1796635245171.jpg';
import corbettWildlifeImg from '@/assets/images/dest_corbett_wildlife_1796635244260.jpg';
import type { TourMediaItem } from '@/types/travel';

export const TOUR_ASSETS = {
  udaipurLake: heroIndiaImg,
  darjeelingHills: heroDarjeelingImg,
  hampiHeritage: heroHampiImg,
  heroIndia: heroIndiaImg,
  heroDarjeeling: heroDarjeelingImg,
  heroHampi: heroHampiImg,
  jharkhandFalls: jharkhandFallsImg,
  ladakhMonastery: ladakhMonasteryImg,
  keralaBackwaters: keralaBackwatersImg,
  varanasiGhats: varanasiGhatsImg,
  jaipurAmer: jaipurAmerImg,
  meghalayaRiver: meghalayaRiverImg,
  andamanCoast: andamanCoastImg,
  corbettWildlife: corbettWildlifeImg,
} as const;

export function makeMediaItem(
  id: string,
  image: StaticImageData,
  alt: string,
  caption: string,
  location: string
): TourMediaItem {
  return { id, image, alt, caption, location };
}

export function buildTourGallery(
  slug: string,
  items: Array<{
    image: StaticImageData;
    alt: string;
    caption: string;
    location: string;
  }>
): TourMediaItem[] {
  return items.map((item, idx) => ({
    id: `${slug}-gal-${idx + 1}`,
    image: item.image,
    alt: item.alt,
    caption: item.caption,
    location: item.location,
  }));
}

export const ILLUSTRATIVE_TOUR_DISCLAIMER =
  'Illustrative itinerary: hotel names, vehicle schedules, meal plans, and route timings remain subject to availability and written confirmation by No.1 Tour & Travels (MSR Management).';

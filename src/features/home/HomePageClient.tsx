'use client';

import * as React from 'react';
import type { IndiaRegion, TravelStyle } from '@/types/travel';
import { EnquiryDrawer } from '@/features/enquiry/EnquiryDrawer';
import { HeroCarouselSection } from '@/features/home/HeroCarouselSection';
import {
  TravelDiscoveryPanel,
  type DiscoverySearchCriteria,
} from '@/features/home/TravelDiscoveryPanel';
import {
  PopularPackagesSection,
  RegionalDiscoverySection,
  TravelInterestsSection,
} from '@/features/home/DiscoveryShowcaseSections';
import {
  HeritageSection,
  LandscapesSection,
  PilgrimageSection,
} from '@/features/home/ThemeCollectionsSections';
import {
  EnquiryProcessSection,
  FeaturedEditorialSection,
  RanchiDeparturesSection,
  WhyChooseSection,
} from '@/features/home/RanchiAndEditorialSections';
import {
  ContactEnquirySection,
  CustomToursSection,
  FaqSection,
  InspirationGallerySection,
} from '@/features/home/GalleryCustomFaqSections';
import { IndiaMapSection } from '@/features/map/IndiaMapSection';

const INITIAL_CRITERIA: DiscoverySearchCriteria = {
  region: 'All',
  category: 'All',
  travelMonth: 'Any Month',
  durationBand: 'all',
  travellers: 2,
};

export function HomePageClient() {
  const [criteria, setCriteria] = React.useState<DiscoverySearchCriteria>(INITIAL_CRITERIA);
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);
  const [drawerCircuit, setDrawerCircuit] = React.useState<string | undefined>(undefined);
  const [drawerRegion, setDrawerRegion] = React.useState<IndiaRegion | undefined>(undefined);

  const handlePlanTrip = React.useCallback(
    (circuitTitle?: string, region?: IndiaRegion) => {
      setDrawerCircuit(circuitTitle);
      setDrawerRegion(region);
      setEnquiryOpen(true);
    },
    []
  );

  const scrollToPackages = React.useCallback(() => {
    const target = document.getElementById('popular-tours');
    if (target) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  const handleInterestSelect = React.useCallback(
    (region: IndiaRegion, category: TravelStyle) => {
      setCriteria((prev) => ({
        ...prev,
        region: 'All',
        category,
        durationBand: 'all',
      }));
      scrollToPackages();
      void region;
    },
    [scrollToPackages]
  );

  return (
    <>
      {/* 1 & 2. Full-Width Hero & Carousel */}
      <HeroCarouselSection onPlanTrip={handlePlanTrip} />

      {/* 3. Travel Discovery Search Panel */}
      <TravelDiscoveryPanel
        criteria={criteria}
        onChange={setCriteria}
        onSearchSubmit={scrollToPackages}
      />

      {/* 4. Explore India by Travel Interest */}
      <TravelInterestsSection onSelectInterestFilter={handleInterestSelect} />

      {/* 5. Popular Tour Packages */}
      <PopularPackagesSection
        criteria={criteria}
        onResetCriteria={() => setCriteria(INITIAL_CRITERIA)}
        onPlanTrip={handlePlanTrip}
      />

      {/* 6. Discover India by Region */}
      <RegionalDiscoverySection onPlanTrip={handlePlanTrip} />

      {/* 7. Spiritual and Pilgrimage Journeys */}
      <PilgrimageSection onPlanTrip={handlePlanTrip} />

      {/* 8. Historical Places and Indian Heritage */}
      <HeritageSection onPlanTrip={handlePlanTrip} />

      {/* 9. Hill Stations, Beaches, Wildlife and Adventure */}
      <LandscapesSection onPlanTrip={handlePlanTrip} />

      {/* 10. Upcoming Journeys from Ranchi — Dates on Request */}
      <RanchiDeparturesSection onPlanTrip={handlePlanTrip} />

      {/* 11. Featured Destination Editorial Sections + Interactive India Route Map */}
      <FeaturedEditorialSection onPlanTrip={handlePlanTrip} />
      <IndiaMapSection />

      {/* 12. Why Choose No.1 Tour & Travels */}
      <WhyChooseSection />

      {/* 13. Step-by-Step Travel Enquiry Process */}
      <EnquiryProcessSection onPlanTrip={handlePlanTrip} />

      {/* 14. Travel Inspiration Image Gallery */}
      <InspirationGallerySection />

      {/* 15. Customized Tour Promotional Section */}
      <CustomToursSection onPlanTrip={handlePlanTrip} />

      {/* 16. Frequently Asked Questions */}
      <FaqSection />

      {/* 17. Contact and Enquiry Section */}
      <ContactEnquirySection />

      <EnquiryDrawer
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        defaultCircuit={drawerCircuit}
        defaultRegion={drawerRegion}
      />
    </>
  );
}

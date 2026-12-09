import { BRAND } from '@/data/brand';
import type { DestinationGuide, TourPackage } from '@/types/travel';

export function getSiteUrl(): string {
  const raw =
    process.env.APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'http://127.0.0.1:3000';
  return raw.replace(/\/+$/, '');
}

export function buildAbsoluteUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}

export function truncateMetaDescription(text: string, maxLength = 156): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;
  const sliced = cleaned.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const safeSlice = lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced;
  return `${safeSlice.replace(/[.,;:\-–—]+$/, '')}…`;
}

export function buildTravelAgencySchema() {
  const siteUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': `${siteUrl}/#travel-agency`,
    name: BRAND.name,
    alternateName: 'No.1 Tour and Travels Ranchi',
    description:
      'All-India domestic tour operator headquartered in Ranchi, Jharkhand under MSR management. Curating Char Dham Yatra, Rajasthan heritage tours, Kashmir holidays, spiritual pilgrimages, and customized Indian packages.',
    url: siteUrl,
    logo: buildAbsoluteUrl('/assets/aistudio/No.1_India_Tour___Travels_Logo_21e9cae7.png'),
    telephone: BRAND.contact.phoneRaw,
    slogan: BRAND.tagline,
    knowsAbout: [
      'Domestic tour packages from Ranchi',
      'Jharkhand tour operators',
      'Char Dham Yatra from Ranchi',
      'Rajasthan heritage tours',
      'Kashmir holiday packages',
      'Spiritual tourism in India',
      'Customized Indian holiday packages',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: BRAND.headquarters.city,
      addressRegion: BRAND.headquarters.state,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BRAND.headquarters.coordinates.lat,
      longitude: BRAND.headquarters.coordinates.lng,
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:00',
        closes: '21:00',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BRAND.contact.phoneRaw,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export function buildTouristTripSchema(tour: TourPackage) {
  const siteUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.title,
    alternateName: tour.hindiTitle,
    description: tour.seo.description,
    url: buildAbsoluteUrl(`/tours/${tour.slug}`),
    image: buildAbsoluteUrl(tour.featuredImage.image.src),
    touristType: tour.categories,
    provider: {
      '@type': 'TravelAgency',
      '@id': `${siteUrl}/#travel-agency`,
      name: BRAND.name,
      url: siteUrl,
      telephone: BRAND.contact.phoneRaw,
      address: {
        '@type': 'PostalAddress',
        addressLocality: BRAND.headquarters.city,
        addressRegion: BRAND.headquarters.state,
        addressCountry: 'IN',
      },
    },
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((day, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `Day ${day.dayNumber}: ${day.title}`,
        description: day.summary,
      })),
    },
  };
}

export function buildDestinationSchema(destination: DestinationGuide) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: destination.name,
    alternateName: destination.hindiName,
    description: truncateMetaDescription(destination.introduction, 240),
    url: buildAbsoluteUrl(`/destinations/${destination.slug}`),
    image: buildAbsoluteUrl(destination.heroImage.src),
    touristType: ['Domestic Indian Tourism', destination.macroZone],
    containedInPlace: {
      '@type': 'Country',
      name: 'India',
    },
    includesAttraction: destination.majorAttractions.map((attr) => ({
      '@type': 'TouristAttraction',
      name: attr.name,
      description: attr.summary,
    })),
  };
}

export function buildFaqPageSchema(
  faqs: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}


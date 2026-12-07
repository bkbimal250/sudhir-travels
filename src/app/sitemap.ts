import type { MetadataRoute } from 'next';
import { TOUR_CATEGORY_CONFIGS } from '@/data/categories';
import { getSiteUrl } from '@/lib/seo';
import { getAllDestinationGuides } from '@/services/destination-service';
import { getAllTours } from '@/services/tour-service';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/explore-india`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/tours`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/destinations`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/custom-tour`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${siteUrl}/enquiry`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${siteUrl}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/gallery`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${siteUrl}/faqs`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${siteUrl}/booking-terms`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${siteUrl}/privacy-policy`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${siteUrl}/cancellation-policy`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = TOUR_CATEGORY_CONFIGS.map((cat) => ({
    url: `${siteUrl}/${cat.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const tourRoutes: MetadataRoute.Sitemap = getAllTours().map((tour) => ({
    url: `${siteUrl}/tours/${tour.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const destinationRoutes: MetadataRoute.Sitemap = getAllDestinationGuides().map((dest) => ({
    url: `${siteUrl}/destinations/${dest.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...tourRoutes, ...destinationRoutes];
}

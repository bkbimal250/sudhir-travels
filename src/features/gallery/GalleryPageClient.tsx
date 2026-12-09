'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronRight, Compass, Expand, MessageCircle } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { INSPIRATION_GALLERY } from '@/data/homepage';
import { cn } from '@/lib/cn';
import { getAllTours } from '@/services/tour-service';
import type { StaticImageData } from 'next/image';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { LazyLightbox } from '@/components/shared/LazyLightbox';
import { SafeImage } from '@/components/shared/SafeImage';

type GalleryTheme =
  | 'All'
  | 'Heritage & Forts'
  | 'Pilgrimage & Ghats'
  | 'Himalayas & Hills'
  | 'Nature & Forests'
  | 'Beaches & Coasts';

interface CuratedPhotoItem {
  id: string;
  image: StaticImageData;
  alt: string;
  title: string;
  location: string;
  theme: Exclude<GalleryTheme, 'All'>;
  tourSlug?: string;
}

const GALLERY_THEMES: GalleryTheme[] = [
  'All',
  'Pilgrimage & Ghats',
  'Heritage & Forts',
  'Himalayas & Hills',
  'Nature & Forests',
  'Beaches & Coasts',
];

function classifyTheme(text: string): Exclude<GalleryTheme, 'All'> {
  const lower = text.toLowerCase();
  if (
    lower.includes('ghat') ||
    lower.includes('temple') ||
    lower.includes('dham') ||
    lower.includes('spiritual') ||
    lower.includes('kashi') ||
    lower.includes('puri') ||
    lower.includes('jyotirlinga') ||
    lower.includes('rishikesh')
  ) {
    return 'Pilgrimage & Ghats';
  }
  if (
    lower.includes('fort') ||
    lower.includes('palace') ||
    lower.includes('heritage') ||
    lower.includes('taj') ||
    lower.includes('jaipur') ||
    lower.includes('udaipur') ||
    lower.includes('hampi')
  ) {
    return 'Heritage & Forts';
  }
  if (
    lower.includes('darjeeling') ||
    lower.includes('ladakh') ||
    lower.includes('kashmir') ||
    lower.includes('shimla') ||
    lower.includes('manali') ||
    lower.includes('himalaya') ||
    lower.includes('hill')
  ) {
    return 'Himalayas & Hills';
  }
  if (
    lower.includes('goa') ||
    lower.includes('andaman') ||
    lower.includes('beach') ||
    lower.includes('kerala') ||
    lower.includes('coast')
  ) {
    return 'Beaches & Coasts';
  }
  return 'Nature & Forests';
}

export function GalleryPageClient() {
  const [selectedTheme, setSelectedTheme] = React.useState<GalleryTheme>('All');
  const [lightboxIdx, setLightboxIdx] = React.useState(-1);

  const photos = React.useMemo(() => {
    const map = new Map<string, CuratedPhotoItem>();

    for (const heroPhoto of INSPIRATION_GALLERY) {
      map.set(`${heroPhoto.title}-${heroPhoto.location}`, {
        id: heroPhoto.id,
        image: heroPhoto.image,
        alt: heroPhoto.alt,
        title: heroPhoto.title,
        location: heroPhoto.location,
        theme: classifyTheme(`${heroPhoto.category} ${heroPhoto.title} ${heroPhoto.location}`),
      });
    }

    for (const tour of getAllTours()) {
      for (const item of tour.gallery) {
        const key = `${item.caption}-${item.location}`;
        if (!map.has(key)) {
          map.set(key, {
            id: item.id,
            image: item.image,
            alt: item.alt,
            title: item.caption,
            location: item.location,
            theme: classifyTheme(`${tour.categories.join(' ')} ${item.caption} ${item.location}`),
            tourSlug: tour.slug,
          });
        }
      }
    }

    return Array.from(map.values()).slice(0, 24);
  }, []);

  const visiblePhotos = React.useMemo(() => {
    if (selectedTheme === 'All') return photos;
    return photos.filter((p) => p.theme === selectedTheme);
  }, [photos, selectedTheme]);

  const slides = React.useMemo(
    () =>
      visiblePhotos.map((item) => ({
        src: item.image.src,
        alt: item.alt,
        title: item.title,
        description: `${item.location} · ${item.theme}`,
      })),
    [visiblePhotos]
  );

  return (
    <Section spacing="default" surface="canvas">
      <Container className="space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-foreground hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="font-medium text-foreground">Photo Gallery</li>
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border pb-6">
          <div className="max-w-3xl space-y-2">
            <Heading variant="eyebrow" as="p">
              Domestic India Visual Archive
            </Heading>
            <Heading variant="h1" as="h1">
              Incredible India Photo Gallery
            </Heading>
            <p className="font-devanagari text-sm sm:text-base font-medium text-heritage-terracotta">
              भारत के पावन घाट, राजसी क़िले, पर्वतीय वादियाँ, वन्यजीव एवं समुद्री तटों की झलक।
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Inspect scenes from across India curated by {BRAND.name}. Select any theme filter or
              click a photograph for full-screen inspection.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button asChild variant="outline" size="sm">
              <Link href="/tours">Browse 20 Tours</Link>
            </Button>
            <Button asChild variant="primary" size="sm">
              <Link href="/custom-tour">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Plan Custom Tour
              </Link>
            </Button>
          </div>
        </div>

        {/* Theme Filters */}
        <div
          role="group"
          aria-label="Filter gallery scenes by travel theme"
          className="flex flex-wrap items-center gap-2"
        >
          {GALLERY_THEMES.map((theme) => {
            const active = selectedTheme === theme;
            return (
              <button
                key={theme}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedTheme(theme)}
                className={cn(
                  'rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:bg-surface'
                )}
              >
                {theme}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group overflow-hidden rounded-lg border border-border bg-card shadow-xs hover:border-primary/45 transition-colors flex flex-col justify-between"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(index)}
                aria-label={`Inspect ${photo.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-muted text-left cursor-pointer"
              >
                <SafeImage
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
                />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-navy/80 text-white">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                  <p className="text-[11px] font-medium text-heritage-gold">{photo.theme}</p>
                  <p className="font-sans text-sm font-bold truncate">{photo.title}</p>
                </div>
              </button>

              <div className="flex items-center justify-between gap-2 px-4 py-3 text-xs">
                <span className="text-muted-foreground truncate">{photo.location}</span>
                {photo.tourSlug ? (
                  <Link
                    href={`/tours/${photo.tourSlug}`}
                    className="font-semibold text-primary hover:underline shrink-0"
                  >
                    View Tour →
                  </Link>
                ) : (
                  <a
                    href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline shrink-0"
                  >
                    <MessageCircle className="h-3 w-3" aria-hidden="true" />
                    Enquire
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>

      <LazyLightbox
        open={lightboxIdx >= 0}
        close={() => setLightboxIdx(-1)}
        index={lightboxIdx}
        slides={slides}
      />
    </Section>
  );
}

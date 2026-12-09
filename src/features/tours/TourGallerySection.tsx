'use client';

import * as React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  buildCategorizedGallery,
  type GalleryFilterCategory,
} from '@/lib/tour-details-adapters';
import type { TourPackage } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { LazyLightbox } from '@/components/shared/LazyLightbox';
import { SafeImage } from '@/components/shared/SafeImage';

interface TourGallerySectionProps {
  tour: TourPackage;
}

export function TourGallerySection({ tour }: TourGallerySectionProps) {
  const { items, categories } = React.useMemo(
    () => buildCategorizedGallery(tour),
    [tour]
  );

  const [selectedCategory, setSelectedCategory] =
    React.useState<GalleryFilterCategory>('All');
  const [lightboxIdx, setLightboxIdx] = React.useState(-1);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [mobileSnap, setMobileSnap] = React.useState(0);

  const visiblePhotos = React.useMemo(() => {
    if (selectedCategory === 'All') return items;
    return items.filter((photo) => photo.category === selectedCategory);
  }, [items, selectedCategory]);

  const lightboxSlides = React.useMemo(
    () =>
      visiblePhotos.map((item) => ({
        src: item.image.src,
        alt: item.alt,
        title: item.caption,
        description: `${tour.title} · ${item.location} · ${item.category}`,
      })),
    [visiblePhotos, tour.title]
  );

  React.useEffect(() => {
    setMobileSnap(0);
    emblaApi?.scrollTo(0);
  }, [selectedCategory, emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setMobileSnap(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  return (
    <section
      id="gallery"
      className="scroll-mt-32 lg:scroll-mt-40 space-y-5 border-t border-border pt-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <Heading variant="eyebrow" as="p">
            Destination Photographs
          </Heading>
          <Heading variant="h2" as="h2">
            Photo Gallery ({visiblePhotos.length}{' '}
            {visiblePhotos.length === 1 ? 'Photograph' : 'Photographs'})
          </Heading>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setLightboxIdx(0)}
          disabled={visiblePhotos.length === 0}
        >
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          Open Fullscreen Lightbox
        </Button>
      </div>

      {/* Category Filters */}
      {categories.length > 2 && (
        <div
          role="group"
          aria-label="Filter destination photos by category"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All'
                ? items.length
                : items.filter((i) => i.category === category).length;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'inline-flex h-8 items-center gap-1.5 rounded-sm border px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:bg-surface'
                )}
              >
                <span>{category}</span>
                <span className="opacity-75 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Desktop & Tablet Thumbnail Grid */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visiblePhotos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            aria-label={`Inspect ${photo.caption}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-muted text-left cursor-pointer"
          >
            <SafeImage
              src={photo.image}
              alt={photo.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              fallbackTitle={photo.caption}
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 text-white space-y-0.5">
              <p className="text-[10px] font-medium uppercase tracking-wider text-heritage-gold">
                {photo.category}
              </p>
              <p className="text-xs font-medium leading-tight truncate">
                {photo.caption}
              </p>
              <p className="text-[11px] text-white/80 truncate">
                {photo.location}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Mobile Swipe Gallery */}
      <div className="sm:hidden overflow-hidden rounded-lg border border-border bg-muted">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {visiblePhotos.map((photo, idx) => (
              <div
                key={photo.id}
                className="relative flex-[0_0_100%] aspect-[4/3] bg-muted"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Inspect photo ${idx + 1}: ${photo.caption}`}
                  className="relative h-full w-full text-left cursor-pointer"
                >
                  <SafeImage
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    sizes="100vw"
                    fallbackTitle={photo.caption}
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white space-y-0.5">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-heritage-gold">
                      {photo.category} · {photo.location}
                    </p>
                    <p className="text-xs font-semibold truncate">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border bg-card px-3 py-2 text-xs">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            className="inline-flex h-8 items-center gap-1 font-medium text-foreground cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Prev
          </button>
          <span className="text-muted-foreground tabular-nums">
            {mobileSnap + 1} / {visiblePhotos.length}
          </span>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            className="inline-flex h-8 items-center gap-1 font-medium text-foreground cursor-pointer"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox with Captions & Counter */}
      <LazyLightbox
        open={lightboxIdx >= 0}
        close={() => setLightboxIdx(-1)}
        index={lightboxIdx}
        slides={lightboxSlides}
      />
    </section>
  );
}

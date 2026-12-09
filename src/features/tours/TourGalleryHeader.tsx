'use client';

import * as React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Expand, Images } from 'lucide-react';
import type { TourMediaItem } from '@/types/travel';
import { LazyLightbox } from '@/components/shared/LazyLightbox';
import { SafeImage } from '@/components/shared/SafeImage';

interface TourGalleryHeaderProps {
  primaryImage: TourMediaItem;
  gallery: TourMediaItem[];
  tourTitle: string;
}

export function TourGalleryHeader({
  primaryImage,
  gallery,
  tourTitle,
}: TourGalleryHeaderProps) {
  const [lightboxIndex, setLightboxIndex] = React.useState(-1);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [mobileIndex, setMobileIndex] = React.useState(0);

  // Deduplicate primaryImage + gallery into ordered full photo list for lightbox & mobile swipe
  const allPhotos = React.useMemo(() => {
    const seen = new Set<string>();
    const combined: TourMediaItem[] = [];
    for (const item of [primaryImage, ...gallery]) {
      if (!seen.has(item.image.src)) {
        seen.add(item.image.src);
        combined.push(item);
      } else if (combined.length < 7 && !seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    return gallery.length >= 6 ? gallery : combined;
  }, [primaryImage, gallery]);

  const supportingThumbnails = React.useMemo(() => {
    const filtered = allPhotos.filter((item) => item.id !== primaryImage.id);
    if (filtered.length >= 4) return filtered.slice(0, 4);
    return allPhotos.slice(0, 4);
  }, [allPhotos, primaryImage.id]);

  const lightboxSlides = React.useMemo(
    () =>
      allPhotos.map((item) => ({
        src: item.image.src,
        alt: item.alt,
        title: item.caption,
        description: `${tourTitle} · ${item.location}`,
      })),
    [allPhotos, tourTitle]
  );

  React.useEffect(() => {
    if (!emblaApi) return;
    const handleSelect = () => setMobileIndex(emblaApi.selectedScrollSnap());
    handleSelect();
    emblaApi.on('select', handleSelect);
    return () => {
      emblaApi.off('select', handleSelect);
    };
  }, [emblaApi]);

  const openPhotoAt = (photoId: string) => {
    const foundIdx = allPhotos.findIndex((p) => p.id === photoId);
    setLightboxIndex(foundIdx >= 0 ? foundIdx : 0);
  };

  return (
    <>
      {/* Desktop & Tablet Asymmetric 1 + 4 Mosaic Grid */}
      <div className="hidden md:grid md:grid-cols-12 gap-3 rounded-lg overflow-hidden">
        {/* Primary Large Image */}
        <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          aria-label={`Open primary photo for ${tourTitle}`}
          className="group relative md:col-span-7 h-[360px] lg:h-[430px] overflow-hidden bg-muted text-left cursor-pointer"
        >
          <SafeImage
            src={primaryImage.image}
            alt={primaryImage.alt}
            fill
            priority
            sizes="(max-width: 1024px) 60vw, 58vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-medium text-heritage-gold">{primaryImage.location}</p>
              <p className="font-sans text-base lg:text-lg font-bold truncate">
                {primaryImage.caption}
              </p>
            </div>
            <span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-navy/80 px-2.5 text-xs font-medium text-white shrink-0">
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              Inspect
            </span>
          </div>
        </button>

        {/* Four Supporting Thumbnails (2x2) */}
        <div className="md:col-span-5 grid grid-cols-2 grid-rows-2 gap-3 h-[360px] lg:h-[430px]">
          {supportingThumbnails.map((thumb, idx) => {
            const isLast = idx === 3;
            return (
              <div key={thumb.id} className="relative overflow-hidden bg-muted">
                <button
                  type="button"
                  onClick={() => openPhotoAt(thumb.id)}
                  aria-label={`View photo: ${thumb.caption}`}
                  className="group relative h-full w-full text-left cursor-pointer"
                >
                  <SafeImage
                    src={thumb.image}
                    alt={thumb.alt}
                    fill
                    sizes="(max-width: 1024px) 22vw, 20vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                    <p className="text-[11px] font-medium leading-tight truncate">
                      {thumb.caption}
                    </p>
                  </div>
                </button>

                {isLast && (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="absolute right-2.5 top-2.5 inline-flex h-8 items-center gap-1.5 rounded-md border border-white/25 bg-navy/85 px-2.5 text-xs font-medium text-white hover:bg-navy transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Images className="h-3.5 w-3.5 text-heritage-gold" aria-hidden="true" />
                    <span>View all {allPhotos.length} photos</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Swipe Carousel Gallery */}
      <div className="md:hidden relative overflow-hidden rounded-lg border border-border bg-muted">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {allPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className="relative flex-[0_0_100%] aspect-[4/3] bg-muted"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open photo ${index + 1}: ${photo.caption}`}
                  className="relative h-full w-full text-left cursor-pointer"
                >
                  <SafeImage
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="text-[11px] font-medium text-heritage-gold">{photo.location}</p>
                    <p className="font-sans text-sm font-bold truncate">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Controls Overlay */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          <span className="rounded-md bg-navy/80 px-2.5 py-1 text-[11px] font-medium text-white tabular-nums">
            {mobileIndex + 1} / {allPhotos.length}
          </span>
          <button
            type="button"
            onClick={() => setLightboxIndex(mobileIndex)}
            className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-md bg-navy/85 px-2.5 text-[11px] font-medium text-white cursor-pointer"
          >
            <Images className="h-3.5 w-3.5 text-heritage-gold" aria-hidden="true" />
            <span>All {allPhotos.length} Photos</span>
          </button>
        </div>

        <div className="flex items-center justify-between border-t border-border bg-card px-3 py-2">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => emblaApi?.scrollPrev()}
            className="inline-flex h-8 items-center gap-1 text-xs font-medium text-foreground cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Prev
          </button>
          <span className="text-xs text-muted-foreground">Swipe to browse gallery</span>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => emblaApi?.scrollNext()}
            className="inline-flex h-8 items-center gap-1 text-xs font-medium text-foreground cursor-pointer"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Full-Screen Lightbox with Captions & Navigation */}
      <LazyLightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={lightboxSlides}
      />
    </>
  );
}

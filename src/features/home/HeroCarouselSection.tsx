'use client';

import * as React from 'react';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { getHeroSlides } from '@/services/tour-service';
import { cn } from '@/lib/cn';
import type { IndiaRegion } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/section';
import { SafeImage } from '@/components/shared/SafeImage';

interface HeroCarouselSectionProps {
  onPlanTrip: (circuitTitle?: string, region?: IndiaRegion) => void;
}

export function HeroCarouselSection({ onPlanTrip }: HeroCarouselSectionProps) {
  const heroSlides = React.useMemo(() => getHeroSlides(), []);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [hasInteracted, setHasInteracted] = React.useState(false);

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isPaused || prefersReducedMotion) {
      return () => {
        emblaApi.off('select', onSelect);
      };
    }

    const interval = window.setInterval(() => {
      setHasInteracted(true);
      emblaApi.scrollNext();
    }, 6500);

    return () => {
      emblaApi.off('select', onSelect);
      window.clearInterval(interval);
    };
  }, [emblaApi, onSelect, isPaused]);

  const activeSlide = heroSlides[selectedIndex] ?? heroSlides[0];

  const handleManualNav = (action: () => void) => {
    setHasInteracted(true);
    action();
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % heroSlides.length;
      handleManualNav(() => emblaApi?.scrollTo(next));
      const parent = e.currentTarget.parentElement;
      const buttons = parent?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      buttons?.[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + heroSlides.length) % heroSlides.length;
      handleManualNav(() => emblaApi?.scrollTo(prev));
      const parent = e.currentTarget.parentElement;
      const buttons = parent?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      buttons?.[prev]?.focus();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured Indian destinations hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      className="relative w-full min-h-[500px] sm:min-h-[540px] lg:min-h-[600px] overflow-hidden bg-navy text-white"
    >
      {/* Background Embla Image Carousel */}
      <div className="absolute inset-0 overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className="relative flex-[0_0_100%] h-full min-h-[500px] sm:min-h-[540px] lg:min-h-[600px]"
            >
              <SafeImage
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                loading={index === 0 ? undefined : 'lazy'}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Measured Midnight Navy Scrim for Guaranteed WCAG AA Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/58 to-navy/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy/80 to-transparent"
      />

      {/* Foreground Hero Content */}
      <Container className="relative z-10 flex min-h-[500px] sm:min-h-[540px] lg:min-h-[600px] flex-col justify-end pt-16 sm:pt-20 pb-16 sm:pb-24">
        {activeSlide && (
          <motion.div
            key={activeSlide.id}
            initial={hasInteracted ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-heritage-gold">
              {activeSlide.eyebrow}
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              {activeSlide.title}
            </h1>

            <p className="font-devanagari text-base sm:text-lg text-heritage-ivory">
              {activeSlide.hindiSubtitle}
            </p>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-[58ch]">
              {activeSlide.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                type="button"
                variant="accent"
                size="lg"
                onClick={() =>
                  onPlanTrip(activeSlide.tourTitle, activeSlide.region)
                }
              >
                Plan This Journey
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/40 bg-navy/35 text-white hover:bg-white/15 hover:text-white hover:border-white/60"
              >
                <Link href="/tours">Explore All 20 Tours</Link>
              </Button>
            </div>
          </motion.div>
        )}

        {/* Carousel Controls & Active Location Label */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5">
          <div className="flex items-center gap-2 text-xs text-white/90">
            <MapPin className="h-3.5 w-3.5 text-heritage-gold shrink-0" aria-hidden="true" />
            <span>{activeSlide?.locationLabel}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  tabIndex={selectedIndex === idx ? 0 : -1}
                  aria-selected={selectedIndex === idx}
                  aria-label={`Show slide ${idx + 1}: ${slide.locationLabel}`}
                  onClick={() => handleManualNav(() => emblaApi?.scrollTo(idx))}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    'h-1.5 rounded-sm transition-all duration-200 cursor-pointer',
                    selectedIndex === idx
                      ? 'w-8 bg-heritage-gold'
                      : 'w-3 bg-white/40 hover:bg-white/75'
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous hero slide"
                onClick={() => handleManualNav(() => emblaApi?.scrollPrev())}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/25 bg-navy/45 text-white hover:bg-navy/75 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next hero slide"
                onClick={() => handleManualNav(() => emblaApi?.scrollNext())}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/25 bg-navy/45 text-white hover:bg-navy/75 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

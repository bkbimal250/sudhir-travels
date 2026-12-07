'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronDown, Expand, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { FAQ_ITEMS, INSPIRATION_GALLERY } from '@/data/homepage';
import { getCustomTour } from '@/services/tour-service';
import { cn } from '@/lib/cn';
import type { IndiaRegion } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { LazyLightbox } from '@/components/shared/LazyLightbox';
import { SafeImage } from '@/components/shared/SafeImage';
import { EnquiryForm } from '@/features/enquiry/EnquiryForm';

interface SectionActionProps {
  onPlanTrip: (circuitTitle?: string, region?: IndiaRegion) => void;
}

export function InspirationGallerySection() {
  const [lightboxIndex, setLightboxIndex] = React.useState(-1);

  const slides = React.useMemo(
    () =>
      INSPIRATION_GALLERY.map((photo) => ({
        src: photo.image.src,
        alt: photo.alt,
        title: `${photo.title} — ${photo.location}`,
      })),
    []
  );

  return (
    <Section id="gallery" spacing="default" surface="canvas">
      <Container>
        <div className="max-w-2xl space-y-2 mb-10">
          <Heading variant="eyebrow" as="p">
            Travel Inspiration Gallery
          </Heading>
          <Heading variant="h2" as="h2">
            Scenes across Incredible India
          </Heading>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Click any photograph to open full-screen gallery inspection across Jharkhand,
            Rajasthan, Varanasi, Darjeeling, Hampi, Meghalaya, Kerala, and Central forests.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INSPIRATION_GALLERY.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Open ${photo.title} in lightbox`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-muted text-left cursor-pointer"
            >
              <SafeImage
                src={photo.image}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-md bg-black/55 text-white opacity-90 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                <p className="text-[11px] text-amber-200">{photo.category}</p>
                <p className="font-display text-sm font-semibold leading-snug">
                  {photo.title}
                </p>
                <p className="text-[11px] text-white/80">{photo.location}</p>
              </div>
            </button>
          ))}
        </div>
      </Container>

      <LazyLightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={slides}
        withPlugins={false}
      />
    </Section>
  );
}

export function CustomToursSection({ onPlanTrip }: SectionActionProps) {
  const customTour = React.useMemo(() => getCustomTour(), []);

  return (
    <Section id="custom-tours" spacing="default" surface="primary">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-accent dark:text-primary-foreground/80">
              Tailored Domestic Journeys · Package #20
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-primary-foreground">
              {customTour?.title ?? 'Apni Pasand Ka India Tour'}
            </h2>
            <p className="font-devanagari text-sm sm:text-base text-primary-foreground/90">
              {customTour?.hindiTitle ??
                'अपनी पसंद की तारीख़, वाहन और ठहरने की सुविधा के अनुसार कस्टम यात्रा बनवाएँ।'}
            </p>
            <p className="text-sm sm:text-base text-primary-foreground/85 max-w-2xl leading-relaxed">
              {customTour?.detailedOverview ??
                'From 3-day Jharkhand waterfall weekends to multi-state pilgrimages, our Ranchi desk crafts routes around your exact dates, hotel category, meal plan, and vehicle size.'}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
            <Button asChild variant="accent" size="lg">
              <Link href="/custom-tour">Launch 4-Step Custom Planner</Link>
            </Button>
            <button
              type="button"
              onClick={() =>
                onPlanTrip(
                  customTour?.title ?? 'Apni Pasand Ka India Tour',
                  customTour?.region ?? 'Jharkhand & East'
                )
              }
              className="text-xs sm:text-sm font-medium text-primary-foreground/90 hover:text-primary-foreground underline underline-offset-4 cursor-pointer"
            >
              Quick Enquiry Drawer →
            </button>
            {customTour && (
              <Link
                href={`/tours/${customTour.slug}`}
                className="text-xs sm:text-sm font-medium text-primary-foreground/90 hover:text-primary-foreground underline underline-offset-4"
              >
                Inspect Custom Tour Options →
              </Link>
            )}
            <a
              href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-primary-foreground/90 hover:text-primary-foreground underline underline-offset-4 tabular-nums"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp MSR Desk ({BRAND.contact.phoneDisplay})</span>
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function FaqSection() {
  const [openId, setOpenId] = React.useState<string>(FAQ_ITEMS[0]?.id ?? 'faq-1');

  return (
    <Section id="faq" spacing="default" surface="subtle">
      <Container width="narrow">
        <div className="space-y-2 mb-8">
          <Heading variant="eyebrow" as="p">
            Frequently Asked Questions
          </Heading>
          <Heading variant="h2" as="h2">
            Clarity before you travel
          </Heading>
        </div>

        <div className="divide-y divide-border rounded-lg border border-border bg-surface-elevated">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer hover:bg-surface/60 transition-colors"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-foreground">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export function ContactEnquirySection() {
  return (
    <Section id="contact" spacing="default" surface="canvas">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Heading variant="eyebrow" as="p">
              Contact &amp; Enquiry Desk
            </Heading>
            <Heading variant="h2" as="h2">
              Speak directly with our Ranchi travel planners
            </Heading>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Share your Indian travel dates and family preferences. Our team under{' '}
              {BRAND.management} management prepares clear domestic itineraries without
              automated bots or hidden fees.
            </p>

            <Card variant="subtle" padding="md" className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Headquarters &amp; Departure Hub</p>
                  <p className="text-sm font-semibold text-foreground">
                    {BRAND.headquarters.fullLocation}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Direct Phone</p>
                  <a
                    href={`tel:${BRAND.contact.phoneRaw}`}
                    className="text-sm font-semibold text-primary hover:underline tabular-nums"
                  >
                    {BRAND.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground">WhatsApp Enquiry</p>
                  <a
                    href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-primary hover:underline tabular-nums"
                  >
                    {BRAND.contact.phoneDisplay} ({BRAND.contact.deskHours})
                  </a>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card variant="elevated" padding="lg">
              <EnquiryForm />
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}

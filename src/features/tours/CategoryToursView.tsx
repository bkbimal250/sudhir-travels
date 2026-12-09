'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { TOUR_CATEGORY_CONFIGS } from '@/data/categories';
import { cn } from '@/lib/cn';
import { getCustomTour } from '@/services/tour-service';
import type { TourCategoryPageConfig, TourPackage } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { SafeImage } from '@/components/shared/SafeImage';
import { EnquiryDrawer } from '@/features/enquiry/EnquiryDrawer';
import { TourCard } from '@/features/tours/TourCard';

interface CategoryToursViewProps {
  config: TourCategoryPageConfig;
  tours: TourPackage[];
}

export function CategoryToursView({ config, tours }: CategoryToursViewProps) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [openFaqId, setOpenFaqId] = React.useState<string>(config.faqs[0]?.id ?? '');
  const customTour = React.useMemo(() => getCustomTour(), []);

  const whatsappUrl = React.useMemo(() => {
    const text = [
      `Namaste ${BRAND.name} (MSR Desk),`,
      `I am exploring ${config.title} departing Ranchi.`,
      `Please share illustrative options and On-Request pricing.`,
    ].join('\n');
    return `https://wa.me/${BRAND.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [config.title]);

  return (
    <>
      <Section spacing="compact" surface="canvas" className="pt-6 sm:pt-8 pb-10">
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
              <li>
                <Link href="/explore-india" className="hover:text-foreground hover:underline">
                  Explore India
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="font-medium text-foreground">{config.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Heading variant="eyebrow" as="p">
                {config.eyebrow}
              </Heading>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em] text-foreground">
                {config.title}
              </h1>
              <p className="font-devanagari text-base sm:text-lg font-medium text-heritage-terracotta">
                {config.hindiTitle}
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {config.description}
              </p>
              <p className="font-devanagari text-xs sm:text-sm text-navy rounded-md border border-heritage-gold/45 bg-heritage-ivory px-3.5 py-2">
                {config.hindiSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  className="max-w-full whitespace-normal text-center h-auto min-h-10 py-2"
                  onClick={() => setDrawerOpen(true)}
                >
                  <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Plan {config.title.split('&')[0]?.trim()}
                </Button>
                <Button asChild variant="whatsapp" size="md">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp MSR Desk
                  </a>
                </Button>
                <Button asChild variant="outline" size="md">
                  <a href={`tel:${BRAND.contact.phoneRaw}`} className="tabular-nums">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {BRAND.contact.phoneDisplay}
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-muted">
                <SafeImage
                  src={config.heroImage}
                  alt={config.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Matching Packages from Exact 20-Record Catalog */}
      <Section spacing="default" surface="subtle">
        <Container className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
            <div className="space-y-1.5">
              <Heading variant="eyebrow" as="p">
                Curated Catalog Matches ({tours.length} Packages)
              </Heading>
              <Heading variant="h2" as="h2">
                Recommended Domestic Packages
              </Heading>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/tours">
                Filter Full 20-Tour Directory
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} viewMode="grid" headingAs="h3" />
            ))}
            {customTour && !tours.some((t) => t.id === customTour.id) && (
              <TourCard tour={customTour} viewMode="grid" headingAs="h3" />
            )}
          </div>
        </Container>
      </Section>

      {/* Ranchi Desk Planning Note & FAQs */}
      <Section spacing="default" surface="canvas">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Card variant="heritage" padding="lg" className="lg:col-span-5 space-y-4">
            <Heading variant="eyebrow" tone="heritage" as="p">
              Ranchi Coordination Notes
            </Heading>
            <h2 className="font-display text-2xl font-semibold text-navy">
              Planning Tips from Our MSR Desk
            </h2>
            <p className="text-sm text-navy/85 leading-relaxed">
              {config.ranchiPlanningNote}
            </p>
            <ul className="space-y-2.5 border-t border-border pt-4 text-xs sm:text-sm text-muted-foreground">
              {config.planningChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="w-full max-w-full whitespace-normal text-center h-auto min-h-8 py-2"
              >
                <Link href="/custom-tour">Launch 4-Step Custom Tour Planner</Link>
              </Button>
            </div>
          </Card>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <Heading variant="eyebrow" as="p">
                Category Questions
              </Heading>
              <Heading variant="h2" as="h2">
                Frequently Asked Questions
              </Heading>
            </div>

            <div className="divide-y divide-border rounded-lg border border-border bg-card shadow-xs">
              {config.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer hover:bg-surface/60 transition-colors"
                    >
                      <span className="font-sans text-base font-semibold text-foreground">
                        {faq.question}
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
                      <div className="px-5 pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      {/* Cross-Category Switcher */}
      <Section spacing="compact" surface="subtle">
        <Container className="space-y-4">
          <h2 className="font-sans text-xl font-bold text-foreground">
            Browse Other Indian Travel Categories
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {TOUR_CATEGORY_CONFIGS.map((cat) => {
              const isCurrent = cat.slug === config.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/${cat.slug}`}
                  className={cn(
                    'rounded-md border px-3.5 py-2 text-xs font-medium transition-colors',
                    isCurrent
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground hover:border-primary/45'
                  )}
                >
                  {cat.title}
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <EnquiryDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        defaultCircuit={config.title}
      />
    </>
  );
}

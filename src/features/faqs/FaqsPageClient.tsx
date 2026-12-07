'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, Compass, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { cn } from '@/lib/cn';
import type { FaqItem } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';

export interface FaqCategoryBlock {
  category: string;
  hindiCategory: string;
  items: FaqItem[];
}

interface FaqsPageClientProps {
  groups: FaqCategoryBlock[];
}

export function FaqsPageClient({ groups }: FaqsPageClientProps) {
  const [openId, setOpenId] = React.useState<string>(groups[0]?.items[0]?.id ?? '');

  return (
    <Section spacing="default" surface="canvas">
      <Container width="narrow" className="space-y-8">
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
            <li className="font-medium text-foreground">Frequently Asked Questions</li>
          </ol>
        </nav>

        <div className="space-y-2 border-b border-border pb-6">
          <Heading variant="eyebrow" as="p">
            Traveller Information · {BRAND.name}
          </Heading>
          <Heading variant="h1" as="h1">
            Frequently Asked Questions
          </Heading>
          <p className="font-devanagari text-sm sm:text-base text-secondary-accent dark:text-accent">
            रांची से घरेलू भारत यात्रा, कस्टम टूर, होटल, भोजन एवं बुकिंग से जुड़े सामान्य प्रश्न।
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Clear answers on how our Ranchi operations desk plans All-India family holidays,
            senior-friendly pilgrimages, and illustrative itineraries under {BRAND.management}{' '}
            management.
          </p>
        </div>

        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.category} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-foreground">
                  {group.category}
                </h2>
                <span className="font-devanagari text-xs text-secondary-accent dark:text-accent">
                  {group.hindiCategory}
                </span>
              </div>

              <div className="divide-y divide-border rounded-lg border border-border bg-surface-elevated">
                {group.items.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? '' : item.id)}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer hover:bg-surface/60 transition-colors"
                      >
                        <span className="font-display text-base font-semibold text-foreground">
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
                        <div className="px-5 pb-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <Card variant="subtle" padding="lg" className="space-y-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Still have a specific travel question?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Reach our Ranchi MSR desk directly on {BRAND.contact.phoneDisplay} ({BRAND.contact.deskHours}).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="accent" size="md">
              <a
                href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </Button>
            <Button asChild variant="outline" size="md">
              <a href={`tel:${BRAND.contact.phoneRaw}`} className="tabular-nums">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {BRAND.contact.phoneDisplay}
              </a>
            </Button>
            <Button asChild variant="primary" size="md">
              <Link href="/custom-tour">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Custom Tour Planner
              </Link>
            </Button>
          </div>
        </Card>
      </Container>
    </Section>
  );
}

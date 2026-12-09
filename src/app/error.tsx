'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { AlertTriangle, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log sanitized client boundary event for local diagnostics only
    console.error('Route boundary error:', error.message);
  }, [error]);

  const whatsappUrl = `https://wa.me/${BRAND.contact.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${BRAND.name} (${BRAND.management} Desk), I encountered a page loading issue and would like domestic tour details.`
  )}`;

  return (
    <Section surface="canvas" spacing="spacious">
      <Container width="narrow">
        <Card variant="elevated" padding="lg" className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-heritage-ivory text-heritage-terracotta border border-heritage-gold/45">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>

          <Heading variant="eyebrow" className="mt-5">
            Temporary Display Interruption
          </Heading>
          <Heading as="h1" variant="h1" className="mt-2">
            Something interrupted this page
          </Heading>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            We could not render this section right now. You can retry loading the page, browse our
            domestic India packages, or reach our Ranchi MSR desk directly on WhatsApp or phone.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button type="button" variant="primary" onClick={() => reset()}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Try Again
            </Button>
            <Button asChild variant="outline">
              <Link href="/tours">Browse All 20 Tours</Link>
            </Button>
            <Button asChild variant="subtle">
              <Link href="/">Return Home</Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp {BRAND.headquarters.city} Desk
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`tel:${BRAND.contact.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BRAND.contact.phoneDisplay}
            </a>
          </div>
        </Card>
      </Container>
    </Section>
  );
}

import Link from 'next/link';
import { ArrowRight, Compass, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';

export default function NotFound() {
  const whatsappUrl = `https://wa.me/${BRAND.contact.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${BRAND.name} (${BRAND.management} Desk), I could not locate a specific route on the website and would like help choosing a domestic India tour package from Ranchi.`
  )}`;

  return (
    <Section surface="canvas" spacing="spacious">
      <Container width="narrow">
        <Card variant="elevated" padding="lg" className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface text-primary">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </div>

          <Heading variant="eyebrow" className="mt-5">
            Route Not Found · 404
          </Heading>
          <Heading as="h1" variant="h1" className="mt-2">
            This Indian travel route could not be found
          </Heading>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            The tour or state guide link may have moved or been mistyped. Explore all 20 curated
            All-India domestic packages, browse 36 Indian State &amp; UT guides, or message our
            Ranchi MSR travel desk directly.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="primary">
              <Link href="/tours">
                Browse 20 Tour Packages
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/destinations">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                36 State &amp; UT Guides
              </Link>
            </Button>
            <Button asChild variant="subtle">
              <Link href="/custom-tour">Plan Custom Tour</Link>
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
            <span aria-hidden="true">·</span>
            <Link href="/" className="font-medium hover:text-primary hover:underline">
              Return Home
            </Link>
          </div>
        </Card>
      </Container>
    </Section>
  );
}

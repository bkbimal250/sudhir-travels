import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { TOUR_ASSETS } from '@/data/tours';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { JsonLd } from '@/components/shared/JsonLd';
import { CustomTourPlanner } from '@/features/enquiry/CustomTourPlanner';

export const metadata: Metadata = {
  title: `Custom India Tour Planner from Ranchi | ${BRAND.name}`,
  description:
    'Design customized Indian holiday packages in 4 steps from Ranchi, Jharkhand — select destinations, family/senior pacing, hotel tier, and vehicle with No.1 Tour & Travels.',
  keywords: [
    'customized Indian holiday packages',
    'custom India tour from Ranchi',
    'Apni Pasand Ka India Tour',
    'family India tour planner Jharkhand',
    'Char Dham custom itinerary Ranchi',
  ],
  alternates: {
    canonical: '/custom-tour',
  },
  openGraph: {
    title: `4-Step Custom India Tour Planner | ${BRAND.name}`,
    description:
      'Build a tailored domestic holiday itinerary departing Ranchi across North, South, East, West, Central, or Northeast India.',
    type: 'website',
    url: '/custom-tour',
    images: [
      {
        url: TOUR_ASSETS.udaipurLake.src,
        width: TOUR_ASSETS.udaipurLake.width,
        height: TOUR_ASSETS.udaipurLake.height,
        alt: 'Customized domestic Indian holiday planner from Ranchi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `4-Step Custom India Tour Planner | ${BRAND.name}`,
    description:
      'Design a tailored domestic Indian holiday departing Ranchi in 4 guided steps.',
    images: [TOUR_ASSETS.udaipurLake.src],
  },
};

interface CustomTourPageProps {
  searchParams: Promise<{ destinations?: string }>;
}

export default async function CustomTourPage({
  searchParams,
}: CustomTourPageProps) {
  const params = await searchParams;
  const initialDestinations = params.destinations?.trim() ?? '';
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Enquiry Desk', path: '/enquiry' },
    { name: '4-Step Custom Tour Planner', path: '/custom-tour' },
  ]);

  return (
    <Section spacing="default" surface="canvas">
      <JsonLd data={breadcrumbSchema} />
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
              <Link href="/enquiry" className="hover:text-foreground hover:underline">
                Enquiry Desk
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="font-medium text-foreground">
              4-Step Custom Tour Planner
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <CustomTourPlanner initialDestinations={initialDestinations} />
          </div>

          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <Card variant="subtle" padding="md" className="space-y-4">
              <div className="space-y-1.5">
                <Heading variant="eyebrow" as="p">
                  Apni Pasand Ka India Tour
                </Heading>
                <Heading variant="h3" as="h2">
                  How Custom Planning Works
                </Heading>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Build your exact Indian travel wish-list across 4 quick steps.
                  Nothing is paid or auto-submitted online — preview and edit
                  every answer before sending it directly to our Ranchi MSR
                  desk.
                </p>
              </div>

              <ul className="space-y-2 border-t border-border pt-3 text-xs text-muted-foreground">
                <li>
                  • <strong className="text-foreground">Step 1:</strong> Choose
                  departure city (default Ranchi), destinations, and dates.
                </li>
                <li>
                  • <strong className="text-foreground">Step 2:</strong> Set
                  adults, children, senior citizens, rooms, stay, and vehicle.
                </li>
                <li>
                  • <strong className="text-foreground">Step 3:</strong> Add
                  contact details &amp; meal or accessibility preferences.
                </li>
                <li>
                  • <strong className="text-foreground">Step 4:</strong> Review,
                  edit any step, and continue via WhatsApp or Phone.
                </li>
              </ul>

              <div className="space-y-2 border-t border-border pt-3">
                <div className="flex items-start gap-2 text-xs text-muted-foreground">
                  <MapPin
                    className="h-3.5 w-3.5 text-secondary-accent dark:text-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{BRAND.headquarters.fullLocation}</span>
                </div>

                <div className="grid grid-cols-1 gap-2 pt-1">
                  <Button asChild variant="accent" size="sm">
                    <a
                      href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp Desk ({BRAND.contact.phoneDisplay})
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a href={`tel:${BRAND.contact.phoneRaw}`} className="tabular-nums">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call Now ({BRAND.contact.phoneDisplay})
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}

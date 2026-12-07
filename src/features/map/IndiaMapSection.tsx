'use client';

import * as React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { MapPin, Navigation } from 'lucide-react';
import { getMapHubs, getTourBySlug } from '@/services/tour-service';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Container, Section } from '@/components/ui/section';
import { EnquiryDrawer } from '@/features/enquiry/EnquiryDrawer';

const IndiaRouteMap = dynamic(() => import('@/features/map/IndiaRouteMap'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[380px] sm:h-[440px] w-full items-center justify-center rounded-lg border border-border bg-surface text-sm text-muted-foreground">
      Loading OpenStreetMap India corridor...
    </div>
  ),
});

export function IndiaMapSection() {
  const mapHubs = React.useMemo(() => getMapHubs(), []);
  const [activeHubId, setActiveHubId] = React.useState<string>(
    mapHubs[0]?.id ?? 'hub-ranchi'
  );
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);

  const activeHub =
    mapHubs.find((hub) => hub.id === activeHubId) ?? mapHubs[0];
  const activeTour = activeHub?.tourSlug ? getTourBySlug(activeHub.tourSlug) : undefined;

  return (
    <Section id="route-map" spacing="default" surface="canvas">
      <Container>
        <div className="max-w-2xl space-y-2 mb-10">
          <Heading variant="eyebrow" as="p">
            Domestic Route Network
          </Heading>
          <Heading variant="h2" as="h2">
            From Ranchi to every corner of India
          </Heading>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Explore our confirmed departure coordinates anchored at Ranchi, Jharkhand,
            connecting families and pilgrims across domestic India.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7">
            <IndiaRouteMap
              hubs={mapHubs}
              activeHubId={activeHubId}
              onSelectHub={setActiveHubId}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              {mapHubs.map((hub) => {
                const isSelected = hub.id === activeHubId;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setActiveHubId(hub.id)}
                    className={cn(
                      'w-full text-left rounded-md border p-4 transition-colors duration-150 cursor-pointer',
                      isSelected
                        ? 'border-primary bg-surface-elevated'
                        : 'border-border bg-surface/60 hover:bg-surface'
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-base font-semibold text-foreground">
                        {hub.name}
                      </span>
                      <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
                        {hub.role === 'Headquarters' ? 'HQ · Jharkhand' : hub.state}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {hub.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {activeHub && (
              <Card variant="subtle" padding="sm" className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0" aria-hidden="true" />
                  <div className="truncate">
                    <p className="text-xs text-muted-foreground">Selected Hub</p>
                    <p className="text-sm font-semibold text-foreground truncate">
                      {activeHub.name}, {activeHub.state}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {activeHub.tourSlug && (
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/tours/${activeHub.tourSlug}`}>Itinerary</Link>
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => setEnquiryOpen(true)}
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    Plan Route
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </Container>

      <EnquiryDrawer
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        defaultCircuit={activeTour?.title}
        defaultRegion={activeTour?.region}
      />
    </Section>
  );
}

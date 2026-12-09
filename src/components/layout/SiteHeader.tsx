'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, MapPin, Menu, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { getMegaMenuZones, getNavigationItems } from '@/services/tour-service';
import { cn } from '@/lib/cn';
import type { IndiaRegion } from '@/types/travel';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { EnquiryDrawer } from '@/features/enquiry/EnquiryDrawer';

export function SiteHeader() {
  const pathname = usePathname();

  const headerNavItems = React.useMemo(() => getNavigationItems(), []);
  const megaMenuZones = React.useMemo(() => getMegaMenuZones(), []);

  const [megaMenuOpen, setMegaMenuOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);
  const [selectedCircuit, setSelectedCircuit] = React.useState<string | undefined>(undefined);
  const [selectedRegion, setSelectedRegion] = React.useState<IndiaRegion | undefined>(undefined);

  const megaMenuTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaMenuTriggerRef = React.useRef<HTMLButtonElement | null>(null);

  const openMegaMenu = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setMegaMenuOpen(true);
  };

  const closeMegaMenuWithDelay = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  };

  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === 'Escape' && megaMenuOpen) {
            setMegaMenuOpen(false);
            megaMenuTriggerRef.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (
            megaMenuOpen &&
            !e.currentTarget.contains(e.relatedTarget as Node | null)
          ) {
            setMegaMenuOpen(false);
          }
        }}
        className="sticky top-0 z-40 w-full bg-card text-foreground border-b border-border shadow-header"
      >
        {/* Clean Utility Bar */}
        <div className="hidden lg:block border-b border-border bg-background text-[11px] text-muted-foreground">
          <div className="mx-auto flex h-8 max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <MapPin className="h-3 w-3 text-heritage-terracotta" aria-hidden="true" />
                <span>{BRAND.headquarters.fullLocation}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.scope}</span>
              <span aria-hidden="true">·</span>
              <span>Managed by {BRAND.management}</span>
            </div>

            <div className="flex items-center gap-4">
              <span>{BRAND.contact.deskHours}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${BRAND.contact.phoneRaw}`}
                className="inline-flex items-center gap-1.5 font-semibold text-primary hover:text-primary-hover hover:underline tabular-nums"
              >
                <Phone className="h-3 w-3" aria-hidden="true" />
                <span>{BRAND.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main White Navigation Row */}
        <div className="relative mx-auto flex h-16 sm:h-[72px] lg:h-[78px] max-w-[1380px] items-center justify-between gap-3 xl:gap-4 px-4 sm:px-6 lg:px-8 bg-card">
          <Link
            href="/"
            aria-label={`${BRAND.name} — Return to homepage`}
            className="inline-flex items-center shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Image
              src="/assets/aistudio/No.1_Tour___Travels_Logo_23c53aad.png"
              alt="No.1 Tour & Travels — Explore India, Discover Heritage, Travel Beyond"
              width={2152}
              height={731}
              priority
              sizes="(max-width: 639px) 172px, (max-width: 1023px) 196px, (max-width: 1535px) 220px, 236px"
              className="w-[172px] sm:w-[196px] lg:w-[220px] 2xl:w-[236px] h-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-3 2xl:gap-5 text-[13px] font-medium"
          >
            {headerNavItems.map((item) => {
              const isActive =
                item.href !== '/' &&
                !item.href.startsWith('/#') &&
                pathname.startsWith(item.href);

              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={openMegaMenu}
                    onMouseLeave={closeMegaMenuWithDelay}
                  >
                    <button
                      ref={megaMenuTriggerRef}
                      type="button"
                      aria-expanded={megaMenuOpen}
                      aria-controls="desktop-destinations-mega-menu"
                      onClick={() => setMegaMenuOpen((prev) => !prev)}
                      className={cn(
                        'inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors cursor-pointer',
                        isActive || megaMenuOpen
                          ? 'text-primary font-semibold'
                          : 'text-muted-foreground hover:text-primary'
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-150',
                          megaMenuOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'whitespace-nowrap shrink-0 py-2 transition-colors underline-offset-4 hover:text-primary hover:underline',
                    isActive
                      ? 'text-primary font-semibold underline'
                      : 'text-muted-foreground'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Plan Your Trip + Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              type="button"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => {
                setSelectedCircuit(undefined);
                setSelectedRegion(undefined);
                setEnquiryOpen(true);
              }}
            >
              Plan Your Trip
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Open navigation menu"
              className="xl:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Destinations Mega Menu Panel (6 India Regions) */}
        {megaMenuOpen && (
          <div
            id="desktop-destinations-mega-menu"
            onMouseEnter={openMegaMenu}
            onMouseLeave={closeMegaMenuWithDelay}
            className="hidden xl:block border-t border-border bg-card text-foreground shadow-md"
          >
            <div className="mx-auto max-w-[1380px] px-8 py-7">
              <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                <div>
                  <p className="font-display text-lg font-semibold text-navy">
                    Discover Domestic India by Region
                  </p>
                  <p className="text-xs text-muted-foreground">
                    20 All-India domestic tour plans coordinated from Ranchi · Click any package to inspect its illustrative itinerary
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Button asChild variant="outline" size="sm">
                    <Link href="/explore-india" onClick={() => setMegaMenuOpen(false)}>
                      Explore India Hub
                    </Link>
                  </Button>
                  <Button asChild variant="primary" size="sm">
                    <Link href="/destinations" onClick={() => setMegaMenuOpen(false)}>
                      All 36 State Guides
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {megaMenuZones.map((zone) => (
                  <div
                    key={zone.zone}
                    className="rounded-md border border-border bg-background p-4 space-y-2.5"
                  >
                    <div className="flex items-baseline justify-between gap-2 border-b border-border pb-2">
                      <h3 className="font-display text-base font-semibold text-navy">
                        {zone.zone}
                      </h3>
                      <span className="font-devanagari text-xs font-medium text-heritage-terracotta">
                        {zone.hindiZone}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {zone.summary}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {zone.destinations.map((dest) => (
                        <li key={dest.tourSlug}>
                          <Link
                            href={`/tours/${dest.tourSlug}`}
                            onClick={() => setMegaMenuOpen(false)}
                            className="w-full text-left text-xs font-medium text-foreground hover:text-primary hover:underline underline-offset-4 transition-colors flex items-center justify-between gap-2"
                          >
                            <span>{dest.name}</span>
                            <span className="text-[11px] font-normal text-muted-foreground">
                              {dest.state}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      <Drawer open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <DrawerContent side="left" className="w-[calc(100vw-2rem)] sm:max-w-sm bg-card">
          <DrawerHeader>
            <DrawerTitle className="sr-only">{BRAND.name}</DrawerTitle>
            <Link
              href="/"
              aria-label={`${BRAND.name} — Return to homepage`}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center shrink-0 w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Image
                src="/assets/aistudio/No.1_Tour___Travels_Logo_23c53aad.png"
                alt="No.1 Tour & Travels — Explore India, Discover Heritage, Travel Beyond"
                width={2152}
                height={731}
                sizes="(max-width: 639px) 176px, 196px"
                className="w-[176px] sm:w-[196px] h-auto object-contain"
              />
            </Link>
            <DrawerDescription className="sr-only">
              Browse domestic India tours, destination guides, and enquiry tools.
            </DrawerDescription>
          </DrawerHeader>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1 py-4">
            {headerNavItems.map((item) => {
              const isActive =
                item.href !== '/' &&
                !item.href.startsWith('/#') &&
                pathname.startsWith(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'text-foreground hover:bg-surface hover:text-primary'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-border py-4 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Tour Categories &amp; FAQs
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { label: 'Family Tours', href: '/family-tours' },
                { label: 'Adventure', href: '/adventure-tours' },
                { label: 'Hill Stations', href: '/hill-station-tours' },
                { label: 'Beaches', href: '/beach-tours' },
                { label: 'Wildlife', href: '/wildlife-tours' },
                { label: 'FAQs', href: '/faqs' },
              ].map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-4 border-t border-border pt-4">
            <Button
              type="button"
              variant="primary"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                setSelectedCircuit(undefined);
                setSelectedRegion(undefined);
                setEnquiryOpen(true);
              }}
            >
              Plan Your Trip
            </Button>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>{BRAND.headquarters.fullLocation}</p>
              <a
                href={`tel:${BRAND.contact.phoneRaw}`}
                className="inline-flex items-center gap-2 font-semibold text-primary hover:underline tabular-nums"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BRAND.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      <EnquiryDrawer
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        defaultCircuit={selectedCircuit}
        defaultRegion={selectedRegion}
      />
    </>
  );
}

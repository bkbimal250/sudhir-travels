'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, MapPin, Menu, Moon, Phone, Sun } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { getMegaMenuZones, getNavigationItems } from '@/services/tour-service';
import { useTheme } from '@/hooks/use-theme';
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
import { BrandLogo } from '@/components/shared/BrandLogo';
import { ThemeSwitcher } from '@/components/shared/ThemeSwitcher';
import { EnquiryDrawer } from '@/features/enquiry/EnquiryDrawer';

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { theme, toggleTheme, mounted } = useTheme();

  const headerNavItems = React.useMemo(() => getNavigationItems(), []);
  const megaMenuZones = React.useMemo(() => getMegaMenuZones(), []);

  const [scrolled, setScrolled] = React.useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);
  const [selectedCircuit, setSelectedCircuit] = React.useState<string | undefined>(undefined);
  const [selectedRegion, setSelectedRegion] = React.useState<IndiaRegion | undefined>(undefined);

  const megaMenuTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaMenuTriggerRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled && !megaMenuOpen;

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
        className={cn(
          'z-40 w-full transition-colors duration-200',
          isHome ? 'fixed top-0 inset-x-0' : 'sticky top-0',
          isTransparent
            ? 'bg-gradient-to-b from-black/65 via-black/35 to-transparent text-white border-b border-white/15'
            : 'bg-background/95 backdrop-blur-md text-foreground border-b border-border shadow-xs'
        )}
      >
        {/* Desktop Utility Bar */}
        <div
          className={cn(
            'hidden lg:block border-b text-[11px] transition-colors duration-200',
            isTransparent
              ? 'border-white/15 bg-black/25 text-white/85'
              : 'border-border bg-surface text-muted-foreground'
          )}
        >
          <div className="mx-auto flex h-8 max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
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
                className={cn(
                  'inline-flex items-center gap-1.5 font-semibold tabular-nums hover:underline',
                  isTransparent ? 'text-white' : 'text-foreground'
                )}
              >
                <Phone className="h-3 w-3" aria-hidden="true" />
                <span>{BRAND.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="relative mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0">
            <BrandLogo inverted={isTransparent} />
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
                        isTransparent
                          ? 'text-white/90 hover:text-white'
                          : 'text-muted-foreground hover:text-foreground',
                        isActive && (isTransparent ? 'text-white underline' : 'text-foreground underline')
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
                    'whitespace-nowrap shrink-0 py-2 transition-colors underline-offset-4 hover:underline',
                    isTransparent
                      ? 'text-white/90 hover:text-white'
                      : 'text-muted-foreground hover:text-foreground',
                    isActive && (isTransparent ? 'text-white underline' : 'text-foreground underline')
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Theme Switcher + Plan Your Trip + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === 'royal-midnight'
                  ? 'Switch to Incredible India light theme'
                  : 'Switch to Royal Midnight dark theme'
              }
              title={
                mounted && theme === 'royal-midnight'
                  ? 'Theme: Royal Midnight (click to switch)'
                  : 'Theme: Incredible India (click to switch)'
              }
              className={cn(
                'hidden sm:inline-flex h-9 md:min-w-[138px] items-center justify-center gap-1.5 rounded-md border px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                isTransparent
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-border bg-surface text-foreground hover:bg-muted'
              )}
            >
              {mounted && theme === 'royal-midnight' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span className="hidden md:inline">Royal Midnight</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span className="hidden md:inline">Incredible India</span>
                </>
              )}
            </button>

            <Button
              type="button"
              variant={isTransparent ? 'accent' : 'primary'}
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
              className={cn(
                'xl:hidden',
                isTransparent && 'border-white/30 bg-white/10 text-white hover:bg-white/20'
              )}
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
            className="hidden xl:block border-t border-border bg-surface-elevated text-foreground shadow-lg"
          >
            <div className="mx-auto max-w-[1380px] px-8 py-7">
              <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                <div>
                  <p className="font-display text-lg font-semibold text-foreground">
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
                    className="rounded-md border border-border bg-surface/60 p-4 space-y-2.5"
                  >
                    <div className="flex items-baseline justify-between gap-2 border-b border-border pb-2">
                      <h3 className="font-display text-base font-semibold text-foreground">
                        {zone.zone}
                      </h3>
                      <span className="font-devanagari text-xs text-secondary-accent dark:text-accent">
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
        <DrawerContent side="left" className="w-[calc(100vw-2rem)] sm:max-w-sm">
          <DrawerHeader>
            <DrawerTitle>
              <BrandLogo showTagline />
            </DrawerTitle>
            <DrawerDescription className="sr-only">
              Browse domestic India tours, destination guides, theme preferences, and enquiry tools.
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
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-surface'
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
                  className="rounded-sm border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-4 border-t border-border pt-4">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground">Display Theme</p>
              <ThemeSwitcher className="w-full justify-between" />
            </div>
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
                className="inline-flex items-center gap-2 font-semibold text-foreground hover:underline tabular-nums"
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

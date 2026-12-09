import Link from 'next/link';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { FOOTER_LINKS } from '@/data/navigation';
import { Container } from '@/components/ui/section';
import { BrandLogo } from '@/components/shared/BrandLogo';

export function SiteFooter() {
  return (
    <footer className="border-t border-navy bg-navy text-navy-foreground">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo inverted showTagline />
            <p className="font-devanagari text-sm font-medium text-heritage-gold">
              {BRAND.hindiTagline}
            </p>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Dedicated exclusively to All-India domestic tourism from our headquarters in{' '}
              {BRAND.headquarters.fullLocation}. Every itinerary is overseen personally under{' '}
              {BRAND.management} management.
            </p>
          </div>

          {/* Important Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-heritage-gold">
              Important Pages
            </h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.importantPages.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/75 hover:text-heritage-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destination Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-heritage-gold">
              Categories
            </h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.destinationCategories.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/75 hover:text-heritage-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Travel Support */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-heritage-gold">
              Travel Support
            </h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.travelSupport.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/75 hover:text-heritage-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & WhatsApp */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-heritage-gold">
              Ranchi Desk
            </h2>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-heritage-gold" aria-hidden="true" />
                <span>{BRAND.headquarters.fullLocation}</span>
              </li>
              <li>
                <a
                  href={`tel:${BRAND.contact.phoneRaw}`}
                  className="inline-flex items-center gap-2 hover:text-heritage-gold transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-heritage-gold" aria-hidden="true" />
                  <span>{BRAND.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-heritage-gold transition-colors tabular-nums"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-heritage-gold" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs text-white/70">
                <Clock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-heritage-gold/80" aria-hidden="true" />
                <span>{BRAND.contact.deskHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} {BRAND.name} · Managed by {BRAND.management}. {BRAND.scope}.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {FOOTER_LINKS.legal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-heritage-gold transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';

export function FloatingContactBar() {
  const pathname = usePathname();
  const isTourDetailPage = pathname.startsWith('/tours/');

  return (
    <div
      aria-label="Quick contact actions"
      className={
        isTourDetailPage
          ? 'hidden lg:flex fixed bottom-4 right-4 z-30 items-center gap-2'
          : 'fixed bottom-4 right-4 z-30 flex items-center gap-2'
      }
    >
      <a
        href={`tel:${BRAND.contact.phoneRaw}`}
        aria-label={`Call ${BRAND.name} at ${BRAND.contact.phoneDisplay}`}
        className="inline-flex h-11 items-center gap-2 rounded-md border border-border-strong bg-surface-elevated px-3.5 text-xs font-semibold text-foreground shadow-md hover:bg-surface transition-colors tabular-nums"
      >
        <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
        <span className="hidden sm:inline">Call Desk</span>
      </a>

      <a
        href={`https://wa.me/${BRAND.contact.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${BRAND.name}`}
        className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow-md hover:opacity-92 transition-opacity"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}

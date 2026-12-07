'use client';

import * as React from 'react';
import { Check, CheckCircle2, Copy, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import type { EnquirySubmissionConfirmation } from '@/services/enquiry.service';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface EnquirySuccessDialogProps {
  confirmation: EnquirySubmissionConfirmation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EnquirySuccessDialog({
  confirmation,
  open,
  onOpenChange,
}: EnquirySuccessDialogProps) {
  const [copiedRef, setCopiedRef] = React.useState(false);

  if (!confirmation) return null;

  const handleCopyRef = async () => {
    try {
      await navigator.clipboard.writeText(confirmation.referenceNumber);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-1.5rem)] max-w-lg p-5 sm:p-6">
        <DialogHeader>
          <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
            Enquiry Recorded · {BRAND.name} ({BRAND.management})
          </p>
          <DialogTitle className="text-xl sm:text-2xl">
            Enquiry Submitted Successfully
          </DialogTitle>
          <DialogDescription className="text-sm text-foreground pt-1">
            Thank you for your enquiry! Our travel team will contact you shortly to discuss your
            journey.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          <div className="rounded-lg border border-border bg-surface p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  Enquiry Reference Number
                </p>
                <p className="font-mono text-base sm:text-lg font-bold tracking-wide text-foreground tabular-nums">
                  {confirmation.referenceNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyRef}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-2.5 text-xs font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                {copiedRef ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Ref</span>
                  </>
                )}
              </button>
            </div>

            <div className="border-t border-border pt-2.5 text-xs text-muted-foreground space-y-1">
              <p>
                <span className="font-medium text-foreground">Selected Summary:</span>{' '}
                {confirmation.summaryTitle}
              </p>
              <p className="text-[11px] break-all">
                Tracking ID: <span className="font-mono">{confirmation.id}</span>
              </p>
            </div>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Want faster assistance on dates, custom hotels, or group transport from{' '}
            {BRAND.headquarters.city}? Connect directly with our travel planners below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button
              asChild
              variant="primary"
              size="md"
              className="w-full whitespace-normal text-center h-auto min-h-10 py-2"
            >
              <a href={confirmation.callUrl} className="tabular-nums">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Now ({BRAND.contact.phoneDisplay})</span>
              </a>
            </Button>

            <Button
              asChild
              variant="accent"
              size="md"
              className="w-full whitespace-normal text-center h-auto min-h-10 py-2"
            >
              <a
                href={confirmation.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Continue on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

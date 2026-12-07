'use client';

import { AlertTriangle, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import { BRAND } from '@/data/brand';
import type { EnquirySubmissionError } from '@/services/enquiry.service';
import { Button } from '@/components/ui/button';

interface EnquiryErrorAlertProps {
  error: EnquirySubmissionError;
  whatsappFallbackUrl: string;
  callUrl: string;
  isRetrying: boolean;
  onRetry?: () => void;
}

export function EnquiryErrorAlert({
  error,
  whatsappFallbackUrl,
  callUrl,
  isRetrying,
  onRetry,
}: EnquiryErrorAlertProps) {
  const showRetryButton = Boolean(onRetry) && error.code !== 'MISSING_CONFIG';

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={
        error.outcomeUncertain
          ? 'rounded-lg border border-amber-500/50 bg-amber-500/10 p-4 space-y-3 text-xs sm:text-sm'
          : 'rounded-lg border border-destructive/40 bg-destructive/10 p-4 space-y-3 text-xs sm:text-sm'
      }
    >
      <div className="flex items-start gap-2.5">
        <AlertTriangle
          className={
            error.outcomeUncertain
              ? 'h-4 w-4 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5'
              : 'h-4 w-4 text-destructive shrink-0 mt-0.5'
          }
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="font-semibold text-foreground">
            {error.outcomeUncertain
              ? 'Submission Outcome Uncertain — Warning'
              : 'Enquiry Submission Failed'}
          </p>
          <p className="text-muted-foreground leading-relaxed">{error.message}</p>
          {error.outcomeUncertain && (
            <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300 leading-relaxed">
              Your previous attempt may already have been received before the connection dropped.
              Please retry only if you wish to resend, or share your enquiry on WhatsApp to avoid
              duplicate entries.
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        {showRetryButton && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isRetrying}
            onClick={onRetry}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isRetrying ? 'Retrying...' : 'Retry Submission'}</span>
          </Button>
        )}

        <Button asChild variant="accent" size="sm">
          <a href={whatsappFallbackUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Send via WhatsApp Instead</span>
          </a>
        </Button>

        <Button asChild variant="outline" size="sm">
          <a href={callUrl} className="tabular-nums">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call {BRAND.contact.phoneDisplay}</span>
          </a>
        </Button>
      </div>
    </div>
  );
}

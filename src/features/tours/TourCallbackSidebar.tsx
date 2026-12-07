'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { formatDuration } from '@/lib/format';
import {
  ACCOMMODATION_PREFERENCES,
  tourEnquirySchema,
  type TourEnquirySchemaInput,
} from '@/lib/validators';
import {
  EnquirySubmissionError,
  buildFallbackWhatsAppMessage,
  buildWhatsAppEnquiryUrl,
  generateEnquiryUuid,
  getDirectCallUrl,
  submitEnquiry,
  type EnquirySubmissionConfirmation,
  type SubmitEnquiryPayload,
} from '@/services/enquiry.service';
import type { TourPackage } from '@/types/travel';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input, Label, Select } from '@/components/ui/input';
import { EnquiryErrorAlert } from '@/features/enquiry/EnquiryErrorAlert';
import { EnquirySuccessDialog } from '@/features/enquiry/EnquirySuccessDialog';

interface TourCallbackSidebarProps {
  tour: TourPackage;
}

function addDaysIso(baseIso: string, deltaDays: number): string {
  const [y, m, d] = baseIso.split('-').map(Number);
  if (!y || !m || !d) return baseIso;
  const dt = new Date(Date.UTC(y, m - 1, d + Math.max(0, deltaDays)));
  return dt.toISOString().split('T')[0] ?? baseIso;
}

export function TourCallbackSidebar({ tour }: TourCallbackSidebarProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const submittingRef = React.useRef(false);
  const attemptIdRef = React.useRef<string | null>(null);

  const [submitError, setSubmitError] = React.useState<EnquirySubmissionError | null>(null);
  const [confirmation, setConfirmation] = React.useState<EnquirySubmissionConfirmation | null>(null);
  const [successOpen, setSuccessOpen] = React.useState(false);

  const defaultDepartureDate = React.useMemo(() => {
    const dt = new Date();
    dt.setDate(dt.getDate() + 21);
    return dt.toISOString().split('T')[0] ?? '2027-01-15';
  }, []);

  const defaultReturnDate = React.useMemo(() => {
    const tripDays = tour.duration.isFlexible ? 6 : tour.duration.days;
    return addDaysIso(defaultDepartureDate, Math.max(1, tripDays - 1));
  }, [defaultDepartureDate, tour.duration.days, tour.duration.isFlexible]);

  const durationStr = React.useMemo(
    () =>
      formatDuration(
        tour.duration.days,
        tour.duration.nights,
        tour.duration.isFlexible
      ),
    [tour.duration]
  );

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setValue,
    reset,
    formState: { errors },
  } = useForm<TourEnquirySchemaInput>({
    resolver: zodResolver(tourEnquirySchema),
    mode: 'onBlur',
    defaultValues: {
      tourTitle: tour.title,
      tourSlug: tour.slug,
      tourDuration: durationStr,
      departureCity: 'Ranchi',
      departureDate: defaultDepartureDate,
      returnDate: defaultReturnDate,
      adults: 2,
      children: 0,
      rooms: 1,
      accommodationTier: ACCOMMODATION_PREFERENCES[1],
      fullName: '',
      phone: '',
      email: '',
      specialRequirements: '',
      privacyConsent: false,
      websiteTrap: '',
    },
  });

  const watchedDepartureDate = watch('departureDate');

  React.useEffect(() => {
    if (!tour.duration.isFlexible && watchedDepartureDate) {
      setValue(
        'returnDate',
        addDaysIso(watchedDepartureDate, Math.max(1, tour.duration.days - 1)),
        { shouldValidate: true }
      );
    }
  }, [watchedDepartureDate, tour.duration.days, tour.duration.isFlexible, setValue]);

  const liveValues = watch();

  const fallbackWhatsappUrl = React.useMemo(() => {
    const payload: SubmitEnquiryPayload = {
      enquiryType: 'tour_enquiry',
      input: liveValues,
    };
    return buildWhatsAppEnquiryUrl(buildFallbackWhatsAppMessage(payload));
  }, [liveValues]);

  const executeSubmission = React.useCallback(
    async (values: TourEnquirySchemaInput, reusePendingId = false) => {
      if (submittingRef.current) return;
      submittingRef.current = true;
      setIsSubmitting(true);
      setSubmitError(null);

      if (!reusePendingId || !attemptIdRef.current) {
        attemptIdRef.current = generateEnquiryUuid();
      }

      const payload: SubmitEnquiryPayload = {
        enquiryType: 'tour_enquiry',
        input: {
          ...values,
          tourTitle: tour.title,
          tourSlug: tour.slug,
          tourDuration: durationStr,
        },
      };

      try {
        const result = await submitEnquiry(payload, attemptIdRef.current);
        attemptIdRef.current = null;
        setConfirmation(result);
        setSuccessOpen(true);
        reset({
          tourTitle: tour.title,
          tourSlug: tour.slug,
          tourDuration: durationStr,
          departureCity: 'Ranchi',
          departureDate: defaultDepartureDate,
          returnDate: defaultReturnDate,
          adults: 2,
          children: 0,
          rooms: 1,
          accommodationTier: ACCOMMODATION_PREFERENCES[1],
          fullName: '',
          phone: '',
          email: '',
          specialRequirements: '',
          privacyConsent: false,
          websiteTrap: '',
        });
      } catch (err) {
        if (err instanceof EnquirySubmissionError) {
          setSubmitError(err);
        } else {
          setSubmitError(
            new EnquirySubmissionError(
              'Unable to submit your tour enquiry right now. Please retry or continue via WhatsApp.',
              'NETWORK_ERROR',
              true
            )
          );
        }
      } finally {
        submittingRef.current = false;
        setIsSubmitting(false);
      }
    },
    [defaultDepartureDate, defaultReturnDate, durationStr, reset, tour.slug, tour.title]
  );

  const onSubmit = (values: TourEnquirySchemaInput) => {
    void executeSubmission(values, false);
  };

  const handleRetry = () => {
    void executeSubmission(getValues(), true);
  };

  return (
    <>
      <aside id="sidebar-enquiry" aria-label="Tour enquiry and callback panel">
        <Card variant="elevated" padding="md" className="space-y-4">
          {/* Price On Request & Availability Header */}
          <div className="border-b border-border pb-3.5 space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Package Tariff
              </p>
              <span className="text-xs font-medium text-secondary-accent dark:text-accent">
                {tour.availabilityStatus}
              </span>
            </div>
            <p className="font-display text-2xl font-semibold text-foreground">
              Price {tour.pricingStatus}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Tailored quote prepared by our Ranchi MSR desk based on travel
              dates, stay tier, and transport choice.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
            <input type="hidden" {...register('tourTitle')} />
            <input type="hidden" {...register('tourSlug')} />
            <input type="hidden" {...register('tourDuration')} />

            {/* Hidden honeypot field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="sb-website-trap">Leave blank</label>
              <input
                id="sb-website-trap"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register('websiteTrap')}
              />
            </div>

            <div>
              <Label htmlFor="sb-departure-city">Departure City (Default Ranchi)</Label>
              <Input
                id="sb-departure-city"
                autoComplete="address-level2"
                placeholder="Ranchi, Jharkhand"
                aria-invalid={Boolean(errors.departureCity)}
                aria-describedby={errors.departureCity ? 'sb-departure-city-error' : undefined}
                {...register('departureCity')}
              />
              {errors.departureCity && (
                <p
                  id="sb-departure-city-error"
                  role="alert"
                  className="mt-1 text-xs text-destructive"
                >
                  {errors.departureCity.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="sb-date">Departure Date</Label>
                <Input
                  id="sb-date"
                  type="date"
                  aria-invalid={Boolean(errors.departureDate)}
                  aria-describedby={errors.departureDate ? 'sb-date-error' : undefined}
                  {...register('departureDate')}
                />
                {errors.departureDate && (
                  <p id="sb-date-error" role="alert" className="mt-1 text-xs text-destructive">
                    {errors.departureDate.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="sb-return-date">Return Date</Label>
                <Input
                  id="sb-return-date"
                  type="date"
                  aria-invalid={Boolean(errors.returnDate)}
                  aria-describedby={errors.returnDate ? 'sb-return-date-error' : undefined}
                  {...register('returnDate')}
                />
                {errors.returnDate && (
                  <p id="sb-return-date-error" role="alert" className="mt-1 text-xs text-destructive">
                    {errors.returnDate.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <Label htmlFor="sb-adults">Adults</Label>
                <Input
                  id="sb-adults"
                  type="number"
                  min={1}
                  max={40}
                  className="tabular-nums"
                  aria-invalid={Boolean(errors.adults)}
                  aria-describedby={errors.adults ? 'sb-adults-error' : undefined}
                  {...register('adults', { valueAsNumber: true })}
                />
                {errors.adults && (
                  <p id="sb-adults-error" role="alert" className="mt-1 text-xs text-destructive">
                    {errors.adults.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="sb-children">Children</Label>
                <Input
                  id="sb-children"
                  type="number"
                  min={0}
                  max={25}
                  className="tabular-nums"
                  aria-invalid={Boolean(errors.children)}
                  aria-describedby={errors.children ? 'sb-children-error' : undefined}
                  {...register('children', { valueAsNumber: true })}
                />
                {errors.children && (
                  <p id="sb-children-error" role="alert" className="mt-1 text-xs text-destructive">
                    {errors.children.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="sb-rooms">Rooms</Label>
                <Input
                  id="sb-rooms"
                  type="number"
                  min={1}
                  max={25}
                  className="tabular-nums"
                  aria-invalid={Boolean(errors.rooms)}
                  aria-describedby={errors.rooms ? 'sb-rooms-error' : undefined}
                  {...register('rooms', { valueAsNumber: true })}
                />
                {errors.rooms && (
                  <p id="sb-rooms-error" role="alert" className="mt-1 text-xs text-destructive">
                    {errors.rooms.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="sb-room">Stay Preference</Label>
              <Select
                id="sb-room"
                aria-invalid={Boolean(errors.accommodationTier)}
                aria-describedby={errors.accommodationTier ? 'sb-room-error' : undefined}
                {...register('accommodationTier')}
              >
                {ACCOMMODATION_PREFERENCES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
              {errors.accommodationTier && (
                <p id="sb-room-error" role="alert" className="mt-1 text-xs text-destructive">
                  {errors.accommodationTier.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="sb-name">Your Full Name</Label>
              <Input
                id="sb-name"
                autoComplete="name"
                placeholder="e.g. Anupam Kumar"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'sb-name-error' : undefined}
                {...register('fullName')}
              />
              {errors.fullName && (
                <p id="sb-name-error" role="alert" className="mt-1 text-xs text-destructive">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="sb-phone">Indian Mobile Number</Label>
              <Input
                id="sb-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 91555 06500"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'sb-phone-error' : undefined}
                {...register('phone')}
              />
              {errors.phone && (
                <p id="sb-phone-error" role="alert" className="mt-1 text-xs text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="sb-email">Email (Optional)</Label>
              <Input
                id="sb-email"
                type="email"
                autoComplete="email"
                placeholder="name@example.in"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'sb-email-error' : undefined}
                {...register('email')}
              />
              {errors.email && (
                <p id="sb-email-error" role="alert" className="mt-1 text-xs text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5 rounded-md border border-border bg-surface p-2.5">
              <label
                htmlFor="sb-privacy-consent"
                className="flex items-start gap-2 text-[11px] text-muted-foreground cursor-pointer"
              >
                <input
                  id="sb-privacy-consent"
                  type="checkbox"
                  className="mt-0.5 h-3.5 w-3.5 rounded border-input accent-primary shrink-0 cursor-pointer"
                  aria-invalid={Boolean(errors.privacyConsent)}
                  aria-describedby={errors.privacyConsent ? 'sb-privacy-error' : undefined}
                  {...register('privacyConsent')}
                />
                <span className="leading-relaxed">
                  I consent to storing my enquiry details for travel-related communication with{' '}
                  {BRAND.name}.
                </span>
              </label>
              {errors.privacyConsent && (
                <p id="sb-privacy-error" role="alert" className="text-[11px] text-destructive pl-5">
                  {errors.privacyConsent.message}
                </p>
              )}
            </div>

            {submitError && (
              <EnquiryErrorAlert
                error={submitError}
                whatsappFallbackUrl={fallbackWhatsappUrl}
                callUrl={getDirectCallUrl()}
                isRetrying={isSubmitting}
                onRetry={handleRetry}
              />
            )}

            <div className="space-y-2 pt-1">
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full whitespace-normal text-center h-auto min-h-10 py-2"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                    <span>Submitting Enquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Submit Tour Enquiry</span>
                  </>
                )}
              </Button>

              <Button
                asChild
                variant="accent"
                size="md"
                className="w-full whitespace-normal text-center h-auto min-h-10 py-2"
              >
                <a
                  href={fallbackWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Continue on WhatsApp
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="md"
                className="w-full whitespace-normal text-center h-auto min-h-10 py-2"
              >
                <a href={getDirectCallUrl()} className="tabular-nums">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Call to Confirm ({BRAND.contact.phoneDisplay})
                </a>
              </Button>
            </div>
          </form>

          <p className="text-[11px] text-muted-foreground border-t border-border pt-3 leading-relaxed">
            {BRAND.headquarters.fullLocation} · Managed by {BRAND.management} ·
            All bookings confirmed only in writing.
          </p>
        </Card>
      </aside>

      <EnquirySuccessDialog
        confirmation={confirmation}
        open={successOpen}
        onOpenChange={setSuccessOpen}
      />
    </>
  );
}

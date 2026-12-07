'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Phone, Send } from 'lucide-react';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { EnquiryErrorAlert } from '@/features/enquiry/EnquiryErrorAlert';
import { EnquirySuccessDialog } from '@/features/enquiry/EnquirySuccessDialog';

interface TourEnquiryModalProps {
  tour: TourPackage;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function addDaysIso(baseIso: string, deltaDays: number): string {
  const [y, m, d] = baseIso.split('-').map(Number);
  if (!y || !m || !d) return baseIso;
  const dt = new Date(Date.UTC(y, m - 1, d + Math.max(0, deltaDays)));
  return dt.toISOString().split('T')[0] ?? baseIso;
}

export function TourEnquiryModal({
  tour,
  open,
  onOpenChange,
}: TourEnquiryModalProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const submittingRef = React.useRef(false);
  const attemptIdRef = React.useRef<string | null>(null);

  const [submitError, setSubmitError] = React.useState<EnquirySubmissionError | null>(null);
  const [confirmation, setConfirmation] = React.useState<EnquirySubmissionConfirmation | null>(null);
  const [successOpen, setSuccessOpen] = React.useState(false);

  const durationLabel = React.useMemo(
    () =>
      formatDuration(
        tour.duration.days,
        tour.duration.nights,
        tour.duration.isFlexible
      ),
    [tour.duration]
  );

  const defaultDate = React.useMemo(() => {
    const dt = new Date();
    dt.setDate(dt.getDate() + 21);
    return dt.toISOString().split('T')[0] ?? '2027-01-15';
  }, []);

  const defaultReturnDate = React.useMemo(() => {
    const tripDays = tour.duration.isFlexible ? 6 : tour.duration.days;
    return addDaysIso(defaultDate, Math.max(1, tripDays - 1));
  }, [defaultDate, tour.duration.days, tour.duration.isFlexible]);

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
      tourDuration: durationLabel,
      fullName: '',
      phone: '',
      email: '',
      departureCity: 'Ranchi',
      departureDate: defaultDate,
      returnDate: defaultReturnDate,
      adults: 2,
      children: 0,
      rooms: 1,
      accommodationTier: ACCOMMODATION_PREFERENCES[1],
      specialRequirements: '',
      privacyConsent: false,
      websiteTrap: '',
    },
  });

  React.useEffect(() => {
    reset((prev) => ({
      ...prev,
      tourTitle: tour.title,
      tourSlug: tour.slug,
      tourDuration: durationLabel,
    }));
    setSubmitError(null);
  }, [tour.title, tour.slug, durationLabel, reset]);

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
          tourDuration: durationLabel,
        },
      };

      try {
        const result = await submitEnquiry(payload, attemptIdRef.current);
        attemptIdRef.current = null;
        reset({
          tourTitle: tour.title,
          tourSlug: tour.slug,
          tourDuration: durationLabel,
          fullName: '',
          phone: '',
          email: '',
          departureCity: 'Ranchi',
          departureDate: defaultDate,
          returnDate: defaultReturnDate,
          adults: 2,
          children: 0,
          rooms: 1,
          accommodationTier: ACCOMMODATION_PREFERENCES[1],
          specialRequirements: '',
          privacyConsent: false,
          websiteTrap: '',
        });
        onOpenChange(false);
        setConfirmation(result);
        setSuccessOpen(true);
      } catch (err) {
        if (err instanceof EnquirySubmissionError) {
          setSubmitError(err);
        } else {
          setSubmitError(
            new EnquirySubmissionError(
              'Unable to submit your enquiry right now. Please retry or send your details via WhatsApp.',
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
    [defaultDate, defaultReturnDate, durationLabel, onOpenChange, reset, tour.slug, tour.title]
  );

  const onSubmit = (values: TourEnquirySchemaInput) => {
    void executeSubmission(values, false);
  };

  const handleRetry = () => {
    void executeSubmission(getValues(), true);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="w-[calc(100vw-1.5rem)] max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-6">
          <DialogHeader>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
              Package-Specific Enquiry Modal · Price {tour.pricingStatus}
            </p>
            <DialogTitle>{tour.title}</DialogTitle>
            <DialogDescription>
              {durationLabel} · Joining at {tour.proposedJoiningPoint} · Prepared for{' '}
              {BRAND.name} ({BRAND.management} Desk, Ranchi)
            </DialogDescription>
          </DialogHeader>

          <div className="pt-4">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <input type="hidden" {...register('tourTitle')} />
              <input type="hidden" {...register('tourSlug')} />
              <input type="hidden" {...register('tourDuration')} />

              <div className="sr-only" aria-hidden="true">
                <label htmlFor="tm-website-trap">Leave blank</label>
                <input
                  id="tm-website-trap"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('websiteTrap')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tm-name">Full Name</Label>
                  <Input
                    id="tm-name"
                    autoComplete="name"
                    placeholder="e.g. Sanjay Prasad"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'tm-name-error' : undefined}
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <p id="tm-name-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="tm-phone">Indian Mobile Number</Label>
                  <Input
                    id="tm-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 91555 06500"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'tm-phone-error' : undefined}
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <p id="tm-phone-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="tm-departure">Departure City</Label>
                  <Input
                    id="tm-departure"
                    autoComplete="address-level2"
                    placeholder="Ranchi, Jharkhand"
                    aria-invalid={Boolean(errors.departureCity)}
                    aria-describedby={errors.departureCity ? 'tm-departure-error' : undefined}
                    {...register('departureCity')}
                  />
                  {errors.departureCity && (
                    <p
                      id="tm-departure-error"
                      role="alert"
                      className="mt-1 text-xs text-destructive"
                    >
                      {errors.departureCity.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="tm-date">Departure Date</Label>
                  <Input
                    id="tm-date"
                    type="date"
                    aria-invalid={Boolean(errors.departureDate)}
                    aria-describedby={errors.departureDate ? 'tm-date-error' : undefined}
                    {...register('departureDate')}
                  />
                  {errors.departureDate && (
                    <p id="tm-date-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.departureDate.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="tm-return-date">Return Date</Label>
                  <Input
                    id="tm-return-date"
                    type="date"
                    aria-invalid={Boolean(errors.returnDate)}
                    aria-describedby={errors.returnDate ? 'tm-return-date-error' : undefined}
                    {...register('returnDate')}
                  />
                  {errors.returnDate && (
                    <p
                      id="tm-return-date-error"
                      role="alert"
                      className="mt-1 text-xs text-destructive"
                    >
                      {errors.returnDate.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <div>
                  <Label htmlFor="tm-adults">Adults</Label>
                  <Input
                    id="tm-adults"
                    type="number"
                    min={1}
                    max={40}
                    className="tabular-nums"
                    aria-invalid={Boolean(errors.adults)}
                    aria-describedby={errors.adults ? 'tm-adults-error' : undefined}
                    {...register('adults', { valueAsNumber: true })}
                  />
                  {errors.adults && (
                    <p id="tm-adults-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.adults.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="tm-children">Children</Label>
                  <Input
                    id="tm-children"
                    type="number"
                    min={0}
                    max={25}
                    className="tabular-nums"
                    aria-invalid={Boolean(errors.children)}
                    aria-describedby={errors.children ? 'tm-children-error' : undefined}
                    {...register('children', { valueAsNumber: true })}
                  />
                  {errors.children && (
                    <p
                      id="tm-children-error"
                      role="alert"
                      className="mt-1 text-xs text-destructive"
                    >
                      {errors.children.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="tm-rooms">Rooms</Label>
                  <Input
                    id="tm-rooms"
                    type="number"
                    min={1}
                    max={25}
                    className="tabular-nums"
                    aria-invalid={Boolean(errors.rooms)}
                    aria-describedby={errors.rooms ? 'tm-rooms-error' : undefined}
                    {...register('rooms', { valueAsNumber: true })}
                  />
                  {errors.rooms && (
                    <p id="tm-rooms-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.rooms.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tm-tier">Stay Category Preference</Label>
                  <Select
                    id="tm-tier"
                    aria-invalid={Boolean(errors.accommodationTier)}
                    aria-describedby={errors.accommodationTier ? 'tm-tier-error' : undefined}
                    {...register('accommodationTier')}
                  >
                    {ACCOMMODATION_PREFERENCES.map((pref) => (
                      <option key={pref} value={pref}>
                        {pref}
                      </option>
                    ))}
                  </Select>
                  {errors.accommodationTier && (
                    <p id="tm-tier-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.accommodationTier.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="tm-email">Email (Optional)</Label>
                  <Input
                    id="tm-email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@example.in"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'tm-email-error' : undefined}
                    {...register('email')}
                  />
                  {errors.email && (
                    <p id="tm-email-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="tm-notes">
                  Special Requirements (Dietary, Seniors, Vehicle)
                </Label>
                <Textarea
                  id="tm-notes"
                  placeholder="Ground-floor room preference, Jain/pure veg food, train pickup timing..."
                  aria-invalid={Boolean(errors.specialRequirements)}
                  aria-describedby={errors.specialRequirements ? 'tm-notes-error' : undefined}
                  {...register('specialRequirements')}
                />
                {errors.specialRequirements && (
                  <p id="tm-notes-error" role="alert" className="mt-1 text-xs text-destructive">
                    {errors.specialRequirements.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 rounded-md border border-border bg-surface p-3">
                <label
                  htmlFor="tm-privacy-consent"
                  className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer"
                >
                  <input
                    id="tm-privacy-consent"
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-input accent-primary shrink-0 cursor-pointer"
                    aria-invalid={Boolean(errors.privacyConsent)}
                    aria-describedby={errors.privacyConsent ? 'tm-privacy-error' : undefined}
                    {...register('privacyConsent')}
                  />
                  <span className="leading-relaxed">
                    I agree that my enquiry details will be stored and used by{' '}
                    <strong className="text-foreground">{BRAND.name}</strong> ({BRAND.management}{' '}
                    Management) for travel-related communication regarding this tour.
                  </span>
                </label>
                {errors.privacyConsent && (
                  <p id="tm-privacy-error" role="alert" className="text-xs text-destructive pl-6">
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

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                <a
                  href={getDirectCallUrl()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call {BRAND.contact.phoneDisplay}
                </a>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="max-w-full whitespace-normal text-center h-auto min-h-10 py-2"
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
                </div>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      <EnquirySuccessDialog
        confirmation={confirmation}
        open={successOpen}
        onOpenChange={setSuccessOpen}
      />
    </>
  );
}

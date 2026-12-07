'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Send } from 'lucide-react';
import { BRAND } from '@/data/brand';
import {
  INDIA_REGIONS,
  enquirySchema,
  type EnquirySchemaInput,
} from '@/lib/validators';
import { getAllTours } from '@/services/tour-service';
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
import { Button } from '@/components/ui/button';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { EnquiryErrorAlert } from '@/features/enquiry/EnquiryErrorAlert';
import { EnquirySuccessDialog } from '@/features/enquiry/EnquirySuccessDialog';

interface EnquiryFormProps {
  defaultCircuit?: string;
  defaultRegion?: (typeof INDIA_REGIONS)[number];
  onSubmitted?: (result: EnquirySubmissionConfirmation) => void;
}

const TRAVEL_MONTHS = [
  'January 2027',
  'February 2027',
  'March 2027',
  'April 2027',
  'May 2027',
  'June 2027',
  'September 2027',
  'October 2027',
  'November 2027',
  'December 2027',
];

export function EnquiryForm({
  defaultCircuit,
  defaultRegion,
  onSubmitted,
}: EnquiryFormProps) {
  const tours = React.useMemo(() => getAllTours(), []);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const submittingRef = React.useRef(false);
  const attemptIdRef = React.useRef<string | null>(null);

  const [submitError, setSubmitError] = React.useState<EnquirySubmissionError | null>(null);
  const [confirmation, setConfirmation] = React.useState<EnquirySubmissionConfirmation | null>(null);
  const [successOpen, setSuccessOpen] = React.useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    watch,
    reset,
    formState: { errors },
  } = useForm<EnquirySchemaInput>({
    resolver: zodResolver(enquirySchema),
    mode: 'onBlur',
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      departureCity: 'Ranchi',
      destinationRegion: defaultRegion ?? 'Jharkhand & East',
      preferredCircuit:
        defaultCircuit ?? tours[0]?.title ?? 'Apni Pasand Ka India Tour',
      travelMonth: TRAVEL_MONTHS[0] ?? 'January 2027',
      departureDate: '',
      returnDate: '',
      travellers: 2,
      notes: '',
      privacyConsent: false,
      websiteTrap: '',
    },
  });

  React.useEffect(() => {
    if (defaultCircuit || defaultRegion) {
      reset((prev) => ({
        ...prev,
        destinationRegion: defaultRegion ?? prev.destinationRegion,
        preferredCircuit: defaultCircuit ?? prev.preferredCircuit,
      }));
    }
  }, [defaultCircuit, defaultRegion, reset]);

  const buildPayloadFromValues = React.useCallback(
    (values: EnquirySchemaInput): SubmitEnquiryPayload => {
      const matchedTour = tours.find((t) => t.title === values.preferredCircuit);
      return {
        enquiryType: 'general_enquiry',
        input: values,
        matchedTourSlug: matchedTour?.slug,
      };
    },
    [tours]
  );

  const executeSubmission = React.useCallback(
    async (values: EnquirySchemaInput, reusePendingId = false) => {
      if (submittingRef.current) return;
      submittingRef.current = true;
      setIsSubmitting(true);
      setSubmitError(null);

      if (!reusePendingId || !attemptIdRef.current) {
        attemptIdRef.current = generateEnquiryUuid();
      }

      const payload = buildPayloadFromValues(values);

      try {
        const result = await submitEnquiry(payload, attemptIdRef.current);
        attemptIdRef.current = null;
        setConfirmation(result);
        setSuccessOpen(true);
        reset({
          fullName: '',
          phone: '',
          email: '',
          departureCity: 'Ranchi',
          destinationRegion: defaultRegion ?? 'Jharkhand & East',
          preferredCircuit:
            defaultCircuit ?? tours[0]?.title ?? 'Apni Pasand Ka India Tour',
          travelMonth: TRAVEL_MONTHS[0] ?? 'January 2027',
          departureDate: '',
          returnDate: '',
          travellers: 2,
          notes: '',
          privacyConsent: false,
          websiteTrap: '',
        });
        onSubmitted?.(result);
      } catch (err) {
        if (err instanceof EnquirySubmissionError) {
          setSubmitError(err);
        } else {
          setSubmitError(
            new EnquirySubmissionError(
              'Unable to submit your enquiry right now. Please retry or send your details directly on WhatsApp.',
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
    [buildPayloadFromValues, defaultCircuit, defaultRegion, onSubmitted, reset, tours]
  );

  const onSubmit = (values: EnquirySchemaInput) => {
    void executeSubmission(values, false);
  };

  const handleRetry = () => {
    void executeSubmission(getValues(), true);
  };

  const watchedValues = watch();
  const fallbackWhatsappUrl = React.useMemo(() => {
    const payload = buildPayloadFromValues(watchedValues);
    const msg = buildFallbackWhatsAppMessage(payload);
    return buildWhatsAppEnquiryUrl(msg);
  }, [buildPayloadFromValues, watchedValues]);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Basic automated spam honeypot (never displayed to real visitors) */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="ef-website-trap">Leave this field empty</label>
          <input
            id="ef-website-trap"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('websiteTrap')}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              autoComplete="name"
              placeholder="e.g. Rajesh Kumar Verma"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              {...register('fullName')}
            />
            {errors.fullName && (
              <p id="fullName-error" role="alert" className="mt-1 text-xs text-destructive">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="phone">Indian Mobile / WhatsApp</Label>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 91555 06500"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              {...register('phone')}
            />
            {errors.phone && (
              <p id="phone-error" role="alert" className="mt-1 text-xs text-destructive">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="departureCity">Departure City (India)</Label>
            <Input
              id="departureCity"
              autoComplete="address-level2"
              placeholder="Ranchi, Jharkhand"
              aria-invalid={Boolean(errors.departureCity)}
              aria-describedby={errors.departureCity ? 'departureCity-error' : undefined}
              {...register('departureCity')}
            />
            {errors.departureCity && (
              <p id="departureCity-error" role="alert" className="mt-1 text-xs text-destructive">
                {errors.departureCity.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="email">Email Address (Optional)</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.in"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              {...register('email')}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="mt-1 text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="destinationRegion">Domestic Region</Label>
            <Select
              id="destinationRegion"
              aria-invalid={Boolean(errors.destinationRegion)}
              aria-describedby={
                errors.destinationRegion ? 'destinationRegion-error' : undefined
              }
              {...register('destinationRegion')}
            >
              {INDIA_REGIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </Select>
            {errors.destinationRegion && (
              <p
                id="destinationRegion-error"
                role="alert"
                className="mt-1 text-xs text-destructive"
              >
                {errors.destinationRegion.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="preferredCircuit">Preferred India Tour Package</Label>
            <Select
              id="preferredCircuit"
              aria-invalid={Boolean(errors.preferredCircuit)}
              aria-describedby={
                errors.preferredCircuit ? 'preferredCircuit-error' : undefined
              }
              {...register('preferredCircuit')}
            >
              {tours.map((tour) => (
                <option key={tour.id} value={tour.title}>
                  {tour.order}. {tour.title}
                </option>
              ))}
            </Select>
            {errors.preferredCircuit && (
              <p
                id="preferredCircuit-error"
                role="alert"
                className="mt-1 text-xs text-destructive"
              >
                {errors.preferredCircuit.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="travelMonth">Preferred Travel Month</Label>
            <Select
              id="travelMonth"
              aria-invalid={Boolean(errors.travelMonth)}
              aria-describedby={errors.travelMonth ? 'travelMonth-error' : undefined}
              {...register('travelMonth')}
            >
              {TRAVEL_MONTHS.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </Select>
            {errors.travelMonth && (
              <p id="travelMonth-error" role="alert" className="mt-1 text-xs text-destructive">
                {errors.travelMonth.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="travellers">Number of Travellers</Label>
            <Input
              id="travellers"
              type="number"
              min={1}
              max={60}
              className="tabular-nums"
              aria-invalid={Boolean(errors.travellers)}
              aria-describedby={errors.travellers ? 'travellers-error' : undefined}
              {...register('travellers', { valueAsNumber: true })}
            />
            {errors.travellers && (
              <p id="travellers-error" role="alert" className="mt-1 text-xs text-destructive">
                {errors.travellers.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="ef-departureDate">Exact Departure Date (Optional)</Label>
            <Input
              id="ef-departureDate"
              type="date"
              aria-invalid={Boolean(errors.departureDate)}
              aria-describedby={errors.departureDate ? 'ef-departureDate-error' : undefined}
              {...register('departureDate')}
            />
            {errors.departureDate && (
              <p
                id="ef-departureDate-error"
                role="alert"
                className="mt-1 text-xs text-destructive"
              >
                {errors.departureDate.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="ef-returnDate">Expected Return Date (Optional)</Label>
            <Input
              id="ef-returnDate"
              type="date"
              aria-invalid={Boolean(errors.returnDate)}
              aria-describedby={errors.returnDate ? 'ef-returnDate-error' : undefined}
              {...register('returnDate')}
            />
            {errors.returnDate && (
              <p id="ef-returnDate-error" role="alert" className="mt-1 text-xs text-destructive">
                {errors.returnDate.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="notes">Trip Preferences or Custom Tour Details</Label>
          <Textarea
            id="notes"
            placeholder="Senior citizen comfort, hotel category preference, custom cities/days for Apni Pasand Ka India Tour, vegetarian dining..."
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={errors.notes ? 'notes-error' : undefined}
            {...register('notes')}
          />
          {errors.notes && (
            <p id="notes-error" role="alert" className="mt-1 text-xs text-destructive">
              {errors.notes.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5 rounded-md border border-border bg-surface p-3">
          <label
            htmlFor="ef-privacy-consent"
            className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer"
          >
            <input
              id="ef-privacy-consent"
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-input accent-primary shrink-0 cursor-pointer"
              aria-invalid={Boolean(errors.privacyConsent)}
              aria-describedby={errors.privacyConsent ? 'ef-privacy-error' : undefined}
              {...register('privacyConsent')}
            />
            <span className="leading-relaxed">
              I agree that my enquiry details will be stored and used by{' '}
              <strong className="text-foreground">{BRAND.name}</strong> ({BRAND.management}{' '}
              Management) strictly for travel-related communication regarding this trip.
            </span>
          </label>
          {errors.privacyConsent && (
            <p id="ef-privacy-error" role="alert" className="text-xs text-destructive pl-6">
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

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-muted-foreground">
            Pricing: On Request · Subject to Confirmation · {BRAND.management} Desk
          </p>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Travel Enquiry</span>
              </>
            )}
          </Button>
        </div>
      </form>

      <EnquirySuccessDialog
        confirmation={confirmation}
        open={successOpen}
        onOpenChange={setSuccessOpen}
      />
    </>
  );
}

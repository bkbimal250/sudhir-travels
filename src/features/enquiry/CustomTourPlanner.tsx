'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  Edit3,
  Info,
  Loader2,
  MapPin,
  RotateCcw,
  Send,
  UserCheck,
  Users,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { cn } from '@/lib/cn';
import {
  ACCOMMODATION_PREFERENCES,
  BUDGET_RANGES,
  CUSTOM_TRAVEL_CATEGORIES,
  MEAL_PREFERENCES,
  TRANSPORT_PREFERENCES,
  customTourPlannerSchema,
  isValidIsoDate,
  type CustomTourPlannerInput,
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
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { EnquiryErrorAlert } from '@/features/enquiry/EnquiryErrorAlert';
import { EnquirySuccessDialog } from '@/features/enquiry/EnquirySuccessDialog';

interface CustomTourPlannerProps {
  initialDestinations?: string;
}

const QUICK_DESTINATION_SUGGESTIONS = [
  'Kashi – Ayodhya – Prayagraj',
  'Char Dham Yatra',
  'Kashmir & Gulmarg',
  'Royal Rajasthan (Jaipur – Udaipur)',
  'Kerala Backwaters & Munnar',
  'Andaman Islands',
  'Assam – Meghalaya',
  'Jharkhand Waterfalls',
] as const;

const QUICK_DURATION_PRESETS = [
  { label: '3 Days / 2 Nights', offsetDays: 2 },
  { label: '5 Days / 4 Nights', offsetDays: 4 },
  { label: '7 Days / 6 Nights', offsetDays: 6 },
  { label: '10 Days / 9 Nights', offsetDays: 9 },
] as const;

const STEP_META = [
  {
    id: 1,
    title: 'Destination & Journey',
    shortLabel: 'Destination',
    icon: MapPin,
    fields: [
      'departureCity',
      'preferredDestinations',
      'travelCategory',
      'departureDate',
      'returnDate',
    ] as Array<keyof CustomTourPlannerInput>,
  },
  {
    id: 2,
    title: 'Travellers & Facilities',
    shortLabel: 'Travellers & Stay',
    icon: Users,
    fields: [
      'adults',
      'children',
      'seniorCitizens',
      'rooms',
      'accommodationPreference',
      'transportPreference',
      'budgetRange',
      'mealPreference',
    ] as Array<keyof CustomTourPlannerInput>,
  },
  {
    id: 3,
    title: 'Personal Information',
    shortLabel: 'Contact Details',
    icon: UserCheck,
    fields: [
      'fullName',
      'phone',
      'email',
      'specialRequirements',
      'privacyConsent',
    ] as Array<keyof CustomTourPlannerInput>,
  },
  {
    id: 4,
    title: 'Review & Submit',
    shortLabel: 'Review & Submit',
    icon: ClipboardCheck,
    fields: [] as Array<keyof CustomTourPlannerInput>,
  },
] as const;

function addDaysIso(baseIso: string, deltaDays: number): string {
  const [y, m, d] = baseIso.split('-').map(Number);
  if (!y || !m || !d) return baseIso;
  const dt = new Date(Date.UTC(y, m - 1, d + Math.max(0, deltaDays)));
  return dt.toISOString().split('T')[0] ?? baseIso;
}

export function CustomTourPlanner({
  initialDestinations = '',
}: CustomTourPlannerProps) {
  const [step, setStep] = React.useState<1 | 2 | 3 | 4>(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const submittingRef = React.useRef(false);
  const attemptIdRef = React.useRef<string | null>(null);

  const [submitError, setSubmitError] = React.useState<EnquirySubmissionError | null>(null);
  const [confirmation, setConfirmation] = React.useState<EnquirySubmissionConfirmation | null>(null);
  const [successOpen, setSuccessOpen] = React.useState(false);

  const stepHeadingRef = React.useRef<HTMLHeadingElement | null>(null);
  const hasNavigatedStepRef = React.useRef(false);

  React.useEffect(() => {
    if (!hasNavigatedStepRef.current) {
      hasNavigatedStepRef.current = true;
      return;
    }
    stepHeadingRef.current?.focus();
  }, [step]);

  const defaultDepartureDate = React.useMemo(() => {
    const dt = new Date();
    dt.setDate(dt.getDate() + 25);
    return dt.toISOString().split('T')[0] ?? '2027-02-01';
  }, []);

  const defaultReturnDate = React.useMemo(
    () => addDaysIso(defaultDepartureDate, 5),
    [defaultDepartureDate]
  );

  const {
    register,
    trigger,
    getValues,
    setValue,
    setError,
    watch,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomTourPlannerInput>({
    resolver: zodResolver(customTourPlannerSchema),
    mode: 'onBlur',
    defaultValues: {
      departureCity: 'Ranchi',
      preferredDestinations: initialDestinations,
      travelCategory: CUSTOM_TRAVEL_CATEGORIES[0],
      departureDate: defaultDepartureDate,
      returnDate: defaultReturnDate,
      adults: 2,
      children: 0,
      seniorCitizens: 0,
      rooms: 1,
      accommodationPreference: ACCOMMODATION_PREFERENCES[1],
      transportPreference: TRANSPORT_PREFERENCES[1],
      budgetRange: BUDGET_RANGES[1],
      mealPreference: MEAL_PREFERENCES[0],
      fullName: '',
      phone: '',
      email: '',
      specialRequirements: '',
      privacyConsent: false,
      websiteTrap: '',
    },
  });

  const watchedDestinations = watch('preferredDestinations');
  const watchedDepartureDate = watch('departureDate');
  const watchedReturnDate = watch('returnDate');
  const watchedValues = watch();

  const fallbackWhatsappUrl = React.useMemo(() => {
    const payload: SubmitEnquiryPayload = {
      enquiryType: 'custom_tour',
      input: watchedValues,
    };
    return buildWhatsAppEnquiryUrl(buildFallbackWhatsAppMessage(payload));
  }, [watchedValues]);

  const handleNextStep = async () => {
    const currentStepMeta = STEP_META.find((s) => s.id === step);
    if (!currentStepMeta) return;

    const valid = await trigger(currentStepMeta.fields);
    if (!valid) return;

    // Cross-field date check on Step 1 before advancing
    if (step === 1) {
      const dep = getValues('departureDate');
      const ret = getValues('returnDate');
      if (isValidIsoDate(dep) && isValidIsoDate(ret) && ret < dep) {
        setError('returnDate', {
          type: 'manual',
          message: 'Return date must not precede your departure date.',
        });
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      setSubmitError(null);
      setStep(4);
    }
  };

  const executeSubmission = React.useCallback(
    async (data: CustomTourPlannerInput, reusePendingId = false) => {
      if (submittingRef.current) return;
      submittingRef.current = true;
      setIsSubmitting(true);
      setSubmitError(null);

      if (!reusePendingId || !attemptIdRef.current) {
        attemptIdRef.current = generateEnquiryUuid();
      }

      const payload: SubmitEnquiryPayload = {
        enquiryType: 'custom_tour',
        input: data,
      };

      try {
        const result = await submitEnquiry(payload, attemptIdRef.current);
        attemptIdRef.current = null;
        setConfirmation(result);
        setSuccessOpen(true);
        reset();
        setStep(1);
      } catch (err) {
        if (err instanceof EnquirySubmissionError) {
          setSubmitError(err);
        } else {
          setSubmitError(
            new EnquirySubmissionError(
              'Unable to submit your custom tour enquiry right now. Please retry or continue via WhatsApp.',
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
    [reset]
  );

  const handleFinalSubmit = (data: CustomTourPlannerInput) => {
    void executeSubmission(data, false);
  };

  const handleRetry = () => {
    void executeSubmission(getValues(), true);
  };

  const handleAppendDestination = (place: string) => {
    const current = (getValues('preferredDestinations') || '').trim();
    if (!current) {
      setValue('preferredDestinations', place, { shouldValidate: true });
      return;
    }
    if (current.toLowerCase().includes(place.toLowerCase())) return;
    setValue('preferredDestinations', `${current}, ${place}`, {
      shouldValidate: true,
    });
  };

  const handleDurationPreset = (offsetDays: number) => {
    const base = isValidIsoDate(watchedDepartureDate)
      ? watchedDepartureDate
      : defaultDepartureDate;
    setValue('returnDate', addDaysIso(base, offsetDays), {
      shouldValidate: true,
    });
  };

  const handleStartFresh = () => {
    reset();
    setSubmitError(null);
    setStep(1);
  };

  return (
    <>
      <Card variant="elevated" padding="lg" className="space-y-6">
        {/* Multi-Step Progress Header */}
        <div className="space-y-4 border-b border-border pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary-accent dark:text-accent">
                Apni Pasand Ka India Tour · 4-Step Custom Planner
              </p>
              <h2
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-display text-2xl font-semibold text-foreground mt-0.5 focus:outline-none"
              >
                Step {step} of 4: {STEP_META[step - 1]?.title}
              </h2>
            </div>
            <span className="text-xs font-medium text-muted-foreground tabular-nums">
              Domestic India Only · Ranchi HQ
            </span>
          </div>

          <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STEP_META.map((item) => {
              const Icon = item.icon;
              const isCurrent = step === item.id;
              const isDone = step > item.id;
              const canJump = item.id < step;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => {
                      if (canJump) setStep(item.id as 1 | 2 | 3 | 4);
                    }}
                    className={cn(
                      'flex w-full items-center gap-2 rounded-md border px-3 py-2 text-left text-xs transition-colors',
                      isCurrent
                        ? 'border-primary bg-primary text-primary-foreground font-semibold'
                        : isDone
                          ? 'border-emerald-600/35 bg-emerald-500/10 text-foreground cursor-pointer hover:bg-emerald-500/15'
                          : 'border-border bg-surface text-muted-foreground opacity-80'
                    )}
                  >
                    <span
                      className={cn(
                        'inline-flex h-5 w-5 items-center justify-center rounded-sm text-[11px] font-bold shrink-0',
                        isCurrent
                          ? 'bg-white/20 text-primary-foreground'
                          : isDone
                            ? 'bg-emerald-600 text-white'
                            : 'bg-muted text-foreground'
                      )}
                    >
                      {isDone ? (
                        <Check className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        item.id
                      )}
                    </span>
                    <Icon className="h-3.5 w-3.5 shrink-0 hidden sm:inline" aria-hidden="true" />
                    <span className="truncate">{item.shortLabel}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Form Body across Steps 1–4 */}
        <form onSubmit={handleSubmit(handleFinalSubmit)} noValidate className="space-y-6">
          {/* Hidden honeypot field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="cp-website-trap">Leave blank</label>
            <input
              id="cp-website-trap"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register('websiteTrap')}
            />
          </div>

          {/* STEP 1: DESTINATION AND JOURNEY */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cp-departure">Departure City (Default Ranchi)</Label>
                  <Input
                    id="cp-departure"
                    autoComplete="address-level2"
                    placeholder="Ranchi, Jharkhand"
                    aria-invalid={Boolean(errors.departureCity)}
                    aria-describedby={errors.departureCity ? 'cp-departure-error' : undefined}
                    {...register('departureCity')}
                  />
                  {errors.departureCity && (
                    <p id="cp-departure-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.departureCity.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cp-category">Travel Category</Label>
                  <Select
                    id="cp-category"
                    aria-invalid={Boolean(errors.travelCategory)}
                    aria-describedby={errors.travelCategory ? 'cp-category-error' : undefined}
                    {...register('travelCategory')}
                  >
                    {CUSTOM_TRAVEL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </Select>
                  {errors.travelCategory && (
                    <p id="cp-category-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.travelCategory.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cp-destinations">
                  Preferred Domestic Destinations in India
                </Label>
                <Input
                  id="cp-destinations"
                  placeholder="e.g. Kashi, Ayodhya, Prayagraj or Kashmir Valley"
                  aria-invalid={Boolean(errors.preferredDestinations)}
                  aria-describedby={
                    errors.preferredDestinations ? 'cp-destinations-error' : undefined
                  }
                  {...register('preferredDestinations')}
                />
                {errors.preferredDestinations && (
                  <p
                    id="cp-destinations-error"
                    role="alert"
                    className="mt-1 text-xs text-destructive"
                  >
                    {errors.preferredDestinations.message}
                  </p>
                )}

                <div className="pt-1 space-y-1.5">
                  <p className="text-[11px] text-muted-foreground">
                    Quick add popular Indian circuits:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_DESTINATION_SUGGESTIONS.map((place) => {
                      const isIncluded = watchedDestinations
                        ?.toLowerCase()
                        .includes(place.toLowerCase());
                      return (
                        <button
                          key={place}
                          type="button"
                          onClick={() => handleAppendDestination(place)}
                          className={cn(
                            'rounded-sm border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                            isIncluded
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                          )}
                        >
                          + {place}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cp-departure-date">Preferred Departure Date</Label>
                  <Input
                    id="cp-departure-date"
                    type="date"
                    aria-invalid={Boolean(errors.departureDate)}
                    aria-describedby={errors.departureDate ? 'cp-departure-date-error' : undefined}
                    {...register('departureDate')}
                  />
                  {errors.departureDate && (
                    <p
                      id="cp-departure-date-error"
                      role="alert"
                      className="mt-1 text-xs text-destructive"
                    >
                      {errors.departureDate.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="cp-return-date">Expected Return Date</Label>
                  <Input
                    id="cp-return-date"
                    type="date"
                    aria-invalid={Boolean(errors.returnDate)}
                    aria-describedby={errors.returnDate ? 'cp-return-date-error' : undefined}
                    {...register('returnDate')}
                  />
                  {errors.returnDate && (
                    <p
                      id="cp-return-date-error"
                      role="alert"
                      className="mt-1 text-xs text-destructive"
                    >
                      {errors.returnDate.message}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {QUICK_DURATION_PRESETS.map((preset) => {
                      const presetDate = addDaysIso(
                        isValidIsoDate(watchedDepartureDate)
                          ? watchedDepartureDate
                          : defaultDepartureDate,
                        preset.offsetDays
                      );
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => handleDurationPreset(preset.offsetDays)}
                          className={cn(
                            'rounded-sm border px-2 py-0.5 text-[11px] transition-colors cursor-pointer',
                            watchedReturnDate === presetDate
                              ? 'border-primary bg-primary/10 text-primary font-medium'
                              : 'border-border bg-surface text-muted-foreground hover:text-foreground'
                          )}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: TRAVELLERS AND FACILITIES */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <Label htmlFor="cp-adults">Adults (12–59)</Label>
                  <Input
                    id="cp-adults"
                    type="number"
                    min={1}
                    max={60}
                    className="tabular-nums"
                    aria-invalid={Boolean(errors.adults)}
                    aria-describedby={errors.adults ? 'cp-adults-error' : undefined}
                    {...register('adults', { valueAsNumber: true })}
                  />
                  {errors.adults && (
                    <p id="cp-adults-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.adults.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cp-children">Children (0–11)</Label>
                  <Input
                    id="cp-children"
                    type="number"
                    min={0}
                    max={30}
                    className="tabular-nums"
                    aria-invalid={Boolean(errors.children)}
                    aria-describedby={errors.children ? 'cp-children-error' : undefined}
                    {...register('children', { valueAsNumber: true })}
                  />
                  {errors.children && (
                    <p id="cp-children-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.children.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cp-seniors">Senior Citizens (60+)</Label>
                  <Input
                    id="cp-seniors"
                    type="number"
                    min={0}
                    max={30}
                    className="tabular-nums"
                    aria-invalid={Boolean(errors.seniorCitizens)}
                    aria-describedby={errors.seniorCitizens ? 'cp-seniors-error' : undefined}
                    {...register('seniorCitizens', { valueAsNumber: true })}
                  />
                  {errors.seniorCitizens && (
                    <p id="cp-seniors-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.seniorCitizens.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cp-rooms">Number of Rooms</Label>
                  <Input
                    id="cp-rooms"
                    type="number"
                    min={1}
                    max={25}
                    className="tabular-nums"
                    aria-invalid={Boolean(errors.rooms)}
                    aria-describedby={errors.rooms ? 'cp-rooms-error' : undefined}
                    {...register('rooms', { valueAsNumber: true })}
                  />
                  {errors.rooms && (
                    <p id="cp-rooms-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.rooms.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cp-accommodation">Accommodation Preference</Label>
                  <Select
                    id="cp-accommodation"
                    aria-invalid={Boolean(errors.accommodationPreference)}
                    aria-describedby={
                      errors.accommodationPreference ? 'cp-accommodation-error' : undefined
                    }
                    {...register('accommodationPreference')}
                  >
                    {ACCOMMODATION_PREFERENCES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                  {errors.accommodationPreference && (
                    <p
                      id="cp-accommodation-error"
                      role="alert"
                      className="mt-1 text-xs text-destructive"
                    >
                      {errors.accommodationPreference.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cp-transport">Transport Preference</Label>
                  <Select
                    id="cp-transport"
                    aria-invalid={Boolean(errors.transportPreference)}
                    aria-describedby={
                      errors.transportPreference ? 'cp-transport-error' : undefined
                    }
                    {...register('transportPreference')}
                  >
                    {TRANSPORT_PREFERENCES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                  {errors.transportPreference && (
                    <p id="cp-transport-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.transportPreference.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cp-budget">Preferred Budget Range</Label>
                  <Select
                    id="cp-budget"
                    aria-invalid={Boolean(errors.budgetRange)}
                    aria-describedby={errors.budgetRange ? 'cp-budget-error' : undefined}
                    {...register('budgetRange')}
                  >
                    {BUDGET_RANGES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                  {errors.budgetRange && (
                    <p id="cp-budget-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.budgetRange.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cp-meal">Meal Preference</Label>
                  <Select
                    id="cp-meal"
                    aria-invalid={Boolean(errors.mealPreference)}
                    aria-describedby={errors.mealPreference ? 'cp-meal-error' : undefined}
                    {...register('mealPreference')}
                  >
                    {MEAL_PREFERENCES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </Select>
                  {errors.mealPreference && (
                    <p id="cp-meal-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.mealPreference.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: PERSONAL INFORMATION & CONSENT */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cp-name">Full Name</Label>
                  <Input
                    id="cp-name"
                    autoComplete="name"
                    placeholder="e.g. Vivek Kumar Singh"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'cp-name-error' : undefined}
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <p id="cp-name-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cp-phone">Mobile Number (WhatsApp / Call)</Label>
                  <Input
                    id="cp-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 91555 06500"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'cp-phone-error' : undefined}
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <p id="cp-phone-error" role="alert" className="mt-1 text-xs text-destructive">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="cp-email">Email Address (Optional)</Label>
                <Input
                  id="cp-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.in"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'cp-email-error' : undefined}
                  {...register('email')}
                />
                {errors.email && (
                  <p id="cp-email-error" role="alert" className="mt-1 text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="cp-special">
                  Special Requirements &amp; Custom Notes (Optional)
                </Label>
                <Textarea
                  id="cp-special"
                  placeholder="Wheelchair / ground-floor room for senior citizens, specific puja timings, train arrival time, toddler bed, celebration requests..."
                  aria-invalid={Boolean(errors.specialRequirements)}
                  aria-describedby={errors.specialRequirements ? 'cp-special-error' : undefined}
                  {...register('specialRequirements')}
                />
                {errors.specialRequirements && (
                  <p id="cp-special-error" role="alert" className="mt-1 text-xs text-destructive">
                    {errors.specialRequirements.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 rounded-md border border-border bg-surface p-3">
                <label
                  htmlFor="cp-privacy-consent"
                  className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer"
                >
                  <input
                    id="cp-privacy-consent"
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-input accent-primary shrink-0 cursor-pointer"
                    aria-invalid={Boolean(errors.privacyConsent)}
                    aria-describedby={errors.privacyConsent ? 'cp-privacy-error' : undefined}
                    {...register('privacyConsent')}
                  />
                  <span className="leading-relaxed">
                    I agree that my enquiry details will be stored and used by{' '}
                    <strong className="text-foreground">{BRAND.name}</strong> ({BRAND.management}{' '}
                    Management) for travel-related communication regarding my custom tour request.
                  </span>
                </label>
                {errors.privacyConsent && (
                  <p id="cp-privacy-error" role="alert" className="text-xs text-destructive pl-6">
                    {errors.privacyConsent.message}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & SUBMIT */}
          {step === 4 && (
            <div className="space-y-5">
              {/* Grouped Editable Review Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="rounded-md border border-border bg-surface p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                    <p className="font-semibold text-foreground">
                      1. Destination &amp; Journey
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" aria-hidden="true" />
                      Edit
                    </button>
                  </div>
                  <p>
                    <span className="text-muted-foreground">Departure:</span>{' '}
                    <strong className="text-foreground">
                      {watchedValues.departureCity}
                    </strong>
                  </p>
                  <p>
                    <span className="text-muted-foreground">Destinations:</span>{' '}
                    <strong className="text-foreground">
                      {watchedValues.preferredDestinations}
                    </strong>
                  </p>
                  <p>
                    <span className="text-muted-foreground">Category:</span>{' '}
                    {watchedValues.travelCategory}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Departure Date:</span>{' '}
                    {watchedValues.departureDate}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Return Date:</span>{' '}
                    {watchedValues.returnDate}
                  </p>
                </div>

                <div className="rounded-md border border-border bg-surface p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                    <p className="font-semibold text-foreground">
                      2. Travellers &amp; Facilities
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" aria-hidden="true" />
                      Edit
                    </button>
                  </div>
                  <p>
                    <span className="text-muted-foreground">Travellers:</span>{' '}
                    <strong className="text-foreground">
                      {watchedValues.adults} Adults, {watchedValues.children}{' '}
                      Children, {watchedValues.seniorCitizens} Seniors
                    </strong>
                  </p>
                  <p>
                    <span className="text-muted-foreground">Rooms:</span>{' '}
                    {watchedValues.rooms}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Stay:</span>{' '}
                    {watchedValues.accommodationPreference}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Transport:</span>{' '}
                    {watchedValues.transportPreference}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Meals:</span>{' '}
                    {watchedValues.mealPreference}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Budget:</span>{' '}
                    {watchedValues.budgetRange}
                  </p>
                </div>

                <div className="rounded-md border border-border bg-surface p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                    <p className="font-semibold text-foreground">
                      3. Personal Info
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" aria-hidden="true" />
                      Edit
                    </button>
                  </div>
                  <p>
                    <span className="text-muted-foreground">Name:</span>{' '}
                    <strong className="text-foreground">
                      {watchedValues.fullName}
                    </strong>
                  </p>
                  <p>
                    <span className="text-muted-foreground">Mobile:</span>{' '}
                    <strong className="text-foreground tabular-nums">
                      {watchedValues.phone}
                    </strong>
                  </p>
                  {watchedValues.email && (
                    <p>
                      <span className="text-muted-foreground">Email:</span>{' '}
                      {watchedValues.email}
                    </p>
                  )}
                  {watchedValues.specialRequirements && (
                    <p>
                      <span className="text-muted-foreground">Special Notes:</span>{' '}
                      {watchedValues.specialRequirements}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-md border border-border bg-surface-elevated p-3.5 text-xs text-muted-foreground">
                <Info
                  className="h-4 w-4 text-secondary-accent dark:text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Review all 3 sections above and click{' '}
                  <strong className="text-foreground">Submit Custom Tour Enquiry</strong>{' '}
                  to record your itinerary request with our Ranchi MSR travel desk.
                </span>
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
            </div>
          )}

          {/* Step Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex items-center gap-2">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  disabled={isSubmitting}
                  onClick={() =>
                    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : 1))
                  }
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Previous Step
                </Button>
              )}
              {step === 4 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={isSubmitting}
                  onClick={handleStartFresh}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Start New Plan
                </Button>
              )}
            </div>

            {step < 4 ? (
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={handleNextStep}
              >
                <span>
                  {step === 3 ? 'Review Custom Plan' : 'Continue to Next Step'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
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
                    <span>Submit Custom Tour Enquiry</span>
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      </Card>

      <EnquirySuccessDialog
        confirmation={confirmation}
        open={successOpen}
        onOpenChange={setSuccessOpen}
      />
    </>
  );
}

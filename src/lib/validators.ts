import { z } from 'zod';

export const INDIA_REGIONS = [
  'Jharkhand & East',
  'North & Himalayas',
  'Rajasthan & Heritage',
  'Spiritual Heartland',
  'South & Backwaters',
] as const;

export const CUSTOM_TRAVEL_CATEGORIES = [
  'Pilgrimage & Spiritual',
  'Family Retreat',
  'Heritage & Culture',
  'Mountains & Adventure',
  'Nature & Waterfalls',
  'Beach & Islands',
  'Wildlife & Safari',
  'Mixed Custom India Circuit',
] as const;

export const ACCOMMODATION_PREFERENCES = [
  'Budget Clean Stays / Pilgrim Lodge',
  '3-Star Comfort Hotels',
  '4-Star Deluxe / Boutique Resorts',
  'Heritage Haveli / Premium Retreats',
  'Homestay / Houseboat / Camp Mix',
] as const;

export const TRANSPORT_PREFERENCES = [
  'Private AC Sedan (Dzire / Etios)',
  'Private AC SUV (Innova Crysta / Ertiga)',
  'AC Tempo Traveller (12–17 Seater)',
  'Flight / Rail Connect + Local AC Cab',
  'Local Sightseeing Cab Only',
] as const;

export const BUDGET_RANGES = [
  'Economy / Value Domestic Plan',
  'Balanced Family Comfort (Standard)',
  'Premium / Deluxe Stay Tier',
  'Share Custom Quote on Request',
] as const;

export const MEAL_PREFERENCES = [
  'Pure Vegetarian (Breakfast & Dinner)',
  'Jain Food (No Onion / No Garlic)',
  'Mixed Veg / Non-Veg (Breakfast & Dinner)',
  'Breakfast Only (Flexible Lunches & Dinners)',
  'All Meals (AP Plan — On Request)',
] as const;

/**
 * Normalizes and validates 10-digit Indian mobile numbers starting 6–9,
 * optionally prefixed with +91 or 91 and spaces/hyphens.
 */
export function normalizeIndianPhone(value: string): string {
  const cleaned = value.trim().replace(/[\s()-]/g, '');
  if (/^\+91[6-9]\d{9}$/.test(cleaned)) return cleaned;
  if (/^91[6-9]\d{9}$/.test(cleaned)) return `+${cleaned}`;
  if (/^[6-9]\d{9}$/.test(cleaned)) return `+91${cleaned}`;
  return value.trim();
}

const indianMobileSchema = z
  .string()
  .trim()
  .min(10, 'Enter a valid 10-digit Indian mobile number.')
  .max(18, 'Mobile number is too long.')
  .refine((val) => {
    const stripped = val.replace(/[\s()-]/g, '');
    return /^(?:\+91|91)?[6-9]\d{9}$/.test(stripped);
  }, 'Enter a valid 10-digit Indian mobile number (e.g. +91 9155506500).');

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidIsoDate(value: string): boolean {
  if (!isoDatePattern.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  if (!y || !m || !d) return false;
  const parsed = new Date(Date.UTC(y, m - 1, d));
  return (
    parsed.getUTCFullYear() === y &&
    parsed.getUTCMonth() === m - 1 &&
    parsed.getUTCDate() === d
  );
}

const requiredTravelDateSchema = z
  .string()
  .trim()
  .min(1, 'Select a preferred departure date.')
  .refine(isValidIsoDate, 'Enter a valid travel date (YYYY-MM-DD).')
  .refine(
    (val) => val >= getTodayIsoDate(),
    'Departure date cannot be in the past.'
  );

const optionalTravelDateSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === '' || (isValidIsoDate(val) && val >= getTodayIsoDate()),
    'Enter a valid upcoming travel date (YYYY-MM-DD).'
  )
  .optional()
  .or(z.literal(''));

const optionalReturnDateSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === '' || isValidIsoDate(val),
    'Enter a valid return date (YYYY-MM-DD).'
  )
  .optional()
  .or(z.literal(''));

const privacyConsentSchema = z
  .boolean()
  .refine(
    (val) => val === true,
    'Please confirm consent so our travel team can store and use your enquiry details for travel communication.'
  );

const honeypotFieldSchema = z.string().max(120).optional().or(z.literal(''));

export const enquirySchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Please enter your full name (at least 2 characters).')
      .max(80, 'Name must be under 80 characters.'),
    phone: indianMobileSchema,
    email: z
      .string()
      .trim()
      .max(120, 'Email must be under 120 characters.')
      .email('Enter a valid email address.')
      .optional()
      .or(z.literal('')),
    departureCity: z
      .string()
      .trim()
      .min(2, 'Please specify your Indian departure city.')
      .max(80, 'City name must be under 80 characters.'),
    destinationRegion: z.enum(INDIA_REGIONS, {
      message: 'Select a domestic Indian region.',
    }),
    preferredCircuit: z
      .string()
      .trim()
      .min(2, 'Select a tour package or Apni Pasand Ka India Tour.')
      .max(140),
    travelMonth: z
      .string()
      .trim()
      .min(3, 'Select your preferred travel month.')
      .max(40),
    departureDate: optionalTravelDateSchema,
    returnDate: optionalReturnDateSchema,
    travellers: z
      .number({ message: 'Enter total number of travellers.' })
      .int('Travellers must be a whole number.')
      .min(1, 'Minimum 1 traveller required.')
      .max(60, 'For groups over 60, please mention details in notes.'),
    notes: z
      .string()
      .trim()
      .max(500, 'Notes must be under 500 characters.')
      .optional(),
    privacyConsent: privacyConsentSchema,
    websiteTrap: honeypotFieldSchema,
  })
  .superRefine((data, ctx) => {
    if (
      data.departureDate &&
      data.returnDate &&
      isValidIsoDate(data.departureDate) &&
      isValidIsoDate(data.returnDate) &&
      data.returnDate < data.departureDate
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['returnDate'],
        message: 'Return date cannot precede the departure date.',
      });
    }
  });

export type EnquirySchemaInput = z.infer<typeof enquirySchema>;

export const tourEnquirySchema = z
  .object({
    tourTitle: z.string().trim().min(2).max(140),
    tourSlug: z.string().trim().min(2).max(140),
    tourDuration: z.string().trim().min(2).max(60),
    fullName: z
      .string()
      .trim()
      .min(2, 'Enter your full name (at least 2 characters).')
      .max(80, 'Name must be under 80 characters.'),
    phone: indianMobileSchema,
    email: z
      .string()
      .trim()
      .max(120, 'Email must be under 120 characters.')
      .email('Enter a valid email address.')
      .optional()
      .or(z.literal('')),
    departureCity: z
      .string()
      .trim()
      .min(2, 'Enter your departure city in India.')
      .max(80, 'City name must be under 80 characters.'),
    departureDate: requiredTravelDateSchema,
    returnDate: optionalReturnDateSchema,
    adults: z
      .number({ message: 'Enter number of adults.' })
      .int('Must be a whole number.')
      .min(1, 'At least 1 adult is required.')
      .max(40, 'Maximum 40 adults per enquiry.'),
    children: z
      .number({ message: 'Enter number of children.' })
      .int('Must be a whole number.')
      .min(0, 'Cannot be negative.')
      .max(25, 'Maximum 25 children per enquiry.'),
    rooms: z
      .number({ message: 'Enter required room count.' })
      .int('Must be a whole number.')
      .min(1, 'At least 1 room is required.')
      .max(25, 'Maximum 25 rooms per enquiry.'),
    accommodationTier: z.string().trim().min(2, 'Select stay category.').max(80),
    specialRequirements: z
      .string()
      .trim()
      .max(500, 'Keep notes under 500 characters.')
      .optional(),
    privacyConsent: privacyConsentSchema,
    websiteTrap: honeypotFieldSchema,
  })
  .superRefine((data, ctx) => {
    if (
      data.departureDate &&
      data.returnDate &&
      isValidIsoDate(data.departureDate) &&
      isValidIsoDate(data.returnDate) &&
      data.returnDate < data.departureDate
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['returnDate'],
        message: 'Return date cannot precede the departure date.',
      });
    }
  });

export type TourEnquirySchemaInput = z.infer<typeof tourEnquirySchema>;

export const customTourPlannerSchema = z
  .object({
    // Step 1: Destination and journey
    departureCity: z
      .string()
      .trim()
      .min(2, 'Enter your Indian departure city.')
      .max(80, 'City name must be under 80 characters.'),
    preferredDestinations: z
      .string()
      .trim()
      .min(3, 'Enter at least one Indian destination or circuit.')
      .max(200, 'Keep destination list concise (under 200 characters).'),
    travelCategory: z.enum(CUSTOM_TRAVEL_CATEGORIES, {
      message: 'Select a domestic travel category.',
    }),
    departureDate: requiredTravelDateSchema,
    returnDate: z
      .string()
      .trim()
      .min(1, 'Select your expected return date.')
      .refine(isValidIsoDate, 'Enter a valid return date (YYYY-MM-DD).'),

    // Step 2: Travellers and facilities
    adults: z
      .number({ message: 'Enter number of adults.' })
      .int('Must be a whole number.')
      .min(1, 'At least 1 adult is required.')
      .max(60, 'Maximum 60 adults per enquiry.'),
    children: z
      .number({ message: 'Enter number of children.' })
      .int('Must be a whole number.')
      .min(0, 'Cannot be negative.')
      .max(30, 'Maximum 30 children per enquiry.'),
    seniorCitizens: z
      .number({ message: 'Enter number of senior citizens.' })
      .int('Must be a whole number.')
      .min(0, 'Cannot be negative.')
      .max(30, 'Maximum 30 senior citizens per enquiry.'),
    rooms: z
      .number({ message: 'Enter number of rooms.' })
      .int('Must be a whole number.')
      .min(1, 'At least 1 room is required.')
      .max(25, 'Maximum 25 rooms per enquiry.'),
    accommodationPreference: z.enum(ACCOMMODATION_PREFERENCES, {
      message: 'Select accommodation preference.',
    }),
    transportPreference: z.enum(TRANSPORT_PREFERENCES, {
      message: 'Select transport preference.',
    }),
    budgetRange: z.enum(BUDGET_RANGES, {
      message: 'Select preferred budget range.',
    }),
    mealPreference: z.enum(MEAL_PREFERENCES, {
      message: 'Select meal preference.',
    }),

    // Step 3: Personal information & consent
    fullName: z
      .string()
      .trim()
      .min(2, 'Please enter your full name.')
      .max(80, 'Name must be under 80 characters.'),
    phone: indianMobileSchema,
    email: z
      .string()
      .trim()
      .max(120, 'Email must be under 120 characters.')
      .email('Enter a valid email address.')
      .optional()
      .or(z.literal('')),
    specialRequirements: z
      .string()
      .trim()
      .max(500, 'Keep special notes under 500 characters.')
      .optional(),
    privacyConsent: privacyConsentSchema,
    websiteTrap: honeypotFieldSchema,
  })
  .superRefine((data, ctx) => {
    if (
      isValidIsoDate(data.departureDate) &&
      isValidIsoDate(data.returnDate) &&
      data.returnDate < data.departureDate
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['returnDate'],
        message: 'Return date must not precede your departure date.',
      });
    }

    if (data.adults + data.children + data.seniorCitizens < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['adults'],
        message: 'At least one traveller is required.',
      });
    }
  });

export type CustomTourPlannerInput = z.infer<typeof customTourPlannerSchema>;

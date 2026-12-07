"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customTourPlannerSchema = exports.tourEnquirySchema = exports.enquirySchema = exports.MEAL_PREFERENCES = exports.BUDGET_RANGES = exports.TRANSPORT_PREFERENCES = exports.ACCOMMODATION_PREFERENCES = exports.CUSTOM_TRAVEL_CATEGORIES = exports.INDIA_REGIONS = void 0;
exports.normalizeIndianPhone = normalizeIndianPhone;
exports.getTodayIsoDate = getTodayIsoDate;
exports.isValidIsoDate = isValidIsoDate;
const zod_1 = require("zod");
exports.INDIA_REGIONS = [
    'Jharkhand & East',
    'North & Himalayas',
    'Rajasthan & Heritage',
    'Spiritual Heartland',
    'South & Backwaters',
];
exports.CUSTOM_TRAVEL_CATEGORIES = [
    'Pilgrimage & Spiritual',
    'Family Retreat',
    'Heritage & Culture',
    'Mountains & Adventure',
    'Nature & Waterfalls',
    'Beach & Islands',
    'Wildlife & Safari',
    'Mixed Custom India Circuit',
];
exports.ACCOMMODATION_PREFERENCES = [
    'Budget Clean Stays / Pilgrim Lodge',
    '3-Star Comfort Hotels',
    '4-Star Deluxe / Boutique Resorts',
    'Heritage Haveli / Premium Retreats',
    'Homestay / Houseboat / Camp Mix',
];
exports.TRANSPORT_PREFERENCES = [
    'Private AC Sedan (Dzire / Etios)',
    'Private AC SUV (Innova Crysta / Ertiga)',
    'AC Tempo Traveller (12–17 Seater)',
    'Flight / Rail Connect + Local AC Cab',
    'Local Sightseeing Cab Only',
];
exports.BUDGET_RANGES = [
    'Economy / Value Domestic Plan',
    'Balanced Family Comfort (Standard)',
    'Premium / Deluxe Stay Tier',
    'Share Custom Quote on Request',
];
exports.MEAL_PREFERENCES = [
    'Pure Vegetarian (Breakfast & Dinner)',
    'Jain Food (No Onion / No Garlic)',
    'Mixed Veg / Non-Veg (Breakfast & Dinner)',
    'Breakfast Only (Flexible Lunches & Dinners)',
    'All Meals (AP Plan — On Request)',
];
/**
 * Normalizes and validates 10-digit Indian mobile numbers starting 6–9,
 * optionally prefixed with +91 or 91 and spaces/hyphens.
 */
function normalizeIndianPhone(value) {
    const cleaned = value.trim().replace(/[\s()-]/g, '');
    if (/^\+91[6-9]\d{9}$/.test(cleaned))
        return cleaned;
    if (/^91[6-9]\d{9}$/.test(cleaned))
        return `+${cleaned}`;
    if (/^[6-9]\d{9}$/.test(cleaned))
        return `+91${cleaned}`;
    return value.trim();
}
const indianMobileSchema = zod_1.z
    .string()
    .trim()
    .min(10, 'Enter a valid 10-digit Indian mobile number.')
    .max(18, 'Mobile number is too long.')
    .refine((val) => {
    const stripped = val.replace(/[\s()-]/g, '');
    return /^(?:\+91|91)?[6-9]\d{9}$/.test(stripped);
}, 'Enter a valid 10-digit Indian mobile number (e.g. +91 9155506500).');
const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;
function getTodayIsoDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
function isValidIsoDate(value) {
    if (!isoDatePattern.test(value))
        return false;
    const [y, m, d] = value.split('-').map(Number);
    if (!y || !m || !d)
        return false;
    const parsed = new Date(Date.UTC(y, m - 1, d));
    return (parsed.getUTCFullYear() === y &&
        parsed.getUTCMonth() === m - 1 &&
        parsed.getUTCDate() === d);
}
const requiredTravelDateSchema = zod_1.z
    .string()
    .trim()
    .min(1, 'Select a preferred departure date.')
    .refine(isValidIsoDate, 'Enter a valid travel date (YYYY-MM-DD).')
    .refine((val) => val >= getTodayIsoDate(), 'Departure date cannot be in the past.');
const optionalTravelDateSchema = zod_1.z
    .string()
    .trim()
    .refine((val) => val === '' || (isValidIsoDate(val) && val >= getTodayIsoDate()), 'Enter a valid upcoming travel date (YYYY-MM-DD).')
    .optional()
    .or(zod_1.z.literal(''));
const optionalReturnDateSchema = zod_1.z
    .string()
    .trim()
    .refine((val) => val === '' || isValidIsoDate(val), 'Enter a valid return date (YYYY-MM-DD).')
    .optional()
    .or(zod_1.z.literal(''));
const privacyConsentSchema = zod_1.z
    .boolean()
    .refine((val) => val === true, 'Please confirm consent so our travel team can store and use your enquiry details for travel communication.');
const honeypotFieldSchema = zod_1.z.string().max(120).optional().or(zod_1.z.literal(''));
exports.enquirySchema = zod_1.z
    .object({
    fullName: zod_1.z
        .string()
        .trim()
        .min(2, 'Please enter your full name (at least 2 characters).')
        .max(80, 'Name must be under 80 characters.'),
    phone: indianMobileSchema,
    email: zod_1.z
        .string()
        .trim()
        .max(120, 'Email must be under 120 characters.')
        .email('Enter a valid email address.')
        .optional()
        .or(zod_1.z.literal('')),
    departureCity: zod_1.z
        .string()
        .trim()
        .min(2, 'Please specify your Indian departure city.')
        .max(80, 'City name must be under 80 characters.'),
    destinationRegion: zod_1.z.enum(exports.INDIA_REGIONS, {
        message: 'Select a domestic Indian region.',
    }),
    preferredCircuit: zod_1.z
        .string()
        .trim()
        .min(2, 'Select a tour package or Apni Pasand Ka India Tour.')
        .max(140),
    travelMonth: zod_1.z
        .string()
        .trim()
        .min(3, 'Select your preferred travel month.')
        .max(40),
    departureDate: optionalTravelDateSchema,
    returnDate: optionalReturnDateSchema,
    travellers: zod_1.z
        .number({ message: 'Enter total number of travellers.' })
        .int('Travellers must be a whole number.')
        .min(1, 'Minimum 1 traveller required.')
        .max(60, 'For groups over 60, please mention details in notes.'),
    notes: zod_1.z
        .string()
        .trim()
        .max(500, 'Notes must be under 500 characters.')
        .optional(),
    privacyConsent: privacyConsentSchema,
    websiteTrap: honeypotFieldSchema,
})
    .superRefine((data, ctx) => {
    if (data.departureDate &&
        data.returnDate &&
        isValidIsoDate(data.departureDate) &&
        isValidIsoDate(data.returnDate) &&
        data.returnDate < data.departureDate) {
        ctx.addIssue({
            code: zod_1.z.ZodIssueCode.custom,
            path: ['returnDate'],
            message: 'Return date cannot precede the departure date.',
        });
    }
});
exports.tourEnquirySchema = zod_1.z
    .object({
    tourTitle: zod_1.z.string().trim().min(2).max(140),
    tourSlug: zod_1.z.string().trim().min(2).max(140),
    tourDuration: zod_1.z.string().trim().min(2).max(60),
    fullName: zod_1.z
        .string()
        .trim()
        .min(2, 'Enter your full name (at least 2 characters).')
        .max(80, 'Name must be under 80 characters.'),
    phone: indianMobileSchema,
    email: zod_1.z
        .string()
        .trim()
        .max(120, 'Email must be under 120 characters.')
        .email('Enter a valid email address.')
        .optional()
        .or(zod_1.z.literal('')),
    departureCity: zod_1.z
        .string()
        .trim()
        .min(2, 'Enter your departure city in India.')
        .max(80, 'City name must be under 80 characters.'),
    departureDate: requiredTravelDateSchema,
    returnDate: optionalReturnDateSchema,
    adults: zod_1.z
        .number({ message: 'Enter number of adults.' })
        .int('Must be a whole number.')
        .min(1, 'At least 1 adult is required.')
        .max(40, 'Maximum 40 adults per enquiry.'),
    children: zod_1.z
        .number({ message: 'Enter number of children.' })
        .int('Must be a whole number.')
        .min(0, 'Cannot be negative.')
        .max(25, 'Maximum 25 children per enquiry.'),
    rooms: zod_1.z
        .number({ message: 'Enter required room count.' })
        .int('Must be a whole number.')
        .min(1, 'At least 1 room is required.')
        .max(25, 'Maximum 25 rooms per enquiry.'),
    accommodationTier: zod_1.z.string().trim().min(2, 'Select stay category.').max(80),
    specialRequirements: zod_1.z
        .string()
        .trim()
        .max(500, 'Keep notes under 500 characters.')
        .optional(),
    privacyConsent: privacyConsentSchema,
    websiteTrap: honeypotFieldSchema,
})
    .superRefine((data, ctx) => {
    if (data.departureDate &&
        data.returnDate &&
        isValidIsoDate(data.departureDate) &&
        isValidIsoDate(data.returnDate) &&
        data.returnDate < data.departureDate) {
        ctx.addIssue({
            code: zod_1.z.ZodIssueCode.custom,
            path: ['returnDate'],
            message: 'Return date cannot precede the departure date.',
        });
    }
});
exports.customTourPlannerSchema = zod_1.z
    .object({
    // Step 1: Destination and journey
    departureCity: zod_1.z
        .string()
        .trim()
        .min(2, 'Enter your Indian departure city.')
        .max(80, 'City name must be under 80 characters.'),
    preferredDestinations: zod_1.z
        .string()
        .trim()
        .min(3, 'Enter at least one Indian destination or circuit.')
        .max(200, 'Keep destination list concise (under 200 characters).'),
    travelCategory: zod_1.z.enum(exports.CUSTOM_TRAVEL_CATEGORIES, {
        message: 'Select a domestic travel category.',
    }),
    departureDate: requiredTravelDateSchema,
    returnDate: zod_1.z
        .string()
        .trim()
        .min(1, 'Select your expected return date.')
        .refine(isValidIsoDate, 'Enter a valid return date (YYYY-MM-DD).'),
    // Step 2: Travellers and facilities
    adults: zod_1.z
        .number({ message: 'Enter number of adults.' })
        .int('Must be a whole number.')
        .min(1, 'At least 1 adult is required.')
        .max(60, 'Maximum 60 adults per enquiry.'),
    children: zod_1.z
        .number({ message: 'Enter number of children.' })
        .int('Must be a whole number.')
        .min(0, 'Cannot be negative.')
        .max(30, 'Maximum 30 children per enquiry.'),
    seniorCitizens: zod_1.z
        .number({ message: 'Enter number of senior citizens.' })
        .int('Must be a whole number.')
        .min(0, 'Cannot be negative.')
        .max(30, 'Maximum 30 senior citizens per enquiry.'),
    rooms: zod_1.z
        .number({ message: 'Enter number of rooms.' })
        .int('Must be a whole number.')
        .min(1, 'At least 1 room is required.')
        .max(25, 'Maximum 25 rooms per enquiry.'),
    accommodationPreference: zod_1.z.enum(exports.ACCOMMODATION_PREFERENCES, {
        message: 'Select accommodation preference.',
    }),
    transportPreference: zod_1.z.enum(exports.TRANSPORT_PREFERENCES, {
        message: 'Select transport preference.',
    }),
    budgetRange: zod_1.z.enum(exports.BUDGET_RANGES, {
        message: 'Select preferred budget range.',
    }),
    mealPreference: zod_1.z.enum(exports.MEAL_PREFERENCES, {
        message: 'Select meal preference.',
    }),
    // Step 3: Personal information & consent
    fullName: zod_1.z
        .string()
        .trim()
        .min(2, 'Please enter your full name.')
        .max(80, 'Name must be under 80 characters.'),
    phone: indianMobileSchema,
    email: zod_1.z
        .string()
        .trim()
        .max(120, 'Email must be under 120 characters.')
        .email('Enter a valid email address.')
        .optional()
        .or(zod_1.z.literal('')),
    specialRequirements: zod_1.z
        .string()
        .trim()
        .max(500, 'Keep special notes under 500 characters.')
        .optional(),
    privacyConsent: privacyConsentSchema,
    websiteTrap: honeypotFieldSchema,
})
    .superRefine((data, ctx) => {
    if (isValidIsoDate(data.departureDate) &&
        isValidIsoDate(data.returnDate) &&
        data.returnDate < data.departureDate) {
        ctx.addIssue({
            code: zod_1.z.ZodIssueCode.custom,
            path: ['returnDate'],
            message: 'Return date must not precede your departure date.',
        });
    }
    if (data.adults + data.children + data.seniorCitizens < 1) {
        ctx.addIssue({
            code: zod_1.z.ZodIssueCode.custom,
            path: ['adults'],
            message: 'At least one traveller is required.',
        });
    }
});

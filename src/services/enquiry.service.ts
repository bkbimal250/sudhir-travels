import { BRAND } from '@/data/brand';
import {
  normalizeIndianPhone,
  type CustomTourPlannerInput,
  type EnquirySchemaInput,
  type TourEnquirySchemaInput,
} from '@/lib/validators';

export type EnquiryType = 'tour_enquiry' | 'custom_tour' | 'general_enquiry';

/**
 * Exact 23-column Google Sheets schema used by SheetDB.
 * Keep column keys synchronized with SHEETDB_SETUP.md.
 */
export interface SheetDbEnquiryRow {
  id: string;
  created_at: string;
  enquiry_type: EnquiryType;
  full_name: string;
  phone: string;
  email: string;
  tour_name: string;
  tour_slug: string;
  departure_city: string;
  destinations: string;
  departure_date: string;
  return_date: string;
  adults: number;
  children: number;
  senior_citizens: number;
  rooms: number;
  hotel_preference: string;
  transport_preference: string;
  meal_preference: string;
  budget: string;
  message: string;
  status: 'NEW';
  source: 'website';
}

export interface SheetDbRequestPayload {
  data: [SheetDbEnquiryRow];
}

export type EnquirySubmissionErrorCode =
  | 'MISSING_CONFIG'
  | 'SPAM_TRAP_TRIGGERED'
  | 'TIMEOUT'
  | 'NETWORK_ERROR'
  | 'HTTP_ERROR'
  | 'INVALID_RESPONSE';

export class EnquirySubmissionError extends Error {
  readonly code: EnquirySubmissionErrorCode;
  readonly outcomeUncertain: boolean;
  readonly statusCode?: number;

  constructor(
    message: string,
    code: EnquirySubmissionErrorCode,
    outcomeUncertain = false,
    statusCode?: number
  ) {
    super(message);
    this.name = 'EnquirySubmissionError';
    this.code = code;
    this.outcomeUncertain = outcomeUncertain;
    this.statusCode = statusCode;
  }
}

export interface EnquirySubmissionConfirmation {
  id: string;
  referenceNumber: string;
  createdAt: string;
  enquiryType: EnquiryType;
  summaryTitle: string;
  whatsappUrl: string;
  callUrl: string;
  formattedMessage: string;
}

export type SubmitEnquiryPayload =
  | {
      enquiryType: 'general_enquiry';
      input: EnquirySchemaInput;
      matchedTourSlug?: string;
    }
  | {
      enquiryType: 'tour_enquiry';
      input: TourEnquirySchemaInput;
    }
  | {
      enquiryType: 'custom_tour';
      input: CustomTourPlannerInput;
    };

const SHEETDB_TIMEOUT_MS = 15_000;
const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const FORMULA_TRIGGER_REGEX = /^[=+\-@\t\r]/;

/**
 * Strips control characters, trims whitespace, enforces max length,
 * and prefixes values starting with spreadsheet formula triggers (=, +, -, @, tab, CR)
 * so Google Sheets stores them strictly as literal text.
 */
export function sanitizeSpreadsheetText(
  value: string | undefined | null,
  maxLength = 500
): string {
  if (!value) return '';
  const cleaned = value
    .replace(CONTROL_CHARS_REGEX, ' ')
    .replace(/\r?\n/g, ' ')
    .trim()
    .slice(0, maxLength);

  if (!cleaned) return '';
  return FORMULA_TRIGGER_REGEX.test(cleaned) ? `'${cleaned}` : cleaned;
}

function sanitizeDisplayText(
  value: string | undefined | null,
  maxLength = 500
): string {
  if (!value) return '';
  return value.replace(CONTROL_CHARS_REGEX, ' ').trim().slice(0, maxLength);
}

export function generateEnquiryUuid(): string {
  if (
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.randomUUID === 'function'
  ) {
    return globalThis.crypto.randomUUID();
  }

  // Fallback RFC-4122 v4 generator for legacy environments lacking crypto.randomUUID
  const bytes = new Uint8Array(16);
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 16; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function formatReferenceNumber(uuid: string): string {
  return `NTT-${uuid.replaceAll('-', '').slice(0, 8).toUpperCase()}`;
}

export function getConfiguredWhatsAppNumber(): string {
  const raw =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ||
    BRAND.contact.whatsappNumber;
  return raw.replace(/[^\d]/g, '') || '919155506500';
}

export function getConfiguredContactNumber(): string {
  return (
    process.env.NEXT_PUBLIC_CONTACT_NUMBER?.trim() || BRAND.contact.phoneRaw
  );
}

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${getConfiguredWhatsAppNumber()}?text=${encodeURIComponent(
    message
  )}`;
}

export function getDirectCallUrl(): string {
  return `tel:${getConfiguredContactNumber()}`;
}

function getSheetDbEndpoint(): string {
  const baseUrl = (process.env.NEXT_PUBLIC_SHEETDB_API_URL ?? '').trim();
  const sheetName = (
    process.env.NEXT_PUBLIC_SHEETDB_SHEET_NAME ?? 'Enquiries'
  ).trim();

  if (!baseUrl) {
    throw new EnquirySubmissionError(
      'Online enquiry submission is not configured yet. Please send your enquiry directly on WhatsApp or call our Ranchi travel desk.',
      'MISSING_CONFIG',
      false
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(baseUrl);
  } catch {
    throw new EnquirySubmissionError(
      'Online enquiry endpoint configuration is invalid. Please contact our Ranchi travel desk via WhatsApp or phone.',
      'MISSING_CONFIG',
      false
    );
  }

  if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
    throw new EnquirySubmissionError(
      'Unsupported enquiry endpoint protocol. Please use WhatsApp or phone to reach our Ranchi desk.',
      'MISSING_CONFIG',
      false
    );
  }

  parsedUrl.pathname = parsedUrl.pathname.replace(/\/+$/, '');
  if (sheetName && !parsedUrl.searchParams.has('sheet')) {
    parsedUrl.searchParams.set('sheet', sheetName);
  }

  return parsedUrl.toString();
}

export function buildFallbackWhatsAppMessage(
  payload: SubmitEnquiryPayload,
  referenceNumber?: string
): string {
  const refLine = referenceNumber ? `Reference: ${referenceNumber}` : 'Draft Enquiry';

  if (payload.enquiryType === 'tour_enquiry') {
    const d = payload.input;
    return [
      `Namaste ${BRAND.name} (${BRAND.management} Desk),`,
      `Tour Enquiry (${refLine})`,
      `Package: ${sanitizeDisplayText(d.tourTitle, 140)} (${sanitizeDisplayText(d.tourDuration, 60)})`,
      `Departure City: ${sanitizeDisplayText(d.departureCity, 80)}`,
      `Departure Date: ${sanitizeDisplayText(d.departureDate, 20)}`,
      d.returnDate ? `Return Date: ${sanitizeDisplayText(d.returnDate, 20)}` : '',
      `Travellers: ${d.adults} Adult(s), ${d.children} Child(ren) · ${d.rooms} Room(s)`,
      `Stay Preference: ${sanitizeDisplayText(d.accommodationTier, 80)}`,
      `Name: ${sanitizeDisplayText(d.fullName, 80)}`,
      `Mobile: ${normalizeIndianPhone(d.phone)}`,
      d.email ? `Email: ${sanitizeDisplayText(d.email, 120)}` : '',
      d.specialRequirements
        ? `Notes: ${sanitizeDisplayText(d.specialRequirements, 500)}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  if (payload.enquiryType === 'custom_tour') {
    const d = payload.input;
    return [
      `Namaste ${BRAND.name} (${BRAND.management} Desk),`,
      `Custom India Tour Enquiry (${refLine})`,
      `Departure City: ${sanitizeDisplayText(d.departureCity, 80)}`,
      `Destinations: ${sanitizeDisplayText(d.preferredDestinations, 200)}`,
      `Travel Category: ${sanitizeDisplayText(d.travelCategory, 80)}`,
      `Dates: ${sanitizeDisplayText(d.departureDate, 20)} to ${sanitizeDisplayText(d.returnDate, 20)}`,
      `Travellers: ${d.adults} Adult(s), ${d.children} Child(ren), ${d.seniorCitizens} Senior(s) · ${d.rooms} Room(s)`,
      `Stay: ${sanitizeDisplayText(d.accommodationPreference, 80)}`,
      `Transport: ${sanitizeDisplayText(d.transportPreference, 80)}`,
      `Meals: ${sanitizeDisplayText(d.mealPreference, 80)}`,
      `Budget: ${sanitizeDisplayText(d.budgetRange, 80)}`,
      `Name: ${sanitizeDisplayText(d.fullName, 80)}`,
      `Mobile: ${normalizeIndianPhone(d.phone)}`,
      d.email ? `Email: ${sanitizeDisplayText(d.email, 120)}` : '',
      d.specialRequirements
        ? `Special Requirements: ${sanitizeDisplayText(d.specialRequirements, 500)}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  const d = payload.input;
  return [
    `Namaste ${BRAND.name} (${BRAND.management} Desk),`,
    `General Travel Enquiry (${refLine})`,
    `Region: ${sanitizeDisplayText(d.destinationRegion, 80)}`,
    `Preferred Package: ${sanitizeDisplayText(d.preferredCircuit, 140)}`,
    `Departure City: ${sanitizeDisplayText(d.departureCity, 80)}`,
    `Travel Window: ${sanitizeDisplayText(d.travelMonth, 40)}${d.departureDate ? ` (${d.departureDate}${d.returnDate ? ` to ${d.returnDate}` : ''})` : ''}`,
    `Travellers: ${d.travellers}`,
    `Name: ${sanitizeDisplayText(d.fullName, 80)}`,
    `Mobile: ${normalizeIndianPhone(d.phone)}`,
    d.email ? `Email: ${sanitizeDisplayText(d.email, 120)}` : '',
    d.notes ? `Notes: ${sanitizeDisplayText(d.notes, 500)}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

function mapPayloadToSheetDbRow(
  payload: SubmitEnquiryPayload,
  id: string,
  createdAt: string
): {
  row: SheetDbEnquiryRow;
  summaryTitle: string;
} {
  if (payload.enquiryType === 'tour_enquiry') {
    const d = payload.input;
    const normalizedPhone = normalizeIndianPhone(d.phone);
    return {
      summaryTitle: sanitizeDisplayText(d.tourTitle, 140),
      row: {
        id,
        created_at: createdAt,
        enquiry_type: 'tour_enquiry',
        full_name: sanitizeSpreadsheetText(d.fullName, 80),
        phone: sanitizeSpreadsheetText(normalizedPhone, 20),
        email: sanitizeSpreadsheetText(d.email, 120),
        tour_name: sanitizeSpreadsheetText(d.tourTitle, 140),
        tour_slug: sanitizeSpreadsheetText(d.tourSlug, 140),
        departure_city: sanitizeSpreadsheetText(d.departureCity, 80),
        destinations: sanitizeSpreadsheetText(d.tourTitle, 140),
        departure_date: sanitizeSpreadsheetText(d.departureDate, 20),
        return_date: sanitizeSpreadsheetText(d.returnDate, 20),
        adults: d.adults,
        children: d.children,
        senior_citizens: 0,
        rooms: d.rooms,
        hotel_preference: sanitizeSpreadsheetText(d.accommodationTier, 80),
        transport_preference: '',
        meal_preference: '',
        budget: 'On Request',
        message: sanitizeSpreadsheetText(d.specialRequirements, 500),
        status: 'NEW',
        source: 'website',
      },
    };
  }

  if (payload.enquiryType === 'custom_tour') {
    const d = payload.input;
    const normalizedPhone = normalizeIndianPhone(d.phone);
    const notesCombined = [
      d.travelCategory ? `Category: ${d.travelCategory}` : '',
      d.specialRequirements ? d.specialRequirements : '',
    ]
      .filter(Boolean)
      .join(' | ');

    return {
      summaryTitle: `Custom Plan: ${sanitizeDisplayText(d.preferredDestinations, 100)}`,
      row: {
        id,
        created_at: createdAt,
        enquiry_type: 'custom_tour',
        full_name: sanitizeSpreadsheetText(d.fullName, 80),
        phone: sanitizeSpreadsheetText(normalizedPhone, 20),
        email: sanitizeSpreadsheetText(d.email, 120),
        tour_name: 'Apni Pasand Ka India Tour',
        tour_slug: 'apni-pasand-ka-india-tour',
        departure_city: sanitizeSpreadsheetText(d.departureCity, 80),
        destinations: sanitizeSpreadsheetText(d.preferredDestinations, 200),
        departure_date: sanitizeSpreadsheetText(d.departureDate, 20),
        return_date: sanitizeSpreadsheetText(d.returnDate, 20),
        adults: d.adults,
        children: d.children,
        senior_citizens: d.seniorCitizens,
        rooms: d.rooms,
        hotel_preference: sanitizeSpreadsheetText(d.accommodationPreference, 80),
        transport_preference: sanitizeSpreadsheetText(d.transportPreference, 80),
        meal_preference: sanitizeSpreadsheetText(d.mealPreference, 80),
        budget: sanitizeSpreadsheetText(d.budgetRange, 80),
        message: sanitizeSpreadsheetText(notesCombined, 500),
        status: 'NEW',
        source: 'website',
      },
    };
  }

  const d = payload.input;
  const normalizedPhone = normalizeIndianPhone(d.phone);
  const messageCombined = [
    `Travel Month: ${d.travelMonth}`,
    d.notes ? d.notes : '',
  ]
    .filter(Boolean)
    .join(' | ');

  return {
    summaryTitle: sanitizeDisplayText(d.preferredCircuit, 140),
    row: {
      id,
      created_at: createdAt,
      enquiry_type: 'general_enquiry',
      full_name: sanitizeSpreadsheetText(d.fullName, 80),
      phone: sanitizeSpreadsheetText(normalizedPhone, 20),
      email: sanitizeSpreadsheetText(d.email, 120),
      tour_name: sanitizeSpreadsheetText(d.preferredCircuit, 140),
      tour_slug: sanitizeSpreadsheetText(payload.matchedTourSlug, 140),
      departure_city: sanitizeSpreadsheetText(d.departureCity, 80),
      destinations: sanitizeSpreadsheetText(d.destinationRegion, 80),
      departure_date: sanitizeSpreadsheetText(d.departureDate, 20),
      return_date: sanitizeSpreadsheetText(d.returnDate, 20),
      adults: d.travellers,
      children: 0,
      senior_citizens: 0,
      rooms: 1,
      hotel_preference: '',
      transport_preference: '',
      meal_preference: '',
      budget: 'On Request',
      message: sanitizeSpreadsheetText(messageCombined, 500),
      status: 'NEW',
      source: 'website',
    },
  };
}

/**
 * Centralized frontend enquiry submission service backed temporarily by SheetDB.
 * Designed independently of React components so a future Fastify / Express REST API
 * can replace this transport without changing any form component contracts.
 */
export async function submitEnquiry(
  payload: SubmitEnquiryPayload,
  existingId?: string
): Promise<EnquirySubmissionConfirmation> {
  // Basic automated spam guard via hidden honeypot field
  if (payload.input.websiteTrap && payload.input.websiteTrap.trim().length > 0) {
    throw new EnquirySubmissionError(
      'Unable to verify your submission. Please try again or reach our Ranchi travel desk directly on WhatsApp.',
      'SPAM_TRAP_TRIGGERED',
      false
    );
  }

  const endpoint = getSheetDbEndpoint();
  const id = existingId ?? generateEnquiryUuid();
  const referenceNumber = formatReferenceNumber(id);
  const createdAt = new Date().toISOString();

  const { row, summaryTitle } = mapPayloadToSheetDbRow(payload, id, createdAt);
  const body: SheetDbRequestPayload = {
    data: [row],
  };

  const controller = new AbortController();
  const timeoutHandle = setTimeout(() => {
    controller.abort();
  }, SHEETDB_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timeoutHandle);
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new EnquirySubmissionError(
        'The enquiry request timed out before we received a confirmation from our sheet service. Your enquiry may already have been recorded.',
        'TIMEOUT',
        true
      );
    }

    throw new EnquirySubmissionError(
      'We could not confirm a network connection to the enquiry service. Please check your connection, retry, or send your enquiry directly via WhatsApp.',
      'NETWORK_ERROR',
      true
    );
  } finally {
    clearTimeout(timeoutHandle);
  }

  let parsedJson: unknown = null;
  try {
    parsedJson = await response.json();
  } catch {
    if (response.ok) {
      throw new EnquirySubmissionError(
        'The enquiry service returned an unreadable response, so we could not verify whether your enquiry was saved.',
        'INVALID_RESPONSE',
        true,
        response.status
      );
    }
  }

  if (!response.ok) {
    const isServerTransient = response.status >= 502 && response.status <= 504;
    throw new EnquirySubmissionError(
      isServerTransient
        ? 'The enquiry service is temporarily busy and the submission outcome is uncertain. You can retry or send your details directly on WhatsApp.'
        : 'Unable to submit your enquiry right now. Please verify your details and retry, or continue directly on WhatsApp.',
      'HTTP_ERROR',
      isServerTransient,
      response.status
    );
  }

  const createdCount =
    parsedJson !== null &&
    typeof parsedJson === 'object' &&
    'created' in parsedJson &&
    typeof (parsedJson as { created?: unknown }).created === 'number'
      ? (parsedJson as { created: number }).created
      : 0;

  if (createdCount < 1) {
    throw new EnquirySubmissionError(
      'The enquiry service did not confirm record creation. Please retry or contact us via WhatsApp.',
      'INVALID_RESPONSE',
      true,
      response.status
    );
  }

  const formattedMessage = buildFallbackWhatsAppMessage(payload, referenceNumber);

  return {
    id,
    referenceNumber,
    createdAt,
    enquiryType: payload.enquiryType,
    summaryTitle,
    whatsappUrl: buildWhatsAppEnquiryUrl(formattedMessage),
    callUrl: getDirectCallUrl(),
    formattedMessage,
  };
}

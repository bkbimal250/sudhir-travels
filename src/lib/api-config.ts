import type {
  ApiErrorResponse,
  ApiSuccessResponse,
  BackendDataSourceMode,
} from '@/types/backend-contracts';

/**
 * Frontend API integration configuration for future Express.js / Fastify backend.
 * Currently defaults to `'local-catalog'` with zero outbound backend API traffic.
 */
const rawBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ?? '';
const rawMode = process.env.NEXT_PUBLIC_DATA_SOURCE_MODE?.trim();

export const API_CONFIG = {
  baseUrl: rawBaseUrl.replace(/\/+$/, ''),
  dataSourceMode: (rawMode === 'rest-api' ? 'rest-api' : 'local-catalog') as BackendDataSourceMode,
  timeoutMs: 12_000,
} as const;

export function isRestApiConfigured(): boolean {
  return API_CONFIG.dataSourceMode === 'rest-api' && API_CONFIG.baseUrl.length > 0;
}

/**
 * Canonical REST API endpoint paths aligned with BACKEND_INTEGRATION.md.
 */
export const API_ENDPOINTS = {
  tours: '/api/v1/tours',
  tourBySlug: (slug: string) => `/api/v1/tours/${encodeURIComponent(slug)}`,
  tourItinerary: (tourId: string) => `/api/v1/tours/${encodeURIComponent(tourId)}/itinerary`,
  tourPricing: (tourId: string) => `/api/v1/tours/${encodeURIComponent(tourId)}/pricing`,
  tourQuoteEstimate: '/api/v1/pricing/quote-estimate',
  destinations: '/api/v1/destinations',
  destinationBySlug: (slug: string) => `/api/v1/destinations/${encodeURIComponent(slug)}`,
  hotels: '/api/v1/hotels',
  departures: '/api/v1/departures',
  enquiries: '/api/v1/enquiries',
  enquiryById: (ticketId: string) => `/api/v1/enquiries/${encodeURIComponent(ticketId)}`,
  bookings: '/api/v1/bookings',
  bookingById: (bookingId: string) => `/api/v1/bookings/${encodeURIComponent(bookingId)}`,
  paymentOrders: '/api/v1/payments/orders',
  paymentVerify: '/api/v1/payments/verify',
  smsDispatch: '/api/v1/notifications/sms',
  whatsappDispatch: '/api/v1/notifications/whatsapp',
  authRequestOtp: '/api/v1/auth/otp/request',
  authVerifyOtp: '/api/v1/auth/otp/verify',
  authMe: '/api/v1/auth/me',
  adminDashboardSummary: '/api/v1/admin/dashboard/summary',
  adminAuditLogs: '/api/v1/admin/audit-logs',
} as const;

export class ApiIntegrationError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(message: string, statusCode = 500, code = 'API_INTEGRATION_ERROR') {
    super(message);
    this.name = 'ApiIntegrationError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

/**
 * Typed HTTP client wrapper reserved for future REST API integration.
 * Throws immediately when `NEXT_PUBLIC_DATA_SOURCE_MODE` is `'local-catalog'`
 * so local builds never fire accidental unconfigured requests.
 */
export async function apiRequest<TResponse>(
  path: string,
  init: RequestInit = {}
): Promise<ApiSuccessResponse<TResponse>> {
  if (!isRestApiConfigured()) {
    throw new ApiIntegrationError(
      'REST API mode is not active. Set NEXT_PUBLIC_DATA_SOURCE_MODE=rest-api and NEXT_PUBLIC_API_BASE_URL to enable backend requests.',
      503,
      'REST_API_NOT_CONFIGURED'
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers ?? {}),
      },
      credentials: 'include',
      signal: controller.signal,
    });

    const payload = (await response.json()) as
      | ApiSuccessResponse<TResponse>
      | ApiErrorResponse;

    if (!response.ok || !payload.success) {
      const errPayload = payload as ApiErrorResponse;
      throw new ApiIntegrationError(
        errPayload?.error?.message ?? `Request failed with status ${response.status}`,
        errPayload?.error?.statusCode ?? response.status,
        errPayload?.error?.code ?? 'HTTP_ERROR'
      );
    }

    return payload;
  } finally {
    clearTimeout(timeout);
  }
}

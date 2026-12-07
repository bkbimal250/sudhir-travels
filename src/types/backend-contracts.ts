/**
 * Documented Frontend-to-Backend Integration Contracts for No.1 Tour & Travels (MSR Management).
 *
 * Designed for a future REST API server built with Express.js or Fastify backed by
 * MongoDB or PostgreSQL. No backend runtime, database driver, payment SDK, or messaging
 * webhook is executed in the current frontend-only phase.
 */

import type {
  AvailabilityStatus,
  Coordinates,
  DayMealPlan,
  IndiaRegion,
  MacroIndiaZone,
  PhysicalDifficulty,
  PricingStatus,
  RouteStop,
  TravelStyle,
} from '@/types/travel';

// ============================================================================
// 0. SHARED API RESPONSE ENVELOPES & PAGINATION
// ============================================================================

export type BackendDataSourceMode = 'local-catalog' | 'rest-api';

export interface ApiPaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  requestId: string;
  timestamp: string;
}

export interface ApiPaginatedResponse<T> {
  success: true;
  data: T[];
  pagination: ApiPaginationMeta;
  requestId: string;
  timestamp: string;
}

export interface ApiErrorDetail {
  field?: string;
  code: string;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    statusCode: number;
    details?: ApiErrorDetail[];
  };
  requestId: string;
  timestamp: string;
}

// ============================================================================
// 1. TOUR MANAGEMENT
// ============================================================================

export type TourPublishStatus = 'draft' | 'published' | 'archived';

export interface TourRecordDTO {
  id: string;
  order: number;
  slug: string;
  packageType: 'fixed' | 'custom';
  publishStatus: TourPublishStatus;
  title: string;
  hindiTitle: string;
  shortDescription: string;
  detailedOverview: string;
  state: string;
  region: IndiaRegion;
  macroZone: MacroIndiaZone;
  destinations: string[];
  categories: TravelStyle[];
  tags: string[];
  durationDays: number;
  durationNights: number;
  isFlexibleDuration: boolean;
  primaryDepartureCity: string;
  proposedJoiningPoint: string;
  returnDropOffPoint: string;
  proposedTransportModes: string[];
  highlights: string[];
  hotelCategory: string;
  includedFacilities: string[];
  excludedFacilities: string[];
  bestTravelSeason: string;
  physicalDifficulty: PhysicalDifficulty;
  confirmedCoordinates: Coordinates;
  pricingStatus: PricingStatus | 'Published';
  availabilityStatus: AvailabilityStatus | 'Open';
  updatedAt: string;
  createdAt: string;
}

export interface TourListQueryParams {
  page?: number;
  pageSize?: number;
  region?: IndiaRegion | 'All';
  macroZone?: MacroIndiaZone | 'All';
  state?: string;
  category?: TravelStyle | 'All';
  publishStatus?: TourPublishStatus;
  search?: string;
  sortBy?: 'featured' | 'duration-asc' | 'duration-desc' | 'name-asc' | 'name-desc';
}

export interface CreateTourRequest {
  slug: string;
  packageType: 'fixed' | 'custom';
  title: string;
  hindiTitle: string;
  shortDescription: string;
  detailedOverview: string;
  state: string;
  region: IndiaRegion;
  macroZone: MacroIndiaZone;
  destinations: string[];
  categories: TravelStyle[];
  durationDays: number;
  durationNights: number;
  primaryDepartureCity: string;
  confirmedCoordinates: Coordinates;
}

export type UpdateTourRequest = Partial<CreateTourRequest> & {
  publishStatus?: TourPublishStatus;
  pricingStatus?: PricingStatus | 'Published';
  availabilityStatus?: AvailabilityStatus | 'Open';
};

// ============================================================================
// 2. DESTINATIONS (36 INDIAN STATES & UNION TERRITORIES)
// ============================================================================

export interface DestinationRecordDTO {
  id: string;
  slug: string;
  name: string;
  hindiName: string;
  entityType: 'State' | 'Union Territory';
  capitalCity: string;
  macroZone: Exclude<MacroIndiaZone, 'All India'>;
  headline: string;
  introduction: string;
  historicalSignificance: string;
  localCulture: string;
  bestMonths: string;
  linkedTourIds: string[];
  isDomesticOnly: true;
  updatedAt: string;
}

export interface DestinationListQueryParams {
  macroZone?: Exclude<MacroIndiaZone, 'All India'> | 'All';
  entityType?: 'State' | 'Union Territory' | 'All';
  search?: string;
}

export interface UpsertDestinationRequest {
  slug: string;
  name: string;
  hindiName: string;
  entityType: 'State' | 'Union Territory';
  capitalCity: string;
  macroZone: Exclude<MacroIndiaZone, 'All India'>;
  headline: string;
  introduction: string;
  bestMonths: string;
  linkedTourIds: string[];
}

// ============================================================================
// 3. TOUR ITINERARIES
// ============================================================================

export interface ItineraryDayDTO {
  dayNumber: number;
  title: string;
  summary: string;
  sightseeingAttractions: string[];
  overnightCity: string;
  meals: DayMealPlan;
  routeStop?: RouteStop;
  illustrativeNote?: string;
}

export interface TourItineraryRecordDTO {
  tourId: string;
  tourSlug: string;
  version: number;
  isIllustrativeDraft: boolean;
  days: ItineraryDayDTO[];
  updatedAt: string;
}

export interface ReplaceItineraryRequest {
  isIllustrativeDraft: boolean;
  days: ItineraryDayDTO[];
}

// ============================================================================
// 4. HOTEL MANAGEMENT
// ============================================================================

export type HotelStayTier = 'Budget' | 'Standard' | 'Deluxe' | 'Heritage / Premium';

export interface HotelPartnerDTO {
  id: string;
  name: string;
  city: string;
  state: string;
  tier: HotelStayTier;
  isIllustrativePlaceholder: boolean;
  defaultRoomType: string;
  mealPlansSupported: string[];
  verifiedByMsrManagement: boolean;
  contactPhone?: string;
  updatedAt: string;
}

export interface RoomAllocationDTO {
  id: string;
  departureScheduleId: string;
  hotelId: string;
  roomType: string;
  totalRoomsBlocked: number;
  roomsConfirmed: number;
  checkInDate: string;
  checkOutDate: string;
}

export interface TourHotelMappingDTO {
  tourId: string;
  dayNumbers: number[];
  tier: HotelStayTier;
  primaryHotelId: string;
  fallbackHotelIds: string[];
  isConfirmedProperty: boolean;
}

// ============================================================================
// 5. DEPARTURE SCHEDULES
// ============================================================================

export type DepartureScheduleStatus =
  | 'TENTATIVE_ON_REQUEST'
  | 'OPEN_FOR_BOOKING'
  | 'FILLING_FAST'
  | 'SOLD_OUT'
  | 'CANCELLED';

export interface DepartureScheduleDTO {
  id: string;
  tourId: string;
  departureCity: string;
  joiningPoint: string;
  departureDate: string; // ISO date YYYY-MM-DD
  returnDate: string; // ISO date YYYY-MM-DD
  totalCapacity: number;
  seatsConfirmed: number;
  seatsAvailable: number;
  status: DepartureScheduleStatus;
  transportModeLabel: string;
  coordinatorAssigned?: string;
}

export interface CreateDepartureScheduleRequest {
  tourId: string;
  departureCity: string;
  joiningPoint: string;
  departureDate: string;
  returnDate: string;
  totalCapacity: number;
  transportModeLabel: string;
}

export interface UpdateDepartureScheduleRequest {
  status?: DepartureScheduleStatus;
  totalCapacity?: number;
  coordinatorAssigned?: string;
}

// ============================================================================
// 6. PACKAGE PRICING
// ============================================================================

export type PricingMode = 'ON_REQUEST' | 'SEASONAL_TARIFF';

export interface PackagePricingRuleDTO {
  id: string;
  tourId: string;
  pricingMode: PricingMode;
  currency: 'INR';
  seasonLabel: string;
  validFrom: string;
  validTo: string;
  stayTier: HotelStayTier;
  perAdultInr: number | null;
  perChildWithBedInr: number | null;
  perChildWithoutBedInr: number | null;
  singleSupplementInr: number | null;
  gstPercentage: number;
  requiresMsrDeskQuote: boolean;
}

export interface QuoteEstimateRequest {
  tourId: string;
  departureScheduleId?: string;
  stayTier: HotelStayTier;
  adults: number;
  childrenWithBed: number;
  childrenWithoutBed: number;
  rooms: number;
  departureCity: string;
}

export interface QuoteEstimateDTO {
  quoteId: string;
  tourId: string;
  pricingMode: PricingMode;
  currency: 'INR';
  baseFareInr: number | null;
  gstAmountInr: number | null;
  totalEstimatedInr: number | null;
  validUntil: string;
  disclaimer: string;
}

// ============================================================================
// 7. CUSTOMER ENQUIRIES
// ============================================================================

export type EnquiryStatus =
  | 'NEW'
  | 'CONTACTED'
  | 'QUOTE_SENT'
  | 'FOLLOW_UP'
  | 'CONVERTED_TO_BOOKING'
  | 'CLOSED';

export interface CreateEnquiryRequest {
  kind: 'general' | 'tour-specific' | 'custom-planner';
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  departureCity: string;
  tourSlug?: string;
  destinationRegion?: IndiaRegion;
  preferredDestinations?: string;
  travelMonthOrDate: string;
  adults: number;
  children?: number;
  seniorCitizens?: number;
  rooms?: number;
  stayPreference?: string;
  transportPreference?: string;
  mealPreference?: string;
  budgetRange?: string;
  notes?: string;
  sourcePageUrl?: string;
}

export interface EnquiryTicketDTO {
  ticketId: string;
  referenceCode: string;
  status: EnquiryStatus;
  kind: CreateEnquiryRequest['kind'];
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  departureCity: string;
  tourSlug?: string;
  summaryTitle: string;
  assignedCoordinator?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryStatusUpdateRequest {
  status: EnquiryStatus;
  assignedCoordinator?: string;
  internalNote?: string;
}

// ============================================================================
// 8. BOOKING MANAGEMENT
// ============================================================================

export type BookingStatus =
  | 'PROVISIONAL_HOLD'
  | 'ADVANCE_PENDING'
  | 'CONFIRMED'
  | 'PARTIALLY_PAID'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'REFUND_IN_PROGRESS';

export interface BookingPassengerDTO {
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  idProofType: 'Aadhaar' | 'Passport' | 'Voter ID' | 'Driving Licence';
  idProofLastFour?: string;
  isSeniorCitizen: boolean;
  mealNote?: string;
}

export interface CreateBookingRequest {
  enquiryTicketId?: string;
  tourId: string;
  departureScheduleId?: string;
  stayTier: HotelStayTier;
  departureCity: string;
  roomsRequested: number;
  passengers: BookingPassengerDTO[];
  primaryContactName: string;
  primaryContactPhone: string;
  primaryContactEmail?: string;
  acceptedProvisionalTerms: boolean;
}

export interface BookingRecordDTO {
  bookingId: string;
  bookingReference: string;
  customerId?: string;
  tourId: string;
  tourTitle: string;
  departureDate: string;
  departureCity: string;
  status: BookingStatus;
  currency: 'INR';
  totalQuotedInr: number | null;
  amountPaidInr: number;
  balanceDueInr: number | null;
  passengers: BookingPassengerDTO[];
  createdAt: string;
  updatedAt: string;
}

export interface UpdateBookingStatusRequest {
  status: BookingStatus;
  reason?: string;
}

// ============================================================================
// 9. PAYMENT INTEGRATION (RAZORPAY / UPI / BANK TRANSFER)
// ============================================================================

export type PaymentGatewayProvider = 'razorpay' | 'cashfree' | 'upi-manual' | 'bank-transfer';
export type PaymentTransactionStatus =
  | 'CREATED'
  | 'AUTHORIZED'
  | 'CAPTURED'
  | 'FAILED'
  | 'REFUNDED';

export interface PaymentOrderRequest {
  bookingId: string;
  amountInr: number;
  provider: PaymentGatewayProvider;
  purpose: 'BOOKING_ADVANCE' | 'BALANCE_PAYMENT' | 'CUSTOM_QUOTE_DEPOSIT';
}

export interface PaymentOrderResponse {
  paymentOrderId: string;
  gatewayOrderId: string;
  provider: PaymentGatewayProvider;
  currency: 'INR';
  amountInr: number;
  bookingReference: string;
  checkoutKeyHint?: string;
  expiresAt: string;
}

export interface VerifyPaymentRequest {
  paymentOrderId: string;
  gatewayOrderId: string;
  gatewayPaymentId: string;
  gatewaySignature: string;
}

export interface PaymentTransactionDTO {
  transactionId: string;
  bookingId: string;
  provider: PaymentGatewayProvider;
  amountInr: number;
  currency: 'INR';
  status: PaymentTransactionStatus;
  utrOrGatewayRef?: string;
  recordedAt: string;
}

export interface PaymentWebhookPayload {
  provider: PaymentGatewayProvider;
  eventType: string;
  gatewayOrderId: string;
  gatewayPaymentId?: string;
  amountInr: number;
  signatureHeader: string;
  receivedAt: string;
}

// ============================================================================
// 10. SMS NOTIFICATIONS (INDIA DLT COMPLIANT)
// ============================================================================

export type SmsTemplateId =
  | 'ENQUIRY_RECEIVED_ACK'
  | 'QUOTE_SHARED_ALERT'
  | 'BOOKING_CONFIRMED'
  | 'PAYMENT_RECEIPT'
  | 'DEPARTURE_REMINDER_24H'
  | 'CUSTOMER_LOGIN_OTP';

export interface SmsDispatchRequest {
  recipientPhone: string;
  templateId: SmsTemplateId;
  dltTemplateId: string;
  senderId: string; // e.g. 6-char registered DLT header
  variables: Record<string, string>;
  relatedEntityId?: string;
}

export interface SmsDispatchResponse {
  messageId: string;
  providerStatus: 'QUEUED' | 'SENT' | 'DELIVERED' | 'FAILED';
  dltTemplateId: string;
  dispatchedAt: string;
}

// ============================================================================
// 11. WHATSAPP NOTIFICATIONS (WHATSAPP BUSINESS CLOUD API)
// ============================================================================

export type WhatsAppTemplateName =
  | 'enquiry_acknowledgement_hi_en'
  | 'custom_itinerary_pdf_share'
  | 'booking_voucher_confirmation'
  | 'ranchi_boarding_point_pin';

export interface WhatsAppTemplateMessageRequest {
  recipientPhoneE164: string;
  templateName: WhatsAppTemplateName;
  languageCode: 'en_IN' | 'hi';
  bodyParameters: string[];
  documentUrl?: string;
  relatedEnquiryOrBookingId?: string;
}

export interface WhatsAppNotificationLogDTO {
  logId: string;
  wamid?: string;
  recipientPhoneE164: string;
  templateName: WhatsAppTemplateName;
  deliveryStatus: 'QUEUED' | 'SENT' | 'DELIVERED' | 'READ' | 'FAILED';
  updatedAt: string;
}

export interface WhatsAppWebhookEvent {
  wamid: string;
  recipientPhoneE164: string;
  status: 'sent' | 'delivered' | 'read' | 'failed';
  timestampIso: string;
  errorMessage?: string;
}

// ============================================================================
// 12. CUSTOMER AUTHENTICATION & RBAC
// ============================================================================

export type UserRole = 'customer' | 'agent' | 'admin';

export interface CustomerProfileDTO {
  userId: string;
  fullName: string;
  phone: string;
  email?: string;
  homeCity: string;
  role: UserRole;
  phoneVerified: boolean;
  createdAt: string;
}

export interface AuthOtpRequest {
  phone: string;
  channel: 'sms' | 'whatsapp';
}

export interface AuthVerifyOtpRequest {
  phone: string;
  otpCode: string;
}

export interface AuthSessionResponse {
  accessTokenExpiresAt: string;
  user: CustomerProfileDTO;
}

// ============================================================================
// 13. ADMIN DASHBOARD (MSR MANAGEMENT OPERATIONS)
// ============================================================================

export interface PipelineMetricsDTO {
  newEnquiriesLast24h: number;
  quotesPendingApproval: number;
  provisionalBookings: number;
  confirmedDeparturesNext30Days: number;
  collectedRevenueInr: number;
}

export interface AdminInventoryAlertDTO {
  severity: 'info' | 'warning' | 'action-required';
  module: 'tours' | 'departures' | 'hotels' | 'payments' | 'legal';
  message: string;
  actionHref?: string;
}

export interface AdminDashboardSummaryDTO {
  generatedAt: string;
  metrics: PipelineMetricsDTO;
  topRequestedTourSlugs: Array<{ slug: string; title: string; enquiryCount: number }>;
  alerts: AdminInventoryAlertDTO[];
}

export interface AdminAuditLogDTO {
  auditId: string;
  actorUserId: string;
  actorRole: UserRole;
  action: string;
  resourceType:
    | 'tour'
    | 'destination'
    | 'itinerary'
    | 'hotel'
    | 'departure'
    | 'pricing'
    | 'enquiry'
    | 'booking'
    | 'payment';
  resourceId: string;
  createdAt: string;
}

/**
 * Unified Frontend Service Contracts for No.1 Tour & Travels.
 *
 * Each interface decouples UI/page components from the underlying data adapter
 * (`local-catalog` static datasets today vs `rest-api` Express/Fastify tomorrow).
 */

import type {
  AdminAuditLogDTO,
  AdminDashboardSummaryDTO,
  AuthOtpRequest,
  AuthSessionResponse,
  AuthVerifyOtpRequest,
  BookingRecordDTO,
  CreateBookingRequest,
  CreateEnquiryRequest,
  CustomerProfileDTO,
  DepartureScheduleDTO,
  EnquiryTicketDTO,
  HotelPartnerDTO,
  PaymentOrderRequest,
  PaymentOrderResponse,
  PaymentTransactionDTO,
  QuoteEstimateDTO,
  QuoteEstimateRequest,
  SmsDispatchRequest,
  SmsDispatchResponse,
  VerifyPaymentRequest,
  WhatsAppNotificationLogDTO,
  WhatsAppTemplateMessageRequest,
} from '@/types/backend-contracts';
import type {
  DestinationGuide,
  MacroIndiaZone,
  ServiceResponse,
  TourPackage,
  TourQueryFilters,
} from '@/types/travel';

export interface ITourCatalogService {
  fetchAllTours(): Promise<ServiceResponse<readonly TourPackage[]>>;
  fetchTours(filters?: TourQueryFilters): Promise<ServiceResponse<TourPackage[]>>;
  fetchTourBySlug(slug: string): Promise<ServiceResponse<TourPackage | null>>;
}

export interface IDestinationCatalogService {
  fetchAllDestinations(): Promise<ServiceResponse<readonly DestinationGuide[]>>;
  fetchDestinationsByZone(
    zone?: 'All' | Exclude<MacroIndiaZone, 'All India'>
  ): Promise<ServiceResponse<DestinationGuide[]>>;
  fetchDestinationBySlug(slug: string): Promise<ServiceResponse<DestinationGuide | null>>;
}

export interface IBookingService {
  createEnquiryTicket(input: CreateEnquiryRequest): Promise<EnquiryTicketDTO>;
  listDeparturesForTour(tourId: string): Promise<DepartureScheduleDTO[]>;
  estimateQuote(input: QuoteEstimateRequest): Promise<QuoteEstimateDTO>;
  createBooking(input: CreateBookingRequest): Promise<BookingRecordDTO>;
  getBookingById(bookingId: string): Promise<BookingRecordDTO | null>;
}

export interface IHotelManagementService {
  listPartnerHotels(city?: string): Promise<HotelPartnerDTO[]>;
}

export interface IPaymentService {
  createPaymentOrder(input: PaymentOrderRequest): Promise<PaymentOrderResponse>;
  verifyPayment(input: VerifyPaymentRequest): Promise<PaymentTransactionDTO>;
}

export interface INotificationService {
  sendSmsNotification(input: SmsDispatchRequest): Promise<SmsDispatchResponse>;
  sendWhatsAppTemplate(
    input: WhatsAppTemplateMessageRequest
  ): Promise<WhatsAppNotificationLogDTO>;
}

export interface IAuthService {
  requestLoginOtp(input: AuthOtpRequest): Promise<{ sent: boolean; expiresInSeconds: number }>;
  verifyLoginOtp(input: AuthVerifyOtpRequest): Promise<AuthSessionResponse>;
  getCurrentCustomer(): Promise<CustomerProfileDTO | null>;
}

export interface IAdminDashboardService {
  getDashboardSummary(): Promise<AdminDashboardSummaryDTO>;
  getRecentAuditLogs(limit?: number): Promise<AdminAuditLogDTO[]>;
}

# Backend Integration Architecture Guide — No.1 Tour & Travels

This document defines the proposed REST API architecture and frontend service contracts for connecting the **No.1 Tour & Travels** Next.js frontend to a future backend built with **Express.js** or **Fastify** using **PostgreSQL** or **MongoDB**.

> **Current Status:** The application is **100% frontend-only** running in `local-catalog` / `client-preview` mode. No backend server, database, payment gateway, SMS gateway, or WhatsApp Cloud API webhook is implemented in this repository yet.

---

## 1. Frontend Service Abstraction Overview

The frontend isolates all data fetching and submission workflows behind TypeScript interfaces and adapters:

| File | Purpose |
| --- | --- |
| `src/types/backend-contracts.ts` | Canonical DTOs and Request/Response types for all 13 backend domains |
| `src/lib/api-config.ts` | Reads `NEXT_PUBLIC_DATA_SOURCE_MODE` & `NEXT_PUBLIC_API_BASE_URL`; exports `API_ENDPOINTS` & `apiRequest<T>()` |
| `src/services/contracts.ts` | Repository/service interfaces (`ITourCatalogService`, `IBookingService`, `IPaymentService`, etc.) |
| `src/services/tour-service.ts` | Implements `ITourCatalogService` (`LocalTourCatalogService`) |
| `src/services/destination-service.ts` | Implements `IDestinationCatalogService` (`LocalDestinationCatalogService`) |
| `src/services/enquiry.service.ts` | Centralized frontend enquiry submission service (temporary SheetDB transport today; replaceable with Express/Fastify `POST /api/v1/enquiries` later) |

---

## 2. Standard API Conventions

- **Base URL**: Configured via `NEXT_PUBLIC_API_BASE_URL` (e.g., `https://api.no1tourandtravels.in`)
- **API Prefix**: `/api/v1`
- **Auth**: HttpOnly Secure cookies (recommended for web sessions) + Bearer JWT option for admin tools; CSRF protection on mutating cookie routes
- **Currency**: Always `INR` (integer rupees or paise consistently — DTOs use `number` in INR)
- **Date Format**: ISO-8601 (`YYYY-MM-DD` for travel dates, full UTC timestamp for audit records)

### Standard Response Envelopes

```ts
// Success
interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  requestId: string;
  timestamp: string;
}

// Paginated list
interface ApiPaginatedResponse<T> {
  success: true;
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
  requestId: string;
  timestamp: string;
}

// Error
interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    statusCode: number;
    details?: Array<{ field?: string; code: string; message: string }>;
  };
  requestId: string;
  timestamp: string;
}
```

---

## 3. Recommended Database Mapping (PostgreSQL vs MongoDB)

| Domain | PostgreSQL Tables (Relational) | MongoDB Collections (Document) |
| --- | --- | --- |
| Tours & Itineraries | `tours`, `tour_itinerary_days`, `tour_route_stops` | `tours` (embedded `itineraryDays[]`, `routeStops[]`) |
| Destinations | `destinations` (36 State/UT records) | `destinations` |
| Hotels | `hotels`, `tour_hotel_mappings`, `room_allocations` | `hotels`, `room_allocations` |
| Departures & Pricing | `departure_schedules`, `package_pricing_rules` | `departures`, `pricing_rules` |
| Enquiries & Bookings | `enquiries`, `bookings`, `booking_passengers` | `enquiries`, `bookings` |
| Payments | `payment_orders`, `payment_transactions` | `payment_transactions` |
| Notifications | `sms_logs`, `whatsapp_logs` | `notification_logs` |
| Auth & Admin | `users`, `otp_challenges`, `admin_audit_logs` | `users`, `otp_challenges`, `audit_logs` |

---

## 4. Proposed REST API Endpoints & Interfaces (All 13 Modules)

All TypeScript interfaces referenced below are exported verbatim from `src/types/backend-contracts.ts`.

### Module 1 — Tour Management
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/tours` | Public | Query: `TourListQueryParams` | `ApiPaginatedResponse<TourRecordDTO>` |
| `GET` | `/api/v1/tours/:slug` | Public | Path param: `slug` | `ApiSuccessResponse<TourRecordDTO>` |
| `POST` | `/api/v1/tours` | Admin | Body: `CreateTourRequest` | `ApiSuccessResponse<TourRecordDTO>` |
| `PATCH` | `/api/v1/tours/:tourId` | Admin | Body: `UpdateTourRequest` | `ApiSuccessResponse<TourRecordDTO>` |
| `DELETE` | `/api/v1/tours/:tourId` | Admin | Path param: `tourId` | `ApiSuccessResponse<{ archived: true }>` |

### Module 2 — Destinations (36 Indian States & UTs)
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/destinations` | Public | Query: `DestinationListQueryParams` | `ApiSuccessResponse<DestinationRecordDTO[]>` |
| `GET` | `/api/v1/destinations/:slug` | Public | Path param: `slug` | `ApiSuccessResponse<DestinationRecordDTO>` |
| `PUT` | `/api/v1/destinations/:slug` | Admin | Body: `UpsertDestinationRequest` | `ApiSuccessResponse<DestinationRecordDTO>` |

### Module 3 — Tour Itineraries
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/tours/:tourId/itinerary` | Public | Path param: `tourId` | `ApiSuccessResponse<TourItineraryRecordDTO>` |
| `PUT` | `/api/v1/tours/:tourId/itinerary` | Admin | Body: `ReplaceItineraryRequest` | `ApiSuccessResponse<TourItineraryRecordDTO>` |

### Module 4 — Hotel Management
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/hotels` | Public / Agent | Query: `city`, `state`, `tier` | `ApiPaginatedResponse<HotelPartnerDTO>` |
| `POST` | `/api/v1/hotels` | Admin | Body: `Omit<HotelPartnerDTO, 'id' | 'updatedAt'>` | `ApiSuccessResponse<HotelPartnerDTO>` |
| `POST` | `/api/v1/hotels/allocations` | Admin | Body: `Omit<RoomAllocationDTO, 'id'>` | `ApiSuccessResponse<RoomAllocationDTO>` |
| `GET` | `/api/v1/tours/:tourId/hotels` | Public | Path param: `tourId` | `ApiSuccessResponse<TourHotelMappingDTO[]>` |

### Module 5 — Departure Schedules
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/departures` | Public | Query: `tourId`, `departureCity`, `fromDate` | `ApiPaginatedResponse<DepartureScheduleDTO>` |
| `POST` | `/api/v1/departures` | Admin | Body: `CreateDepartureScheduleRequest` | `ApiSuccessResponse<DepartureScheduleDTO>` |
| `PATCH` | `/api/v1/departures/:scheduleId` | Admin | Body: `UpdateDepartureScheduleRequest` | `ApiSuccessResponse<DepartureScheduleDTO>` |

### Module 6 — Package Pricing
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/tours/:tourId/pricing` | Public | Query: `seasonLabel`, `stayTier` | `ApiSuccessResponse<PackagePricingRuleDTO[]>` |
| `PUT` | `/api/v1/tours/:tourId/pricing` | Admin | Body: `PackagePricingRuleDTO` | `ApiSuccessResponse<PackagePricingRuleDTO>` |
| `POST` | `/api/v1/pricing/quote-estimate` | Public | Body: `QuoteEstimateRequest` | `ApiSuccessResponse<QuoteEstimateDTO>` |

### Module 7 — Customer Enquiries
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `POST` | `/api/v1/enquiries` | Public (Rate-limited) | Body: `CreateEnquiryRequest` | `ApiSuccessResponse<EnquiryTicketDTO>` |
| `GET` | `/api/v1/enquiries` | Agent / Admin | Query: `status`, `kind`, `page` | `ApiPaginatedResponse<EnquiryTicketDTO>` |
| `PATCH` | `/api/v1/enquiries/:ticketId` | Agent / Admin | Body: `EnquiryStatusUpdateRequest` | `ApiSuccessResponse<EnquiryTicketDTO>` |

### Module 8 — Booking Management
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `POST` | `/api/v1/bookings` | Customer / Agent | Body: `CreateBookingRequest` | `ApiSuccessResponse<BookingRecordDTO>` |
| `GET` | `/api/v1/bookings/:bookingId` | Owner / Agent / Admin | Path param: `bookingId` | `ApiSuccessResponse<BookingRecordDTO>` |
| `GET` | `/api/v1/bookings` | Customer (`mine`) / Admin | Query: `status`, `page` | `ApiPaginatedResponse<BookingRecordDTO>` |
| `PATCH` | `/api/v1/bookings/:bookingId/status` | Agent / Admin | Body: `UpdateBookingStatusRequest` | `ApiSuccessResponse<BookingRecordDTO>` |

### Module 9 — Payment Integration (Razorpay / Cashfree / UPI)
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `POST` | `/api/v1/payments/orders` | Customer / Agent | Body: `PaymentOrderRequest` | `ApiSuccessResponse<PaymentOrderResponse>` |
| `POST` | `/api/v1/payments/verify` | Customer / Agent | Body: `VerifyPaymentRequest` | `ApiSuccessResponse<PaymentTransactionDTO>` |
| `POST` | `/api/v1/payments/webhooks/:provider` | Gateway HMAC Signature | Body: `PaymentWebhookPayload` | `ApiSuccessResponse<{ acknowledged: true }>` |

### Module 10 — SMS Notifications (India TRAI DLT Compliant)
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `POST` | `/api/v1/notifications/sms` | Internal / Agent / Admin | Body: `SmsDispatchRequest` | `ApiSuccessResponse<SmsDispatchResponse>` |

*DLT Requirement:* Production Indian SMS gateways (MSG91, Gupshup, Kaleyra, Route Mobile) require registered Principal Entity ID, 6-character `senderId`, and pre-approved `dltTemplateId` strings.

### Module 11 — WhatsApp Notifications (WhatsApp Business Cloud API)
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `POST` | `/api/v1/notifications/whatsapp` | Internal / Agent / Admin | Body: `WhatsAppTemplateMessageRequest` | `ApiSuccessResponse<WhatsAppNotificationLogDTO>` |
| `POST` | `/api/v1/notifications/whatsapp/webhook` | Meta Hub Signature | Body: `WhatsAppWebhookEvent` | `ApiSuccessResponse<{ processed: true }>` |

### Module 12 — Customer Authentication & RBAC
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `POST` | `/api/v1/auth/otp/request` | Public (Rate-limited) | Body: `AuthOtpRequest` | `ApiSuccessResponse<{ sent: boolean; expiresInSeconds: number }>` |
| `POST` | `/api/v1/auth/otp/verify` | Public | Body: `AuthVerifyOtpRequest` | `ApiSuccessResponse<AuthSessionResponse>` |
| `GET` | `/api/v1/auth/me` | Authenticated | Cookie / Bearer | `ApiSuccessResponse<CustomerProfileDTO>` |
| `POST` | `/api/v1/auth/logout` | Authenticated | Cookie / Bearer | `ApiSuccessResponse<{ signedOut: true }>` |

### Module 13 — Admin Dashboard (MSR Management)
| Method | Endpoint | Auth | Request / Query | Response |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/admin/dashboard/summary` | Admin | Query: `rangeDays` | `ApiSuccessResponse<AdminDashboardSummaryDTO>` |
| `GET` | `/api/v1/admin/audit-logs` | Admin | Query: `resourceType`, `page` | `ApiPaginatedResponse<AdminAuditLogDTO>` |

---

## 5. Step-by-Step Guide to Enabling the Live Backend Later

1. **Provision Express.js or Fastify Server**: Implement the routes above using Zod or TypeBox validation aligned with `src/types/backend-contracts.ts`.
2. **Configure CORS & Cookies**: Allow your Next.js `APP_URL` origin with `credentials: true` for OTP session cookies.
3. **Add REST Adapters in `src/services/`**:
   - Create `RestTourCatalogService implements ITourCatalogService` and `RestDestinationCatalogService implements IDestinationCatalogService` calling `apiRequest(...)` from `src/lib/api-config.ts`.
   - Select between `Local*` and `Rest*` implementations via `isRestApiConfigured()`.
   - Update UI enquiry submission handlers (`EnquiryForm.tsx`, `TourEnquiryModal.tsx`, `CustomTourPlanner.tsx`) to await `enquiryService.dispatchFutureApi(payload)` alongside displaying the WhatsApp confirmation summary.
4. **Update Frontend Environment**:
   ```env
   NEXT_PUBLIC_DATA_SOURCE_MODE="rest-api"
   NEXT_PUBLIC_API_BASE_URL="https://api.yourdomain.in"
   ```

---

## 6. Demo Data & Business Information Requiring Confirmation Before Go-Live

- **MSR Management Contact & Office**: Confirm primary phone/WhatsApp (`+91 91555 06500`), Ranchi branch street address, GSTIN, and official business email before enabling transactional invoices or payment receipts.
- **Pricing & Tax Rules**: Current frontend displays `Pricing: On Request`. Confirm per-pax tariffs, child policy, single supplement, and India GST rates (`5%` SAC 998552 tour operator rules vs hotel-inclusive slabs) with your CA before enabling `/api/v1/pricing/quote-estimate` or Razorpay/UPI checkout.
- **Hotels & Fleet**: Replace all illustrative hotel names (`isIllustrative: true`) and generic vehicle references in `src/data/tours/` with verified vendor contracts in `/api/v1/hotels`.
- **Provisional Legal Policies**: Have legal counsel finalize Booking Terms, Cancellation Slabs, and Privacy Policy (including DPDP Act 2023 consent language for passenger Aadhaar/ID records) before collecting customer PII or payments.
- **DLT & WhatsApp Approvals**: Register DLT templates and Meta WhatsApp Business templates before activating SMS or WhatsApp automated dispatch.

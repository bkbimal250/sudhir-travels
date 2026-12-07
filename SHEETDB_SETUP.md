# SheetDB + Google Sheets Setup Guide (Temporary Enquiry Testing)

This guide explains how to connect **No.1 Tour & Travels** (`MSR Management`, `Ranchi, Jharkhand`) to a temporary Google Sheets backend via **SheetDB** exclusively for **customer enquiry submissions** during frontend testing.

> **Important Scope Notice:**
> - **Enquiries Only**: All **20 domestic India tour packages** and **36 State/UT guides** remain strictly in local TypeScript files (`src/data/`). Do **not** move tours into Google Sheets.
> - **Temporary Testing Solution**: This frontend-only integration uses direct browser `fetch(..., { method: "POST" })` calls to SheetDB. For long-term production scale (authentication, bookings, payments, TRAI DLT SMS, admin portal), migrate enquiry submissions to a dedicated backend (`BACKEND_INTEGRATION.md`).

---

## 1. Create the Google Sheet

1. Sign in to Google Drive / Google Sheets with your **MSR Management / No.1 Tour & Travels** Google account.
2. Create a new blank spreadsheet (for example: `No1 Tour & Travels — Website Enquiries`).
3. Rename the bottom sheet tab from `Sheet1` to:
   ```text
   Enquiries
   ```
   *(If you use a different tab name, update `NEXT_PUBLIC_SHEETDB_SHEET_NAME` in `.env.local` to match exactly.)*
4. Copy and paste these **exact 23 column headers** into **Row 1 (`A1:W1`)**, with zero extra spaces or capital letters:

| Col | Header Name | Example / Expected Value |
| --- | --- | --- |
| `A1` | `id` | `550e8400-e29b-41d4-a716-446655440000` (UUID from `crypto.randomUUID()`) |
| `B1` | `created_at` | `2027-01-10T09:15:30.123Z` (ISO-8601 UTC timestamp) |
| `C1` | `enquiry_type` | `tour_enquiry`, `custom_tour`, or `general_enquiry` |
| `D1` | `full_name` | `Ananya Sharma` |
| `E1` | `phone` | `'+919876543210` *(leading `'` protects Sheets from parsing `+91` as a formula)* |
| `F1` | `email` | `ananya.sharma@example.in` *(optional; blank if omitted)* |
| `G1` | `tour_name` | `Char Dham Yatra from Ranchi` or `Apni Pasand Ka India Tour` |
| `H1` | `tour_slug` | `char-dham-yatra` or `apni-pasand-ka-india-tour` |
| `I1` | `departure_city` | `Ranchi` |
| `J1` | `destinations` | `Char Dham Yatra` or `Kashi, Ayodhya, Prayagraj` |
| `K1` | `departure_date` | `2027-05-14` (`YYYY-MM-DD`, optional on quick general enquiries) |
| `L1` | `return_date` | `2027-05-23` (`YYYY-MM-DD`, optional on quick general enquiries) |
| `M1` | `adults` | `2` |
| `N1` | `children` | `0` |
| `O1` | `senior_citizens` | `1` |
| `P1` | `rooms` | `1` |
| `Q1` | `hotel_preference` | `3-Star Comfort Hotels` |
| `R1` | `transport_preference` | `Private AC SUV (Innova Crysta / Ertiga)` |
| `S1` | `meal_preference` | `Pure Vegetarian (Breakfast & Dinner)` |
| `T1` | `budget` | `Balanced Family Comfort (Standard)` or `On Request` |
| `U1` | `message` | `Ground-floor rooms requested for senior parents.` |
| `V1` | `status` | `NEW` |
| `W1` | `source` | `website` |

5. **Recommended Google Sheets formatting**:
   - Select **Column E (`phone`)**, **Column K (`departure_date`)**, and **Column L (`return_date`)** and set **Format → Number → Plain text** so Google Sheets preserves exact strings cleanly.
   - Freeze Row 1 (**View → Freeze → 1 row**).

---

## 2. Create & Harden Your SheetDB API

1. Sign in to [sheetdb.io](https://sheetdb.io/) and click **Create New API**.
2. Paste your Google Sheet URL and authorize SheetDB access to that spreadsheet.
3. Copy your generated API Endpoint URL (example: `https://sheetdb.io/api/v1/abc123xyz789`).
4. **CRITICAL SECURITY HARDENING — Disable Read & Modify Permissions**:
   - Open your SheetDB API **Settings → Permissions**.
   - **Enable ONLY**: `Create` (`POST`).
   - **Disable ALL other operations**:
     - `Read` (`GET`) — **OFF** *(prevents anyone on the internet from reading customer phone numbers/emails)*
     - `Update` (`PATCH` / `PUT`) — **OFF**
     - `Delete` (`DELETE`) — **OFF**
5. **Restrict CORS Allowed Origins** *(where supported by your SheetDB plan)*:
   - Add only your preview/production site origin(s), e.g. `https://yourdomain.in` and `http://localhost:3000`.
6. Keep **Basic Authentication / Bearer Secret disabled** for frontend-only testing, OR use a separate server-side proxy when moving to production (never place private SheetDB Bearer secrets inside `NEXT_PUBLIC_*` env vars).

---

## 3. Configure Environment Variables

Copy `.env.example` to `.env.local` in the project root:

```bash
cp .env.example .env.local
```

Update `.env.local` with your SheetDB URL and Ranchi desk numbers:

```env
NEXT_PUBLIC_SHEETDB_API_URL=https://sheetdb.io/api/v1/your_api_id
NEXT_PUBLIC_SHEETDB_SHEET_NAME=Enquiries
NEXT_PUBLIC_WHATSAPP_NUMBER=919155506500
NEXT_PUBLIC_CONTACT_NUMBER=+919155506500
```

Restart the Next.js dev server (`npm run dev`) whenever `.env.local` is created or edited.

### Public `NEXT_PUBLIC_*` Security Disclosure

- Every variable starting with `NEXT_PUBLIC_` is embedded into client-side JavaScript by Next.js and is visible to anyone inspecting network requests or browser bundles.
- Therefore:
  - **NEVER** store private API keys, Google OAuth secrets, SheetDB Bearer tokens, or database credentials in `NEXT_PUBLIC_*` variables.
  - **ALWAYS** keep `GET / PATCH / PUT / DELETE` disabled on the SheetDB API so the public endpoint is write-only (`POST` append).
  - Do not collect Aadhaar/passport numbers, PAN, or payment/card details in these forms.

---

## 4. Built-In Protections in `src/services/enquiry.service.ts`

- **Exact Schema Mapping**: Maps all three UI entry points (`tour_enquiry`, `custom_tour`, `general_enquiry`) into `{ data: [ { ...23 columns } ] }`.
- **Unique Tracking & Reference Numbers**: Generates `id` via `crypto.randomUUID()`, sets `created_at` to `new Date().toISOString()`, enforces `status: "NEW"` and `source: "website"`, and formats a concise reference code (`NTT-XXXXXXXX`) for customers.
- **Spreadsheet Formula Injection Protection**: Sanitizes control characters and prefixes any text beginning with `=`, `+`, `-`, `@`, `\t`, or `\r` with a leading `'` so Google Sheets cannot execute injected formulas.
- **Timeout & Honest Error Handling**: Aborts requests after `15s`, verifies HTTP `2xx` plus `{ created >= 1 }`, prevents double-submission clicks via ref + disabled state, and displays retry / WhatsApp (`919155506500`) / Click-to-Call (`+919155506500`) options if submission fails or times out.
- **Zero Auto-Redirect & Zero PII Persistence**: Successful submission opens an explicit confirmation dialog with optional `Call Now` and `Continue on WhatsApp` buttons—never redirecting away automatically, and never storing customer PII in `localStorage` or browser console logs.

---

## 5. Manual & Dummy-Data Testing Checklist

Test with **non-real dummy traveler details** (example: Name `Ananya Sharma`, Mobile `+91 9876543210`, Email `ananya.test@example.in`):

1. **Package Enquiry (`tour_enquiry`)**:
   - Open `/tours/char-dham-yatra`.
   - Submit via both the desktop **Callback Sidebar** and the **Request Custom Quote / Enquiry Modal**.
   - Confirm SheetDB responds `201 Created` with `{ "created": 1 }` and a new row appears in the `Enquiries` sheet tab with `enquiry_type = tour_enquiry`, `tour_slug = char-dham-yatra`, `status = NEW`, `source = website`.
2. **Custom Tour Planner (`custom_tour`)**:
   - Open `/custom-tour`, complete Steps 1–4, accept consent, and submit.
   - Verify a new row appears with `enquiry_type = custom_tour`, `tour_slug = apni-pasand-ka-india-tour`, `adults`, `children`, `senior_citizens`, `rooms`, `hotel_preference`, `transport_preference`, `meal_preference`, and `budget`.
3. **General / Contact Enquiry (`general_enquiry`)**:
   - Open `/contact` or `/enquiry`, fill out the enquiry form, check consent, and submit.
   - Verify `enquiry_type = general_enquiry` row is appended.
4. **Validation Checks**:
   - Try invalid phone (`12345`), past departure date, `returnDate` earlier than `departureDate`, and unchecked consent box — confirm inline error messages block submission.
5. **Formula Injection Check**:
   - Enter `=1+1` inside Notes/Message and submit a test enquiry. Verify the Google Sheet cell stores literal `'=1+1` as text rather than evaluating `2`.
6. **Fallback When Unconfigured**:
   - Leave `NEXT_PUBLIC_SHEETDB_API_URL=` empty, submit a dummy enquiry, and verify the error alert appears with **no false success dialog** and offers working **Send via WhatsApp Instead** and **Call +91 91555 06500** actions.

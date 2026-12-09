const configuredContactNumber =
  process.env.NEXT_PUBLIC_CONTACT_NUMBER?.trim() || '+919155506500';
const configuredWhatsappNumber =
  (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || '919155506500').replace(
    /[^\d]/g,
    ''
  );

function formatIndianPhoneDisplay(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return raw;
}

export const BRAND = {
  name: 'No.1 Tour & Travels',
  shortName: 'No.1 Travels',
  tagline: 'Your Journey, Our Care',
  hindiTagline: 'आपकी यात्रा, हमारी ज़िम्मेदारी',
  management: 'MSR',
  headquarters: {
    city: 'Ranchi',
    state: 'Jharkhand',
    country: 'India',
    fullLocation: 'Ranchi, Jharkhand, India',
    coordinates: { lat: 23.3441, lng: 85.3096 },
  },
  contact: {
    phoneRaw: configuredContactNumber,
    phoneDisplay: formatIndianPhoneDisplay(configuredContactNumber),
    whatsappNumber: configuredWhatsappNumber || '919155506500',
    deskHours: 'Monday – Sunday · 8:00 AM to 9:00 PM IST',
  },
  scope: 'All India Domestic Tourism Only',
  domesticNotice: 'Exclusively curated Indian domestic holidays · No international tours',
} as const;

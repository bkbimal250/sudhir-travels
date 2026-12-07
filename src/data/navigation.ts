import type { MegaMenuZone, NavItem } from '@/types/travel';

export const HEADER_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Explore India', href: '/explore-india' },
  { label: 'Explore Tours', href: '/tours' },
  { label: 'Destinations', href: '/destinations', hasMegaMenu: true },
  { label: 'Pilgrimage', href: '/pilgrimage-tours' },
  { label: 'Heritage', href: '/heritage-tours' },
  { label: 'Custom Tour', href: '/custom-tour' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const DESTINATION_MEGA_MENU: MegaMenuZone[] = [
  {
    zone: 'North India',
    hindiZone: 'उत्तर भारत',
    summary: 'Char Dham yatras, Kashmir valleys, Himachal & Kashi spiritual trail.',
    destinations: [
      {
        name: 'Char Dham Yatra',
        state: 'Uttarakhand',
        tourTitle: 'Char Dham Yatra',
        tourSlug: 'char-dham-yatra',
        region: 'North & Himalayas',
      },
      {
        name: 'Kashi – Ayodhya – Prayagraj',
        state: 'Uttar Pradesh',
        tourTitle: 'Kashi – Ayodhya – Prayagraj',
        tourSlug: 'kashi-ayodhya-prayagraj',
        region: 'Spiritual Heartland',
      },
      {
        name: 'Kashmir Paradise',
        state: 'Jammu & Kashmir',
        tourTitle: 'Kashmir Paradise',
        tourSlug: 'kashmir-paradise',
        region: 'North & Himalayas',
      },
      {
        name: 'Leh – Ladakh Adventure',
        state: 'Ladakh UT',
        tourTitle: 'Leh – Ladakh Adventure',
        tourSlug: 'leh-ladakh-adventure',
        region: 'North & Himalayas',
      },
    ],
  },
  {
    zone: 'South India',
    hindiZone: 'दक्षिण भारत',
    summary: 'Backwater houseboats, Dravidian temple circuits, and Andaman islands.',
    destinations: [
      {
        name: "Kerala God's Own Country",
        state: 'Kerala',
        tourTitle: "Kerala God's Own Country",
        tourSlug: 'kerala-gods-own-country',
        region: 'South & Backwaters',
      },
      {
        name: 'South India Temple Tour',
        state: 'Tamil Nadu',
        tourTitle: 'South India Temple Tour',
        tourSlug: 'south-india-temple-tour',
        region: 'South & Backwaters',
      },
      {
        name: 'Andaman Island Escape',
        state: 'Andaman & Nicobar',
        tourTitle: 'Andaman Island Escape',
        tourSlug: 'andaman-island-escape',
        region: 'South & Backwaters',
      },
    ],
  },
  {
    zone: 'East India',
    hindiZone: 'पूर्व भारत',
    summary: 'Jharkhand home plateaus, Puri coast, and Darjeeling–Gangtok hills.',
    destinations: [
      {
        name: 'Jharkhand Nature & Waterfalls',
        state: 'Jharkhand',
        tourTitle: 'Jharkhand Nature & Waterfalls',
        tourSlug: 'jharkhand-nature-waterfalls',
        region: 'Jharkhand & East',
      },
      {
        name: 'Darjeeling – Gangtok',
        state: 'West Bengal & Sikkim',
        tourTitle: 'Darjeeling – Gangtok',
        tourSlug: 'darjeeling-gangtok',
        region: 'Jharkhand & East',
      },
      {
        name: 'Puri – Konark – Bhubaneswar',
        state: 'Odisha',
        tourTitle: 'Puri – Konark – Bhubaneswar',
        tourSlug: 'puri-konark-bhubaneswar',
        region: 'Jharkhand & East',
      },
    ],
  },
  {
    zone: 'West India',
    hindiZone: 'पश्चिम भारत',
    summary: 'Royal Rajasthan forts, Gujarat shrines, Jyotirlingas & Goa beaches.',
    destinations: [
      {
        name: 'Royal Rajasthan Darshan',
        state: 'Rajasthan',
        tourTitle: 'Royal Rajasthan Darshan',
        tourSlug: 'royal-rajasthan-darshan',
        region: 'Rajasthan & Heritage',
      },
      {
        name: 'Gujarat Spiritual & Heritage',
        state: 'Gujarat',
        tourTitle: 'Gujarat Spiritual & Heritage',
        tourSlug: 'gujarat-spiritual-heritage',
        region: 'Spiritual Heartland',
      },
      {
        name: 'Maharashtra Jyotirlinga Tour',
        state: 'Maharashtra',
        tourTitle: 'Maharashtra Jyotirlinga Tour',
        tourSlug: 'maharashtra-jyotirlinga-tour',
        region: 'Spiritual Heartland',
      },
      {
        name: 'Goa Beach Holiday',
        state: 'Goa',
        tourTitle: 'Goa Beach Holiday',
        tourSlug: 'goa-beach-holiday',
        region: 'South & Backwaters',
      },
    ],
  },
  {
    zone: 'Central India',
    hindiZone: 'मध्य भारत',
    summary: 'Khajuraho sculptures, Bandhavgarh tiger safaris & custom India tours.',
    destinations: [
      {
        name: 'Madhya Pradesh Heritage & Wildlife',
        state: 'Madhya Pradesh',
        tourTitle: 'Madhya Pradesh Heritage & Wildlife',
        tourSlug: 'madhya-pradesh-heritage-wildlife',
        region: 'Spiritual Heartland',
      },
      {
        name: 'Apni Pasand Ka India Tour',
        state: 'All India Custom',
        tourTitle: 'Apni Pasand Ka India Tour',
        tourSlug: 'apni-pasand-ka-india-tour',
        region: 'Jharkhand & East',
      },
    ],
  },
  {
    zone: 'Northeast India',
    hindiZone: 'पूर्वोत्तर भारत',
    summary: 'Kaziranga wildlife floodplains, Kamakhya temple & Meghalaya rivers.',
    destinations: [
      {
        name: 'Assam – Meghalaya Discovery',
        state: 'Assam & Meghalaya',
        tourTitle: 'Assam – Meghalaya Discovery',
        tourSlug: 'assam-meghalaya-discovery',
        region: 'Jharkhand & East',
      },
    ],
  },
];

export const FOOTER_LINKS = {
  importantPages: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Explore India Hub', href: '/explore-india' },
    { label: 'All 20 Tour Packages', href: '/tours' },
    { label: '36 States & UT Guides', href: '/destinations' },
    { label: '4-Step Custom Tour', href: '/custom-tour' },
  ],
  destinationCategories: [
    { label: 'Pilgrimage Tours', href: '/pilgrimage-tours' },
    { label: 'Heritage & Historical Tours', href: '/heritage-tours' },
    { label: 'Family Tours', href: '/family-tours' },
    { label: 'Adventure Tours', href: '/adventure-tours' },
    { label: 'Hill Station Tours', href: '/hill-station-tours' },
    { label: 'Beach Tours', href: '/beach-tours' },
    { label: 'Wildlife Tours', href: '/wildlife-tours' },
  ],
  travelSupport: [
    { label: 'Photo Gallery', href: '/gallery' },
    { label: 'Frequently Asked Questions', href: '/faqs' },
    { label: 'General Enquiry Desk', href: '/enquiry' },
    { label: 'Ranchi Departure Process', href: '/about#departures' },
  ],
  legal: [
    { label: 'Booking Terms (Provisional)', href: '/booking-terms' },
    { label: 'Privacy Policy (Provisional)', href: '/privacy-policy' },
    { label: 'Cancellation Information (Provisional)', href: '/cancellation-policy' },
  ],
} as const;

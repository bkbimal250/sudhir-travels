import { TOUR_ASSETS } from '@/data/tours/media';
import type {
  FaqItem,
  GalleryPhoto,
  HeroSlide,
  RanchiDepartureItem,
  RegionalShowcase,
  TravelInterest,
} from '@/types/travel';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-mewar',
    eyebrow: 'Your Journey, Our Care · Ranchi HQ',
    title: 'Curated journeys across India, rooted in care.',
    hindiSubtitle: 'आपकी यात्रा, हमारी ज़िम्मेदारी — रांची से सम्पूर्ण भारत की आत्मीय यात्रा।',
    description:
      'Thoughtfully paced family holidays, sacred pilgrimages, and private car circuits across every Indian state — planned personally by our Ranchi desk.',
    locationLabel: 'Udaipur & Jaipur, Rajasthan',
    tourTitle: 'Royal Rajasthan Darshan',
    tourSlug: 'royal-rajasthan-darshan',
    region: 'Rajasthan & Heritage',
    image: TOUR_ASSETS.udaipurLake,
    imageAlt: 'Golden hour sandstone palace overlooking calm Lake Pichola waters in Udaipur',
  },
  {
    id: 'slide-darjeeling',
    eyebrow: 'Eastern Himalayan Escapes',
    title: 'Misty tea slopes and Himalayan sunrises.',
    hindiSubtitle: 'दार्जिलिंग और गंगटोक की शांत वादियों का सफ़र।',
    description:
      'Seamless rail and air connections from Ranchi to Darjeeling tea estates, Gangtok mountain vistas, and the emerald rivers of Meghalaya.',
    locationLabel: 'Darjeeling & Gangtok, Eastern Himalayas',
    tourTitle: 'Darjeeling – Gangtok',
    tourSlug: 'darjeeling-gangtok',
    region: 'Jharkhand & East',
    image: TOUR_ASSETS.darjeelingHills,
    imageAlt: 'Terraced Darjeeling tea hills bathed in dawn light facing Kanchenjunga peaks',
  },
  {
    id: 'slide-hampi',
    eyebrow: 'Living Indian Heritage',
    title: 'Walk centuries of carved stone and sacred riverfronts.',
    hindiSubtitle: 'भारत की ऐतिहासिक धरोहर एवं तीर्थ स्थलों का सम्मानजनक भ्रमण।',
    description:
      'From Hampi and Madurai temples to sunrise boats on the Ganga in Kashi, discover India at an unhurried human pace.',
    locationLabel: 'Madurai, Rameshwaram & Kanyakumari, South India',
    tourTitle: 'South India Temple Tour',
    tourSlug: 'south-india-temple-tour',
    region: 'South & Backwaters',
    image: TOUR_ASSETS.hampiHeritage,
    imageAlt: 'Ancient stone temple chariot and carved colonnade in South India in warm sunlight',
  },
];

export const TRAVEL_INTERESTS: TravelInterest[] = [
  {
    id: 'interest-pilgrimage',
    title: 'Pilgrimage & Darshan',
    hindiTitle: 'तीर्थ एवं आध्यात्मिक यात्रा',
    description:
      'Senior-friendly pacing, clean illustrative stays, and assisted darshan across Char Dham, Kashi, Ayodhya, Puri, and Jyotirlingas.',
    samplePlaces: 'Char Dham · Kashi · Ayodhya · Puri · Ujjain',
    category: 'Pilgrimage & Spiritual',
    region: 'Spiritual Heartland',
    image: TOUR_ASSETS.varanasiGhats,
    imageAlt: 'Sandstone riverfront ghats of Varanasi along the Ganga at sunrise',
  },
  {
    id: 'interest-heritage',
    title: 'Forts & Heritage Cities',
    hindiTitle: 'ऐतिहासिक किले एवं राजसी धरोहर',
    description:
      'Guided walks through Royal Rajasthan, Agra Taj Mahal, Khajuraho temples, and historic Gujarat sanctuaries.',
    samplePlaces: 'Jaipur · Udaipur · Agra · Khajuraho · Dwarka',
    category: 'Heritage & Culture',
    region: 'Rajasthan & Heritage',
    image: TOUR_ASSETS.jaipurAmer,
    imageAlt: 'Amer Fort sandstone ramparts reflected over Maota Lake in Jaipur',
  },
  {
    id: 'interest-hills',
    title: 'Hills & Mountain Passes',
    hindiTitle: 'पर्वतीय स्थल एवं हिमालयी परिपथ',
    description:
      'Acclimatized mountain routes across Kashmir, Shimla–Manali, Darjeeling–Gangtok, Leh Ladakh, and Shillong.',
    samplePlaces: 'Kashmir · Shimla · Manali · Leh · Darjeeling',
    category: 'Mountains & Adventure',
    region: 'North & Himalayas',
    image: TOUR_ASSETS.ladakhMonastery,
    imageAlt: 'Ancient whitewashed hilltop monastery and winding mountain valley in Ladakh',
  },
  {
    id: 'interest-nature',
    title: 'Waterfalls, Wildlife & Coasts',
    hindiTitle: 'जलप्रपात, वन्यजीव एवं समुद्र तट',
    description:
      'Jharkhand waterfalls, Bandhavgarh tiger trails, Kerala backwaters, Goa beaches, and Havelock coral bays.',
    samplePlaces: 'Netarhat · Kerala · Goa · Andaman · Kaziranga',
    category: 'Beach & Islands',
    region: 'South & Backwaters',
    image: TOUR_ASSETS.keralaBackwaters,
    imageAlt: 'Traditional wooden houseboat gliding along palm-fringed Kerala backwaters',
  },
];

export const REGIONAL_DISCOVERY: RegionalShowcase[] = [
  {
    zone: 'East India',
    hindiZone: 'पूर्व भारत एवं झारखण्ड',
    headline: 'Chota Nagpur plateaus, Puri seafront & Darjeeling tea hills',
    keyStates: 'Jharkhand · Odisha · West Bengal · Sikkim',
    signatureTourTitle: 'Jharkhand Nature & Waterfalls',
    signatureTourSlug: 'jharkhand-nature-waterfalls',
    region: 'Jharkhand & East',
    bestWindow: 'September – March',
    image: TOUR_ASSETS.jharkhandFalls,
    imageAlt: 'Waterfall cascading through lush emerald cliffs in Jharkhand',
  },
  {
    zone: 'North India',
    hindiZone: 'उत्तर भारत एवं हिमालय',
    headline: 'Char Dham shrines, Kashmir valleys, Himachal & Kashi ghats',
    keyStates: 'Uttarakhand · Himachal · Jammu & Kashmir · Ladakh · UP',
    signatureTourTitle: 'Kashi – Ayodhya – Prayagraj',
    signatureTourSlug: 'kashi-ayodhya-prayagraj',
    region: 'North & Himalayas',
    bestWindow: 'May – June & Sep – Mar',
    image: TOUR_ASSETS.ladakhMonastery,
    imageAlt: 'High-altitude monastery and sunlit Himalayan valley in Ladakh',
  },
  {
    zone: 'West India',
    hindiZone: 'पश्चिम भारत',
    headline: 'Lake palaces, Somnath coast, Jyotirlingas & Goa beaches',
    keyStates: 'Rajasthan · Gujarat · Goa · Maharashtra',
    signatureTourTitle: 'Royal Rajasthan Darshan',
    signatureTourSlug: 'royal-rajasthan-darshan',
    region: 'Rajasthan & Heritage',
    bestWindow: 'October – March',
    image: TOUR_ASSETS.jaipurAmer,
    imageAlt: 'Amer Fort reflected in Maota Lake in Jaipur',
  },
  {
    zone: 'South India',
    hindiZone: 'दक्षिण भारत',
    headline: 'Emerald backwaters, Dravidian temples & coral island bays',
    keyStates: 'Kerala · Tamil Nadu · Andaman & Nicobar Islands',
    signatureTourTitle: "Kerala God's Own Country",
    signatureTourSlug: 'kerala-gods-own-country',
    region: 'South & Backwaters',
    bestWindow: 'September – March',
    image: TOUR_ASSETS.keralaBackwaters,
    imageAlt: 'Handcrafted wooden houseboat on calm Kerala backwaters',
  },
  {
    zone: 'Central India',
    hindiZone: 'मध्य भारत',
    headline: 'Khajuraho sculptures, Narmada ghats & sal tiger sanctuaries',
    keyStates: 'Madhya Pradesh · Chhattisgarh',
    signatureTourTitle: 'Madhya Pradesh Heritage & Wildlife',
    signatureTourSlug: 'madhya-pradesh-heritage-wildlife',
    region: 'Spiritual Heartland',
    bestWindow: 'October – April',
    image: TOUR_ASSETS.corbettWildlife,
    imageAlt: 'Misty Indian sal forest grassland trail with Bengal tiger',
  },
  {
    zone: 'Northeast India',
    hindiZone: 'पूर्वोत्तर भारत',
    headline: 'Crystal rivers, living root bridges & Brahmaputra plains',
    keyStates: 'Assam · Meghalaya · Arunachal Pradesh',
    signatureTourTitle: 'Assam – Meghalaya Discovery',
    signatureTourSlug: 'assam-meghalaya-discovery',
    region: 'Jharkhand & East',
    bestWindow: 'October – April',
    image: TOUR_ASSETS.meghalayaRiver,
    imageAlt: 'Transparent emerald Umngot river in Dawki Meghalaya',
  },
];

export const RANCHI_UPCOMING_DEPARTURES: RanchiDepartureItem[] = [
  {
    id: 'dep-jharkhand',
    title: 'Jharkhand Nature & Waterfalls',
    tourSlug: 'jharkhand-nature-waterfalls',
    routeLine: 'Ranchi → Hundru → Jonha → Netarhat → Betla → Patratu → Ranchi',
    duration: '4 Days / 3 Nights',
    departureSchedule: 'Weekend & Custom Dates · Subject to Confirmation',
    region: 'Jharkhand & East',
  },
  {
    id: 'dep-kashi',
    title: 'Kashi – Ayodhya – Prayagraj',
    tourSlug: 'kashi-ayodhya-prayagraj',
    routeLine: 'Ranchi → Varanasi → Prayagraj Sangam → Ayodhya Dham → Ranchi',
    duration: '5 Days / 4 Nights',
    departureSchedule: 'Family & Senior Groups · Dates on Request',
    region: 'Spiritual Heartland',
  },
  {
    id: 'dep-puri',
    title: 'Puri – Konark – Bhubaneswar',
    tourSlug: 'puri-konark-bhubaneswar',
    routeLine: 'Ranchi → Bhubaneswar → Konark → Puri → Chilika → Ranchi',
    duration: '4 Days / 3 Nights',
    departureSchedule: 'Monthly & Festival Windows · Dates on Request',
    region: 'Jharkhand & East',
  },
  {
    id: 'dep-darjeeling',
    title: 'Darjeeling – Gangtok',
    tourSlug: 'darjeeling-gangtok',
    routeLine: 'Ranchi (Rail / IXR) → NJP → Gangtok → Tsomgo → Darjeeling',
    duration: '6 Days / 5 Nights',
    departureSchedule: 'Spring & Autumn Windows · Dates on Request',
    region: 'Jharkhand & East',
  },
  {
    id: 'dep-apni-pasand',
    title: 'Apni Pasand Ka India Tour',
    tourSlug: 'apni-pasand-ka-india-tour',
    routeLine: 'Ranchi HQ → Any Indian States, Temples, Hills or Coasts → Return',
    duration: 'Flexible Duration (On Request)',
    departureSchedule: '100% Custom Dates · Tailored by MSR Desk',
    region: 'Jharkhand & East',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Direct Ranchi Accountability',
    description:
      'Every enquiry is answered by our operations desk in Ranchi under MSR management — no anonymous call centres or third-party handoffs.',
  },
  {
    index: '02',
    title: 'Dedicated All-India Domestic Focus',
    description:
      'We focus 100% on Indian roads, rail connections, temple timings, and regional hospitality across Jharkhand and all Indian states.',
  },
  {
    index: '03',
    title: 'Family & Senior-Friendly Pacing',
    description:
      'Itineraries are paced thoughtfully around early morning darshans, comfortable highway halts, and illustrative clean stays.',
  },
  {
    index: '04',
    title: 'Transparent Illustrative Planning',
    description:
      'All proposed stays, transport options, inclusions, and route stops are shared clearly as illustrative plans until written confirmation.',
  },
] as const;

export const ENQUIRY_STEPS = [
  {
    step: '01',
    title: 'Share Your Route & Dates',
    detail:
      'Tell us your Indian departure city, preferred package or custom states, group count, and travel month via our enquiry form or WhatsApp.',
  },
  {
    step: '02',
    title: 'Receive Illustrative Route Plan',
    detail:
      'Our Ranchi desk prepares a day-wise domestic itinerary with illustrative hotel tiers, vehicle options, and seasonal advice.',
  },
  {
    step: '03',
    title: 'Refine Pace & Confirm Availability',
    detail:
      'Adjust temple darshan stops, meal plans, or extra rest days directly with MSR management on +91 91555 06500 before confirmation.',
  },
  {
    step: '04',
    title: 'Travel with Desk Support',
    detail:
      'Depart from Ranchi or your connected Indian hub with confirmed coordinator details throughout the journey.',
  },
] as const;

export const INSPIRATION_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Lake Pichola Dusk',
    location: 'Udaipur, Rajasthan',
    category: 'Heritage',
    image: TOUR_ASSETS.udaipurLake,
    alt: 'Udaipur sandstone palace along calm Lake Pichola at golden hour',
  },
  {
    id: 'gal-2',
    title: 'Hundru Forest Cascade',
    location: 'Ranchi District, Jharkhand',
    category: 'East India',
    image: TOUR_ASSETS.jharkhandFalls,
    alt: 'Emerald cliffs and waterfall cascade near Ranchi, Jharkhand',
  },
  {
    id: 'gal-3',
    title: 'Dawn on Dashashwamedh',
    location: 'Varanasi, Uttar Pradesh',
    category: 'Pilgrimage',
    image: TOUR_ASSETS.varanasiGhats,
    alt: 'Wooden rowboats beside ancient stone Ganga ghats in Varanasi',
  },
  {
    id: 'gal-4',
    title: 'Kanchenjunga First Light',
    location: 'Darjeeling, West Bengal',
    category: 'Hill Stations',
    image: TOUR_ASSETS.darjeelingHills,
    alt: 'Darjeeling tea slopes facing snow-capped Kanchenjunga peaks',
  },
  {
    id: 'gal-5',
    title: 'Carved Temple Heritage',
    location: 'South & Deccan India',
    category: 'Heritage',
    image: TOUR_ASSETS.hampiHeritage,
    alt: 'Carved granite temple colonnade bathed in golden sunlight',
  },
  {
    id: 'gal-6',
    title: 'Umngot Emerald Waters',
    location: 'Dawki, Meghalaya',
    category: 'Northeast',
    image: TOUR_ASSETS.meghalayaRiver,
    alt: 'Transparent green waters of Umngot River in Meghalaya',
  },
  {
    id: 'gal-7',
    title: 'Vembanad Morning Cruise',
    location: 'Alleppey, Kerala',
    category: 'Backwaters',
    image: TOUR_ASSETS.keralaBackwaters,
    alt: 'Handcrafted houseboat gliding along Kerala backwaters at sunrise',
  },
  {
    id: 'gal-8',
    title: 'Sal Forest Reserve',
    location: 'Central & North India',
    category: 'Wildlife',
    image: TOUR_ASSETS.corbettWildlife,
    alt: 'Bengal tiger walking through misty Indian sal forest',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Does No.1 Tour & Travels arrange international tours?',
    answer:
      'No. We specialize exclusively in All-India domestic tourism. Every circuit, hotel recommendation, and vehicle arrangement covers Indian destinations only — from Jharkhand and Odisha to Ladakh, Rajasthan, Kerala, Andaman, and the Northeast.',
  },
  {
    id: 'faq-2',
    question: 'Why is pricing listed as "On Request" instead of fixed rates?',
    answer:
      'Seasonal demand, temple festival dates, train or domestic flight fares from Ranchi, group size, and chosen hotel tier change total trip cost significantly. Our Ranchi desk shares an accurate quote on request before you confirm.',
  },
  {
    id: 'faq-3',
    question: 'Are the hotel names and daily timings on the website guaranteed?',
    answer:
      'No. All hotels, meal plans, route stops, and schedules shown in our 20 package records are illustrative planning guides. Exact hotel names, vehicles, and availability remain Subject to Confirmation in writing by MSR management.',
  },
  {
    id: 'faq-4',
    question: 'Can we customize routes or combine states under Apni Pasand Ka India Tour?',
    answer:
      'Yes. Package #20 (Apni Pasand Ka India Tour) lets families, seniors, and groups choose any Indian states, travel duration, stay tier, meal plan, and private vehicle size tailored from Ranchi or any Indian arrival hub.',
  },
  {
    id: 'faq-5',
    question: 'How do I confirm a journey or send an enquiry?',
    answer:
      'Use any Plan Your Trip button, open any tour itinerary page, or fill out the Enquiry Form. There are no online payments on the website — send your validated details directly to our Ranchi desk via WhatsApp or call +91 91555 06500.',
  },
];

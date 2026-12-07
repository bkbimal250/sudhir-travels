import { TOUR_ASSETS } from '@/data/tours/media';
import type { TourCategoryPageConfig, TourPackage } from '@/types/travel';

export const TOUR_CATEGORY_CONFIGS: TourCategoryPageConfig[] = [
  {
    slug: 'pilgrimage-tours',
    title: 'Pilgrimage & Sacred Darshan Tours',
    hindiTitle: 'तीर्थ एवं आध्यात्मिक भारत यात्रा',
    eyebrow: 'Senior-Friendly Sacred Yatras · Ranchi Departure Desk',
    description:
      'Dedicated Indian tirtha circuits planned at an unhurried family pace — uniting Char Dham Himalayan shrines, Kashi–Ayodhya–Prayagraj, Puri Jagannath Dham, Gujarat Dwarka–Somnath, Maharashtra Jyotirlingas, and South India temple corridors.',
    hindiSummary:
      'वरिष्ठ नागरिकों और परिवारों के लिए शांत, व्यवस्थित एवं आत्मीय तीर्थ यात्राएं — चारधाम, काशी-अयोध्या, पुरी, द्वारका और ज्योतिर्लिंग दर्शन।',
    heroImage: TOUR_ASSETS.varanasiGhats,
    heroImageAlt: 'Sacred riverfront ghats of Varanasi illuminated in warm golden sunlight',
    explicitSlugs: [
      'char-dham-yatra',
      'kashi-ayodhya-prayagraj',
      'rishikesh-haridwar',
      'puri-konark-bhubaneswar',
      'gujarat-spiritual-heritage',
      'south-india-temple-tour',
      'maharashtra-jyotirlinga-tour',
    ],
    ranchiPlanningNote:
      'For elderly parents departing Ranchi, Hatia, or Tatanagar, our MSR desk coordinates ground-floor room requests where possible, clean satvik vegetarian meals, and calm early morning temple queue timing.',
    planningChecklist: [
      'Mandatory official shrine portal registrations (such as Char Dham biometric passes) handled with step-by-step guidance prior to departure.',
      'Realistic daily driving hours preventing exhausting late-night highway transfers.',
      'Direct Ranchi phone support (+91 91555 06500) available throughout every yatra day.',
    ],
    faqs: [
      {
        id: 'cat-pilgrimage-1',
        question: 'Are these pilgrimage itineraries suitable for senior citizens travelling from Ranchi?',
        answer:
          'Yes. Circuits like Kashi–Ayodhya–Prayagraj, Puri, Gujarat, and South India Temple Tour are structured around manageable road legs, convenient drop-off points, and illustrative hotels near main shrine corridors. High-altitude routes such as Char Dham include sensible mountain pacing and medical fitness guidance.',
      },
      {
        id: 'cat-pilgrimage-2',
        question: 'Can we request pure vegetarian or Jain food without onion and garlic?',
        answer:
          'Yes. During enquiry confirmation, let our Ranchi desk know if your family prefers pure vegetarian, satvik, or Jain meal preparation so illustrative hotel meal plans and highway halts align accordingly.',
      },
      {
        id: 'cat-pilgrimage-3',
        question: 'Can we add Deoghar, Gaya, or Tirupati to a custom pilgrimage?',
        answer:
          'Yes. Any Indian shrine outside these preset itineraries—including Baidyanath Dham, Gaya Vishnupad, Vaishno Devi, Ujjain Mahakaleshwar, or Tirupati Balaji—can be arranged through Apni Pasand Ka India Tour.',
      },
    ],
    seo: {
      title: 'Pilgrimage Tours India from Ranchi | No.1 Tour & Travels',
      description:
        'Senior-friendly Hindu pilgrimage tour packages from Ranchi, Jharkhand — Char Dham Yatra, Kashi Ayodhya Prayagraj, Puri Dham, Dwarka Somnath, Maharashtra Jyotirlingas & South India temples.',
      keywords: [
        'pilgrimage tour packages from Ranchi',
        'Char Dham Yatra from Jharkhand',
        'Kashi Ayodhya tour Ranchi',
        'Jyotirlinga tour package India',
      ],
    },
  },
  {
    slug: 'heritage-tours',
    title: 'Heritage & Historical Tours',
    hindiTitle: 'ऐतिहासिक धरोहर एवं राजसी भारत यात्रा',
    eyebrow: 'Forts, Palaces & UNESCO Monuments',
    description:
      'Step across centuries of Indian craftsmanship — from Rajput lake palaces in Udaipur and Amer Fort in Jaipur to Agra Taj Mahal, Khajuraho sandstone temples, Puri–Konark Sun Chariot, and Andaman’s historic Cellular Jail.',
    hindiSummary:
      'राजस्थान के भव्य क़िले, आगरा ताजमहल, खजुराहो, कोणार्क सूर्य मंदिर और साबरमती आश्रम की गौरवशाली विरासत का दर्शन।',
    heroImage: TOUR_ASSETS.jaipurAmer,
    heroImageAlt: 'Amer Fort sandstone battlements reflecting across Maota Lake in Jaipur',
    explicitSlugs: [
      'royal-rajasthan-darshan',
      'delhi-agra-jaipur',
      'madhya-pradesh-heritage-wildlife',
      'gujarat-spiritual-heritage',
      'puri-konark-bhubaneswar',
    ],
    ranchiPlanningNote:
      'We schedule major monument gates right around sunrise opening hours—such as Taj Mahal, Amer Fort, and Khajuraho Western Group—to beat midday glare and weekend queues.',
    planningChecklist: [
      'Check weekly monument closure days carefully (for example, Taj Mahal remains closed every Friday).',
      'Book licensed local heritage guides in advance for context on Rajasthani, Mughal, or Kalinga architecture.',
      'Combine heritage forts smoothly with evening folk arts or craft bazaars at a balanced family pace.',
    ],
    faqs: [
      {
        id: 'cat-heritage-1',
        question: 'Which heritage circuit is best for first-time family travellers from Jharkhand?',
        answer:
          'Delhi–Agra–Jaipur (Golden Triangle) and Royal Rajasthan Darshan remain our most accessible heritage choices, connected directly from Ranchi via Rajdhani Express and direct flights to Delhi or Jaipur.',
      },
      {
        id: 'cat-heritage-2',
        question: 'Are monument entry tickets included in illustrative packages?',
        answer:
          'Entry ticket arrangements vary per itinerary; some custom plans leave direct ASI counter/QR monument tickets payable at actuals by travellers while others bundle guided slots on request. All details are clarified transparently in writing.',
      },
      {
        id: 'cat-heritage-3',
        question: 'Can Hampi, Mysore Palace, or Ajanta–Ellora be planned specially?',
        answer:
          'Yes. Destinations outside our 20 preset tours—such as Karnataka’s Hampi & Mysore or Bihar’s Nalanda & Bodh Gaya—are crafted easily through our Custom India Tour Planner.',
      },
    ],
    seo: {
      title: 'Heritage & Historical Tours in India | No.1 Tour & Travels',
      description:
        'Explore Royal Rajasthan forts, Delhi Agra Jaipur Golden Triangle, Khajuraho temples, Konark Sun Temple, and Gujarat stepwell circuits departing Ranchi.',
      keywords: [
        'Rajasthan heritage tour from Ranchi',
        'Golden Triangle Delhi Agra Jaipur Ranchi',
        'Khajuraho heritage tour',
        'historical India tours Jharkhand',
      ],
    },
  },
  {
    slug: 'family-tours',
    title: 'Family Holiday Tours Across India',
    hindiTitle: 'पारिवारिक अवकाश एवं छुट्टियाँ',
    eyebrow: 'Multi-Generational Comfort · Kids, Parents & Seniors',
    description:
      'Thoughtfully paced Indian holidays tailored so children, parents, and grandparents travel happily together — balancing comfortable hotel stays, steady sightseeing hours, private AC SUVs or Tempo Travellers, and safe evening leisure.',
    hindiSummary:
      'बच्चों, माता-पिता और बुजुर्गों की सुविधा को ध्यान में रखकर बनाए गए आरामदायक पारिवारिक भारत टूर पैकेज।',
    heroImage: TOUR_ASSETS.udaipurLake,
    heroImageAlt: 'Sunlit palace waterfront ideal for serene multi-generational Indian family holidays',
    explicitSlugs: [
      'jharkhand-nature-waterfalls',
      'kerala-gods-own-country',
      'shimla-manali',
      'kashmir-paradise',
      'darjeeling-gangtok',
      'royal-rajasthan-darshan',
      'goa-beach-holiday',
      'andaman-island-escape',
    ],
    ranchiPlanningNote:
      'For joint families departing Ranchi together, MSR coordinates spacious Innova Crystas or 12–17 seater Tempo Travellers and adjoining family rooms wherever property layouts allow.',
    planningChecklist: [
      'Select interconnecting or twin rooms and child-friendly breakfast inclusions ahead of peak school holidays.',
      'Build restful afternoon breaks rather than packing five monuments into a single tiring day.',
      'Communicate dietary preferences, stroller access, or senior wheelchair support during initial enquiry.',
    ],
    faqs: [
      {
        id: 'cat-family-1',
        question: 'Can a 3-generation family customize departure dates around school vacations?',
        answer:
          'Yes. Almost all packages at No.1 Tour & Travels operate on private family dates rather than rigid fixed-seat buses—just share your preferred May–June, Puja, or December holiday window.',
      },
      {
        id: 'cat-family-2',
        question: 'What vehicle sizes do you arrange for larger families?',
        answer:
          'Depending on passenger count and terrain, we propose comfortable sedans for small families, Innova/Ertiga SUVs for 4–6 guests, and dedicated Tempo Travellers for joint family groups.',
      },
      {
        id: 'cat-family-3',
        question: 'Which short family weekend circuit runs straight out of Ranchi by road?',
        answer:
          'Jharkhand Nature & Waterfalls (4 Days / 3 Nights) explores Hundru, Jonha, Netarhat, Betla, and Patratu Valley directly from Ranchi without needing flights.',
      },
    ],
    seo: {
      title: 'Family Holiday Tour Packages India from Ranchi | No.1 Tour & Travels',
      description:
        'Plan multi-generational Indian family vacations from Ranchi across Jharkhand, Kashmir, Shimla Manali, Darjeeling Gangtok, Kerala, Rajasthan, Goa & Andaman.',
      keywords: [
        'family tour packages from Ranchi',
        'family holiday India Jharkhand operator',
        'summer vacation tours from Ranchi',
      ],
    },
  },
  {
    slug: 'adventure-tours',
    title: 'Adventure & Mountain Expedition Tours',
    hindiTitle: 'हिमालयी रोमांच एवं साहसिक यात्राएँ',
    eyebrow: 'High Passes, River Valleys & Outdoor Trails',
    description:
      'High-altitude Himalayan passes in Leh–Ladakh, Rishikesh riverbanks and Shivalik valleys, Atal Tunnel snow corridors above Manali, and lush caves and canyons across Meghalaya’s Sohra plateaus.',
    hindiSummary:
      'लेह-लद्दाख के ऊँचे दर्रे, अटल टनल, ऋषिकेश की गंगा घाटी और मेघालय की गुफाओं व नदियों की रोमांचक यात्राएँ।',
    heroImage: TOUR_ASSETS.ladakhMonastery,
    heroImageAlt: 'High mountain ridges and windswept valley road leading into Ladakh',
    explicitSlugs: [
      'leh-ladakh-adventure',
      'rishikesh-haridwar',
      'shimla-manali',
      'assam-meghalaya-discovery',
    ],
    ranchiPlanningNote:
      'Our Ranchi operations team schedules proper acclimatization halts in Leh (minimum 48 hours below high passes) and monitors seasonal road openings before finalizing summer mountain departures.',
    planningChecklist: [
      'Carry valid government photo IDs at all times for Ladakh Protected Area and Sikkim–Atal checkpoints.',
      'Respect elevation rules carefully: stay hydrated and skip strenuous ascents on Day 1 in Leh.',
      'Confirm whether optional outdoor add-ons (like river rafting or Solang cable cars) fit traveller comfort.',
    ],
    faqs: [
      {
        id: 'cat-adv-1',
        question: 'When is the safest travel season for Leh–Ladakh road and pass crossings?',
        answer:
          'May through September offers reliable daylight and clear mountain highways across Khardung La, Nubra Valley, and Pangong Tso. Winter departures require specialized seasonal advisories.',
      },
      {
        id: 'cat-adv-2',
        question: 'Are activities like Rishikesh rafting or Solang paragliding mandatory?',
        answer:
          'No. Optional adventure activities at Rishikesh, Solang Valley, or Andaman watersports are left strictly optional and self-paced so mixed-age groups enjoy together safely.',
      },
    ],
    seo: {
      title: 'Adventure & Mountain Tours in India | No.1 Tour & Travels',
      description:
        'Guided Himalayan and outdoor domestic tours departing Ranchi — Leh Ladakh, Khardung La, Nubra, Pangong, Manali Atal Tunnel, Rishikesh & Meghalaya.',
      keywords: [
        'Leh Ladakh tour from Ranchi',
        'adventure tours India from Jharkhand',
        'Manali Rishikesh Meghalaya tour package',
      ],
    },
  },
  {
    slug: 'hill-station-tours',
    title: 'Hill Station & Tea Valley Tours',
    hindiTitle: 'हिल स्टेशन एवं पर्वतीय वादियाँ',
    eyebrow: 'Cool Mountain Ridges · East, North & South India',
    description:
      'Escape summer heat across India’s iconic mountain resorts — Kashmir valleys, Shimla & Manali cedar promenades, Darjeeling tea estates & Gangtok ridges, Munnar Western Ghats slopes, Shillong pine lakes, and Jharkhand’s own Netarhat plateau.',
    hindiSummary:
      'कश्मीर, शिमला-मनाली, दार्जिलिंग-गंगटोक, मुन्नार, शिलॉन्ग और झारखण्ड के नेतरहाट की ठंडी व शांत पहाड़ियों का सफ़र।',
    heroImage: TOUR_ASSETS.darjeelingHills,
    heroImageAlt: 'Morning mist drifting over green tea hills in Darjeeling',
    explicitSlugs: [
      'kashmir-paradise',
      'shimla-manali',
      'darjeeling-gangtok',
      'kerala-gods-own-country',
      'assam-meghalaya-discovery',
      'jharkhand-nature-waterfalls',
    ],
    ranchiPlanningNote:
      'For quick weekend mountain cooling without flights, Jharkhand’s Netarhat ridge starts just hours by road from Ranchi; for Himalayan ranges, Bagdogra, Chandigarh, and Srinagar air-rail links make access effortless.',
    planningChecklist: [
      'Pack light woollen jackets even during April–June hill evenings, especially at Tiger Hill, Solang, or Gulmarg.',
      'Check hill permit formalities (such as Tsomgo Lake ID photos or Rohtang/Atal permits) one week in advance.',
      'Allow buffer transit hours between flights/trains and winding hill drives.',
    ],
    faqs: [
      {
        id: 'cat-hill-1',
        question: 'Which hill station tour is quickest to reach from Ranchi?',
        answer:
          'Netarhat Plateau in Jharkhand takes roughly 4–5 hours by road from Ranchi, while Darjeeling–Gangtok requires a straightforward overnight train to NJP or short flight to Bagdogra.',
      },
      {
        id: 'cat-hill-2',
        question: 'Can we plan Ooty, Kodaikanal, Mussoorie, Nainital, or Mount Abu instead?',
        answer:
          'Yes. Any Indian hill station outside our fixed itineraries—such as Nainital–Mussoorie, Ooty–Coorg, or Tawang—is available as a tailor-made domestic itinerary via our Custom Tour Planner.',
      },
    ],
    seo: {
      title: 'Hill Station Tour Packages India from Ranchi | No.1 Tour & Travels',
      description:
        'Explore scenic Indian hill station tours from Ranchi — Kashmir, Shimla Manali, Darjeeling Gangtok, Munnar Kerala, Shillong & Netarhat Jharkhand.',
      keywords: [
        'hill station tour packages from Ranchi',
        'Darjeeling Gangtok tour from Jharkhand',
        'Shimla Manali Kashmir tour Ranchi',
      ],
    },
  },
  {
    slug: 'beach-tours',
    title: 'Beach & Island Holiday Tours',
    hindiTitle: 'समुद्र तट एवं द्वीप अवकाश',
    eyebrow: 'Arabian Sea Coasts & Bay of Bengal Islands',
    description:
      'Unwind beside palm-lined shores and clear island bays across Goa’s North and South beaches, Andaman’s Radhanagar & Neil Island coral reefs, Odisha’s Puri Golden Beach, Gujarat’s Dwarka–Somnath coast, and Kanyakumari’s tri-sea horizon.',
    hindiSummary:
      'गोवा के सुनहरे तट, अंडमान के हैवलॉक व नील द्वीप और पुरी व कन्याकुमारी के शांत समुद्री किनारों की आरामदायक यात्राएँ।',
    heroImage: TOUR_ASSETS.andamanCoast,
    heroImageAlt: 'Clear turquoise tropical waters meeting powdery coral sands on an Indian coastline',
    explicitSlugs: [
      'goa-beach-holiday',
      'andaman-island-escape',
      'puri-konark-bhubaneswar',
      'kerala-gods-own-country',
      'gujarat-spiritual-heritage',
    ],
    ranchiPlanningNote:
      'East coast Puri offers direct rail access right from Ranchi/Hatia, while Goa and Port Blair (Andaman) pair cleanly with Kolkata or direct connecting flights out of Birsa Munda Airport.',
    planningChecklist: [
      'Travel between October and May for calm open ocean conditions and reliable Andaman ferry sailings.',
      'Bring breathable cotton clothing, hats, sunblock, and reef-safe footwear for coastal walks.',
      'Enjoy seaside views without pressure—Optional water sports remain entirely self-selected.',
    ],
    faqs: [
      {
        id: 'cat-beach-1',
        question: 'Which beach destination is closest to Ranchi for a short 4-day holiday?',
        answer:
          'Puri Golden Beach in Odisha (paired with Konark Sun Temple and Chilika Lake) is easily reachable overnight from Ranchi via direct Hatia/Ranchi trains or comfortable highway driving.',
      },
      {
        id: 'cat-beach-2',
        question: 'Can you include Lakshadweep, Gokarna, or Kovalam custom stays?',
        answer:
          'Yes. Lakshadweep permit resorts, Kovalam–Varkala cliff beaches, and Gokarna–Diu coastal trips are planned on request through Apni Pasand Ka India Tour.',
      },
    ],
    seo: {
      title: 'Beach & Island Tour Packages India from Ranchi | No.1 Tour & Travels',
      description:
        'Plan relaxing domestic coastal and island holidays from Ranchi — Goa beaches, Andaman Havelock & Neil Islands, Puri coast, Kerala & Dwarka–Somnath.',
      keywords: [
        'Andaman tour package from Ranchi',
        'Goa beach holiday Jharkhand',
        'Puri beach tour from Ranchi',
      ],
    },
  },
  {
    slug: 'wildlife-tours',
    title: 'Wildlife, Forest & Safari Tours',
    hindiTitle: 'वन्यजीव अभयारण्य एवं प्रकृति यात्रा',
    eyebrow: 'Sal Jungles, Tiger Reserves & Grasslands',
    description:
      'Step quietly into India’s treasured national parks — Bengal tiger habitats of Bandhavgarh, one-horned rhinoceros floodplains in Kaziranga, lakeside Periyar forests in Thekkady, and Jharkhand’s own Betla National Park and Chota Nagpur woodlands.',
    hindiSummary:
      'मध्य प्रदेश का बांधवगढ़, असम का काज़ीरंगा गैंडा अभयारण्य, केरल का पेरियार और झारखण्ड के बेतला राष्ट्रीय उद्यान की वन्यजीव सफारी यात्राएँ।',
    heroImage: TOUR_ASSETS.corbettWildlife,
    heroImageAlt: 'Bengal tiger walking through sunlit Indian sal forest grassland reserve',
    explicitSlugs: [
      'madhya-pradesh-heritage-wildlife',
      'assam-meghalaya-discovery',
      'jharkhand-nature-waterfalls',
      'kerala-gods-own-country',
    ],
    ranchiPlanningNote:
      'Indian wildlife park core zones enforce strict seasonal permit windows (typically mid-October through June, with monsoon closures). Book early via Ranchi so we align safari permit slots before hotels.',
    planningChecklist: [
      'Reserve forest core-zone permits 60–90 days early with exact passenger full names and ID numbers.',
      'Respect park silence guidelines, muted forest clothing colours, and plastic-free safari rules.',
      'Verify mid-week park zone closures (such as Wednesday afternoons in MP reserves) before locking dates.',
    ],
    faqs: [
      {
        id: 'cat-wildlife-1',
        question: 'Are open-jeep safari sightings guaranteed inside Indian national parks?',
        answer:
          'National parks are wild habitats rather than enclosures, so specific wildlife sightings cannot be guaranteed. Early morning core-zone slots coordinated around active zones maximize rewarding natural forest immersion.',
      },
      {
        id: 'cat-wildlife-2',
        question: 'Can we book custom safaris to Jim Corbett, Ranthambore, Kanha, or Gir?',
        answer:
          'Yes. Any specialized wildlife sanctuary in India—including Jim Corbett, Ranthambore, Tadoba, Gir, or Pench—can be planned individually via our Custom Tour Planner.',
      },
    ],
    seo: {
      title: 'Wildlife & National Park Tours India from Ranchi | No.1 Tour & Travels',
      description:
        'Explore Indian forest & wildlife tours departing Ranchi — Bandhavgarh Tiger Reserve, Kaziranga Rhino Park, Periyar Thekkady & Betla Jharkhand.',
      keywords: [
        'wildlife safari tour India from Ranchi',
        'Bandhavgarh Kaziranga tour package',
        'Betla National Park Jharkhand tour',
      ],
    },
  },
];

export function getCategoryConfigBySlug(slug: string): TourCategoryPageConfig | undefined {
  return TOUR_CATEGORY_CONFIGS.find((item) => item.slug === slug);
}

export function getToursForCategoryConfig(
  config: TourCategoryPageConfig,
  allTours: readonly TourPackage[]
): TourPackage[] {
  if (config.explicitSlugs && config.explicitSlugs.length > 0) {
    const picked = config.explicitSlugs
      .map((slug) => allTours.find((t) => t.slug === slug))
      .filter((t): t is TourPackage => Boolean(t));
    return picked;
  }

  return allTours.filter((tour) => {
    if (config.travelStyle && tour.categories.includes(config.travelStyle)) {
      return true;
    }
    if (config.matchTags && config.matchTags.length > 0) {
      const tagStr = tour.tags.join(' ').toLowerCase();
      return config.matchTags.some((tag) => tagStr.includes(tag.toLowerCase()));
    }
    return false;
  });
}

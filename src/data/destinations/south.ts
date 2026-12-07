import { TOUR_ASSETS } from '@/data/tours/media';
import type { DestinationGuide } from '@/types/travel';

export const SOUTH_INDIA_DESTINATIONS: DestinationGuide[] = [
  {
    id: 'dest-kerala',
    slug: 'kerala',
    name: 'Kerala',
    hindiName: 'केरल (ईश्वर का अपना देश)',
    entityType: 'State',
    capitalCity: 'Thiruvananthapuram',
    macroZone: 'South India',
    headline: 'Alleppey Backwater Houseboats, Munnar Tea Estates & Periyar Wildlife',
    heroImage: TOUR_ASSETS.keralaBackwaters,
    heroImageAlt: 'Traditional wooden houseboat gliding calmly along palm-fringed Kerala backwaters',
    introduction:
      'Stretching between mist-cool Western Ghats tea estates in Munnar, elephant-dotted Periyar lakes at Thekkady, palm-shaded backwater canals in Alleppey, and Fort Kochi’s spice alleys, Kerala creates an unhurried, deeply rejuvenating Indian holiday for families and couples alike.',
    hindiOverview:
      'मुन्नार के चाय बागान, थेक्कडी का पेरियार अभयारण्य, अलेप्पी की बैकवाटर हाउसबोट और कोच्चि तट केरल को परिवारों की सबसे प्रिय यात्रा बनाते हैं।',
    majorAttractions: [
      {
        name: 'Vembanad & Alleppey Backwater Canals',
        location: 'Alappuzha District',
        summary: 'Slow wooden Kettuvallam houseboat cruises past coconut groves and emerald paddy bunds.',
      },
      {
        name: 'Eravikulam National Park & Mattupetty Tea Slopes',
        location: 'Munnar (Idukki)',
        summary: 'Rolling high-altitude tea gardens, misty shola valleys, and spice farm walks.',
      },
      {
        name: 'Fort Kochi Chinese Fishing Nets & Kovalam Crescent',
        location: 'Kochi & Thiruvananthapuram',
        summary: 'Historic maritime spice promenade alongside gentle Arabian cliffside bays.',
      },
    ],
    historicalSignificance:
      'Ancient Muziris spice ports traded pepper and cardamom across seas for two millennia, reflected in Padmanabhapuram wooden palaces, Mattancherry murals, and classical Kalari lineages.',
    famousTemples: [
      {
        name: 'Sree Padmanabhaswamy & Guruvayur Sri Krishna',
        city: 'Thiruvananthapuram & Thrissur',
        note: 'Grand Dravidian–Kerala timber-and-stone sanctuaries upholding strict traditional temple etiquette.',
      },
      {
        name: 'Sabarimala & Vaikom Mahadeva',
        city: 'Pathanamthitta & Kottayam',
        note: 'Deeply revered hill and backwater Shiva pilgrimage centres.',
      },
    ],
    localCulture:
      'Classical Kathakali and Mohiniyattam theatre, traditional Ayurvedic wellness, shimmering Kasavu gold-bordered mundu attire, and vibrant Onam floral pookalam hospitality.',
    popularFoods: [
      {
        dish: 'Kerala Sadya on Plantain Leaf',
        note: 'Festive vegetarian feast featuring avial, sambar, olan, banana chips, and warm payasam.',
      },
      {
        dish: 'Appam with Vegetable Stew & Puttu Kadala',
        note: 'Lacy fermented rice hoppers paired with fragrant coconut milk curry and black chickpeas.',
      },
      {
        dish: 'Karimeen Pollichathu / Malabar Parotta',
        note: 'Coastal specialties slow-cooked in banana leaf alongside flaky layered flatbreads.',
      },
    ],
    recommendedExperiences: [
      'Quiet overnight or day cruise aboard an illustrative private houseboat in Alleppey / Kumarakom',
      'Morning guided boat safari across Periyar Lake in Thekkady',
      'Evening Kathakali makeup demonstration and classical theatre performance in Kochi',
    ],
    seasonalGuidance: {
      bestMonths: 'September – March (All Circuits) · June – August (Ayurvedic Monsoon)',
      summary:
        'Post-monsoon autumn and winter keep Munnar hills misty and beaches bright; summer heat stays mild atop Munnar hills even in April–May.',
    },
    accommodationInfo:
      'Illustrative Munnar valley resorts, Thekkady spice-plantation lodges, and private Alleppey houseboats are coordinated directly from Ranchi upon confirmation.',
    linkedTourSlugs: ['kerala-gods-own-country'],
    defaultEnquiryRegion: 'South & Backwaters',
  },
  {
    id: 'dest-tamil-nadu',
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    hindiName: 'तमिलनाडु (मंदिर वास्तुकला एवं रामेश्वरम)',
    entityType: 'State',
    capitalCity: 'Chennai',
    macroZone: 'South India',
    headline: 'Madurai Meenakshi, Rameshwaram Jyotirlinga & Kanyakumari Tri-Sea',
    heroImage: TOUR_ASSETS.hampiHeritage,
    heroImageAlt: 'Sculpted ancient South Indian stone temple chariot and carved courtyard pillars',
    introduction:
      'Guardian of unbroken Chola and Pandya stone temple craftsmanship, Tamil Nadu unites sacred pilgrim towns—Madurai, Rameshwaram Jyotirlinga, Thanjavur, and Kanchipuram—with the ocean meeting point at Kanyakumari and cool Nilgiri tea towns like Ooty and Kodaikanal.',
    hindiOverview:
      'मदुरै मीनाक्षी मंदिर, रामेश्वरम ज्योतिर्लिंग, पंबन सेतु और कन्याकुमारी त्रिवेणी संगम तमिलनाडु की भव्य आध्यात्मिक यात्रा के प्रमुख पड़ाव हैं।',
    majorAttractions: [
      {
        name: 'Vivekananda Rock Memorial & Triveni Sangam',
        location: 'Kanyakumari',
        summary: 'Ferry-reached meditation rock standing where the Bay of Bengal, Indian Ocean, and Arabian Sea meet.',
      },
      {
        name: 'Shore Temple & Pancha Rathas',
        location: 'Mahabalipuram',
        summary: 'UNESCO seventh-century Pallava granite sea shrines and monolithic stone chariots.',
      },
      {
        name: 'Ooty Botanical Gardens & Nilgiri Mountain Rail',
        location: 'Nilgiris (Udhagamandalam)',
        summary: 'Eucalyptus-scented blue hills linked by heritage rack-and-pinion steam/diesel trains.',
      },
    ],
    historicalSignificance:
      'Flourished under Sangam literature traditions and Chola–Pandya–Pallava dynasties whose granite Brihadeeswarar and Madurai mandapams endure after a thousand years.',
    famousTemples: [
      {
        name: 'Shri Ramanathaswamy Jyotirlinga Temple',
        city: 'Rameshwaram',
        note: 'Char Dham southern coast shrine renowned for the longest sculpted pillared corridor in India.',
      },
      {
        name: 'Meenakshi Amman & Brihadeeswarar Big Temple',
        city: 'Madurai & Thanjavur',
        note: 'Colourful towering stone gopurams and Chola UNESCO monolithic granite vimana.',
      },
    ],
    localCulture:
      'Bharatanatyam classical dance, Carnatic music sabhas, luminous hand-woven Kanjeevaram silk, brass filter-coffee mornings, and crisp doorway kolam rice-flour art.',
    popularFoods: [
      {
        dish: 'Madurai Idli, Crispy Ghee Roast Dosa & Pongal',
        note: 'Steamed fluffy rice cakes with freshly ground coconut chutneys and aromatic tiffin sambar.',
      },
      {
        dish: 'Jigarthanda & Kumbakonam Degree Filter Coffee',
        note: 'Chilled Madurai almond-gum milk drink and frothy brass tumbler filter coffee.',
      },
      {
        dish: 'Chettinad Vegetable Kurma & Appam',
        note: 'Aromatic roasted-spice South Indian homestyle curries.',
      },
    ],
    recommendedExperiences: [
      'Senior-friendly sacred circuit covering Madurai, Rameshwaram 22-theertham ritual & Kanyakumari sunset',
      'Respectful adherence to temple dress codes and early morning darshan windows',
      'Optional Ooty or Kodaikanal extension on custom multi-week southern itineraries',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Comfortable winter sea breezes prevail across Madurai, Rameshwaram, and Chennai; Nilgiri hill stations shine brightest March through May and September through November.',
    },
    accommodationInfo:
      'Illustrative family hotels near Madurai West Tower, Rameshwaram East Car Street, and Kanyakumari seafront are confirmed clearly for elderly ease.',
    linkedTourSlugs: ['south-india-temple-tour'],
    defaultEnquiryRegion: 'South & Backwaters',
  },
  {
    id: 'dest-andaman-nicobar',
    slug: 'andaman-and-nicobar-islands',
    name: 'Andaman & Nicobar Islands',
    hindiName: 'अंडमान एवं निकोबार द्वीप समूह',
    entityType: 'Union Territory',
    capitalCity: 'Port Blair (Sri Vijaya Puram)',
    macroZone: 'South India',
    headline: 'Radhanagar Coral Sands, Havelock – Neil Ferries & Cellular Jail',
    heroImage: TOUR_ASSETS.andamanCoast,
    heroImageAlt: 'Translucent turquoise reef bay and clean powdery sands across Andaman Islands',
    introduction:
      'Rising out of emerald Bay of Bengal waters, the Andaman Islands combine poignant modern freedom-struggle history at Port Blair’s Cellular Jail with serene white coral beaches on Havelock (Swaraj Dweep) and quiet sunset coves on Neil Island (Shaheed Dweep).',
    hindiOverview:
      'पोर्ट ब्लेयर का ऐतिहासिक सेल्युलर जेल, हैवलॉक का राधानगर बीच और नील द्वीप की प्रवाल भित्तियाँ अंडमान को अद्भुत द्वीपीय अवकाश बनाते हैं।',
    majorAttractions: [
      {
        name: 'Radhanagar Beach & Elephant Beach Reefs',
        location: 'Swaraj Dweep (Havelock Island)',
        summary: 'Consistently acclaimed forest-backed white sandy shore paired with calm coral snorkelling bays.',
      },
      {
        name: 'Cellular Jail National Memorial & Ross Island',
        location: 'Port Blair',
        summary: 'Historic red-brick radial wings alongside evening Light & Sound tribute and colonial forest ruins.',
      },
      {
        name: 'Bharatpur Beach & Natural Bridge',
        location: 'Shaheed Dweep (Neil Island)',
        summary: 'Calm shallow tidal lagoons and ancient coral rock arch reachable at low tide.',
      },
    ],
    historicalSignificance:
      'National pilgrimage site of Indian independence preserving Cellular Jail cells and Netaji Subhas Chandra Bose’s historic island flag-hoisting.',
    famousTemples: [
      {
        name: 'Murugan Temple & Samudrika Marine Heritage',
        city: 'Port Blair',
        note: 'Peaceful hilltop Dravidian temple and island coastal ecology museum.',
      },
    ],
    localCulture:
      'Warm coastal island community uniting Bengali, Tamil, Telugu, and Ranchi–Jharkhand settler families alongside strict single-use plastic conservation.',
    popularFoods: [
      {
        dish: 'Tender Island Coconut Water & Tropical Banana Dishes',
        note: 'Refreshing green coconuts served right along Radhanagar and Bharatpur approaches.',
      },
      {
        dish: 'Andaman Fresh Island Curry & Simple Homestyle Thalis',
        note: 'Mild coastal coconut-spiced dishes prepared freshly with local spices and fish or vegetables.',
      },
    ],
    recommendedExperiences: [
      'Private AC catamaran ferry connections booked beforehand between Port Blair, Havelock, and Neil',
      'Evening Cellular Jail Light & Sound programme upon arrival in Port Blair',
      'Direct Ranchi–Kolkata–Port Blair flight planning with buffer sea-weather margin',
    ],
    seasonalGuidance: {
      bestMonths: 'October – May',
      summary:
        'Calm clear Bay of Bengal swells make inter-island ferries and reef boating serene from mid-October to early May; monsoon storms (Jun–Sep) can pause cruises.',
    },
    accommodationInfo:
      'Illustrative Port Blair coastal hotels and Havelock / Neil island eco-cottages are paired tightly with ferry schedules, subject to written confirmation.',
    linkedTourSlugs: ['andaman-island-escape'],
    defaultEnquiryRegion: 'South & Backwaters',
  },
  {
    id: 'dest-karnataka',
    slug: 'karnataka',
    name: 'Karnataka',
    hindiName: 'कर्नाटक (हम्पी, मैसूर एवं कूर्ग)',
    entityType: 'State',
    capitalCity: 'Bengaluru',
    macroZone: 'South India',
    headline: 'UNESCO Hampi Stone Ruins, Mysore Palace, Coorg Coffee Hills & Gokarna',
    heroImage: TOUR_ASSETS.hampiHeritage,
    heroImageAlt: 'Vijayanagara carved granite stone chariot at sunrise in Hampi Karnataka',
    introduction:
      'From the boulder-strewn granite capital of Vijayanagara in Hampi and Chalukya cave carvings at Badami to illuminated Mysore Palace courtyards, misty Coorg coffee estates, and quiet Gokarna–Udupi coast, Karnataka offers astonishing variety for custom family circuits.',
    hindiOverview:
      'हम्पी के पाषाण रथ, मैसूर पैलेस, कूर्ग के कॉफी बागान, बादामी गुफाएँ और उडुपी-गोकर्ण तट कर्नाटक की समृद्ध यात्रा का निर्माण करते हैं।',
    majorAttractions: [
      {
        name: 'Hampi Vittala Temple & Stone Chariot',
        location: 'Vijayanagara District',
        summary: 'UNESCO sixteenth-century granite riverside ruins framed by dramatic Tungabhadra boulders.',
      },
      {
        name: 'Mysore Palace & Chamundi Hills',
        location: 'Mysuru',
        summary: 'Stained-glass Durbar halls lit weekly with nearly 100,000 bulbs.',
      },
      {
        name: 'Abbey Falls, Dubare & Chikmagalur Mullayanagiri',
        location: 'Kodagu (Coorg) & Malnad',
        summary: 'Shade-grown arabica coffee slopes, river camps, and breezy Western Ghats viewpoints.',
      },
    ],
    historicalSignificance:
      'Anchored by Badami Chalukya rock shrines, Belur–Halebidu star-shaped Hoysala soapstone temples, and the vast Vijayanagara Empire.',
    famousTemples: [
      {
        name: 'Virupaksha, Udupi Sri Krishna & Murudeshwar',
        city: 'Hampi, Udupi & Uttara Kannada',
        note: 'Ancient uninterrupted worship at Hampi alongside seaside Gopuram and sacred Udupi traditions.',
      },
      {
        name: 'Kukke Subramanya & Kollur Mookambika',
        city: 'Western Ghats Foothills',
        note: 'Lush forested pilgrimage shrines cherished throughout coastal Karnataka.',
      },
    ],
    localCulture:
      'Carnatic rhythms, Mysore sandalwood and silk artistry, Yakshagana nocturnal dance-drama, and generous temple annadanam kitchens.',
    popularFoods: [
      {
        dish: 'Mysore Masala Dosa, Bisi Bele Bath & Neer Dosa',
        note: 'Crisp red-chutney spread dosas and fragrant spiced rice-lentil pots.',
      },
      {
        dish: 'Mysore Pak & Coorg Filter Coffee',
        note: 'Melt-in-mouth gram-flour ghee fudge paired with rich estate-roasted coffee.',
      },
    ],
    recommendedExperiences: [
      'Custom Bengaluru–Mysuru–Coorg–Ooty or Hampi–Badami–Pattadakal rail-car circuit',
      'Sunrise climb atop Matanga Hill overlooking Hampi’s stone ruins',
      'Sunday evening illuminated walk around Mysore Palace gardens',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March (Hampi & Coast) · Sep – May (Coorg & Mysore)',
      summary:
        'Cool winter days ensure pleasant outdoor temple walks at Hampi and Belur; monsoon bathes Coorg and Jog Falls in misty splendour.',
    },
    accommodationInfo:
      'Planned via `Apni Pasand Ka India Tour` with illustrative Hospet heritage stays, Mysore royal-quarter hotels, and Coorg coffee plantation retreats.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'South & Backwaters',
  },
  {
    id: 'dest-andhra-pradesh',
    slug: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    hindiName: 'आंध्र प्रदेश (तिरुपति बालाजी एवं श्रीशैलम)',
    entityType: 'State',
    capitalCity: 'Amaravati',
    macroZone: 'South India',
    headline: 'Tirumala Tirupati Balaji, Srisailam Jyotirlinga & Araku Valley',
    heroImage: TOUR_ASSETS.hampiHeritage,
    heroImageAlt: 'Ancient stone temple pavilion nestled amid sacred South Indian hills',
    introduction:
      'Linked directly from Ranchi via Hatia–Visakhapatnam and Hatia–SMVT express trains, Andhra Pradesh bridges supreme Tirumala Tirupati devotion and Srisailam Mallikarjuna Jyotirlinga with the cool Eastern Ghats coffee hills of Araku Valley and coastal Visakhapatnam.',
    hindiOverview:
      'तिरुपति बालाजी धाम, श्रीशैलम मल्लिकार्जुन ज्योतिर्लिंग, विशाखापत्तनम आरके बीच और अराकू वैली रांची से सीधी रेल कनेक्टिविटी से जुड़े हैं।',
    majorAttractions: [
      {
        name: 'Borra Caves & Araku Coffee Valley',
        location: 'Alluri Sitharama Raju District',
        summary: 'Scenic Eastern Ghats rail tunnels climbing toward misty tribal coffee estates and limestone caves.',
      },
      {
        name: 'RK Beach, Kailasagiri & Submarine Museum',
        location: 'Visakhapatnam',
        summary: 'Clean Bay of Bengal hillside viewpoints and maritime naval museum.',
      },
      {
        name: 'Lepakshi Veerabhadra & Gandikota Gorge',
        location: 'Sri Sathya Sai & Kadapa',
        summary: 'Hanging-pillar Vijayanagara temple and sweeping Penna river canyon cliffs.',
      },
    ],
    historicalSignificance:
      'Home to Satavahana Buddhist stupas at Amaravati, Kakatiya forts, Vijayanagara’s iconic Lepakshi murals, and centuries-old Tirumala patronage.',
    famousTemples: [
      {
        name: 'Sri Venkateswara Swamy Temple (Tirupati Balaji)',
        city: 'Tirumala Hills',
        note: 'World-renowned Vaishnava hill sanctuary surrounded by the seven Seshachalam peaks.',
      },
      {
        name: 'Sri Mallikarjuna Jyotirlinga & Kanaka Durga',
        city: 'Srisailam & Vijayawada',
        note: 'Nallamala forest Jyotirlinga–Shaktipeeth and Krishna River hilltop shrine.',
      },
    ],
    localCulture:
      'Kuchipudi classical dance, hand-painted Srikalahasti Kalamkari textiles, Etikoppaka wooden lacquer toys, and warm Telugu hospitality.',
    popularFoods: [
      {
        dish: 'Pesarattu Upma & Andhra Vegetarian Bhojanam',
        note: 'Green moong-crepes stuffed with ginger-upma alongside tangy gongura and pappu.',
      },
      {
        dish: 'Tirupati Laddu Prasad & Pootharekulu',
        note: 'Iconic sacred cardamom gram-flour laddu and delicate paper-thin rice-starch sweets.',
      },
    ],
    recommendedExperiences: [
      'Visakhapatnam – Araku Vistadome train morning journey paired with Borra Caves',
      'Coordinated custom Tirupati Balaji & Kalahasti senior-friendly ground transport',
      'Road combination pairing Srisailam Jyotirlinga with Hyderabad departures',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Cool coastal mornings and pleasant hill breezes across Tirumala and Araku run October through early March; Tirupati darshan tokens require advance official online slots.',
    },
    accommodationInfo:
      'Available on custom enquiry (`Apni Pasand Ka India Tour`) using illustrative Visakhapatnam Beach Road hotels, Araku eco-resorts, and Tirupati foothill stays.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'South & Backwaters',
  },
  {
    id: 'dest-telangana',
    slug: 'telangana',
    name: 'Telangana',
    hindiName: 'तेलंगाना (हैदराबाद एवं वारंगल)',
    entityType: 'State',
    capitalCity: 'Hyderabad',
    macroZone: 'South India',
    headline: 'Charminar Heritage, Ramappa UNESCO Temple, Golconda & Ramoji City',
    heroImage: TOUR_ASSETS.jaipurAmer,
    heroImageAlt: 'Monumental historic Deccan fort gateway illuminated in warm golden light',
    introduction:
      'Centred around cosmopolitan Hyderabad—connected seamlessly with Ranchi by daily flights and trains—Telangana offers monumental Deccan heritage at Golconda and Charminar, UNESCO floating-brick architecture at Ramappa, and tranquil Nagarjunasagar valleys.',
    hindiOverview:
      'चारमीनार, गोलकुंडा क़िला, रामोजी फिल्म सिटी, यूनेस्को रामप्पा मंदिर और यादगिरिगुट्टा तेलंगाना की ऐतिहासिक व आधुनिक झलक देते हैं।',
    majorAttractions: [
      {
        name: 'Golconda Fort, Charminar & Chowmahalla',
        location: 'Hyderabad',
        summary: 'Acoustic Deccan hilltop citadel, four-minaret heart of the Old City, and Nizami courtyard museum.',
      },
      {
        name: 'Ramoji Film City & Hussain Sagar',
        location: 'Hyderabad Outskirts',
        summary: 'Expansive family entertainment studio gardens alongside iconic monolithic lake Buddha statue.',
      },
      {
        name: 'Ramappa (Rudreshwara) & Thousand Pillar Temples',
        location: 'Mulugu & Warangal',
        summary: 'UNESCO Kakatiya sandstone star-plan sanctuaries celebrated for lightweight floating bricks.',
      },
    ],
    historicalSignificance:
      'Preserving majestic twelfth-century Kakatiya artistry in Warangal alongside Golconda’s Deccan diamond trade and serene Sufi–Bhakti cultural heritage.',
    famousTemples: [
      {
        name: 'Yadadri (Yadagirigutta) Lakshmi Narasimha & Birla Mandir',
        city: 'Yadadri & Hyderabad',
        note: 'Renovated black-granite hilltop temple and white-marble Hussain Sagar overlook shrine.',
      },
      {
        name: 'Bhadrachalam Sri Rama & Gnana Saraswati',
        city: 'Bhadrachalam & Basar',
        note: 'Beloved Godavari riverbank temples visited from across Telugu and central states.',
      },
    ],
    localCulture:
      'Laad Bazaar lac bangles, Bidri silver-inlay crafts, warm Pochampally Ikat weaves, and lively Bonalu–Bathukamma floral festivals.',
    popularFoods: [
      {
        dish: 'Hyderabadi Veg / Regional Dum Biryani & Baghara Baingan',
        note: 'Saffron-steamed basmati layered with roasted nuts, herbs, and rich sesame-peanut gravy.',
      },
      {
        dish: 'Double Ka Meetha & Irani Chai with Osmania Biscuits',
        note: 'Cardamom-saffron milk pudding alongside crisp sweet-salt bakery tea biscuits.',
      },
    ],
    recommendedExperiences: [
      'Full family day at Ramoji Film City plus evening Golconda Light & Sound programme',
      'Afternoon visit to Salar Jung Museum collections and Charminar Laad Bazaar',
      'Day heritage trip out to Warangal Fort Gateways and UNESCO Ramappa Temple',
    ],
    seasonalGuidance: {
      bestMonths: 'October – February',
      summary:
        'Crisp dry winter ensures comfortable fort climbs at Golconda and outdoor Ramoji tours; summers turn briskly warm between April and early June.',
    },
    accommodationInfo:
      'Arranged cleanly via custom itinerary (`Apni Pasand Ka India Tour`) with illustrative Banjara Hills, Begumpet, or Hitec family hotels.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'South & Backwaters',
  },
  {
    id: 'dest-puducherry',
    slug: 'puducherry',
    name: 'Puducherry',
    hindiName: 'पुडुचेरी (केंद्र शासित प्रदेश)',
    entityType: 'Union Territory',
    capitalCity: 'Puducherry',
    macroZone: 'South India',
    headline: 'White Town Bougainvillea Lanes, Auroville & Promenade Bay Breezes',
    heroImage: TOUR_ASSETS.andamanCoast,
    heroImageAlt: 'Tranquil Bay of Bengal coastal shoreline at dawn in Puducherry',
    introduction:
      'Just a scenic coastal drive south of Chennai and Mahabalipuram, Puducherry blends contemplative serenity around Sri Aurobindo Ashram and Auroville’s Matrimandir with quiet cobblestone-style White Town cafés and dawn walks along Goubert Promenade.',
    hindiOverview:
      'अरबिंदो आश्रम, ऑरोविल का मातृमंदिर, व्हाइट टाउन की शांत गलियाँ और प्रोमेनेड बीच पुडुचेरी को दक्षिण भारत का शांतिपूर्ण तटीय विश्राम बनाते हैं।',
    majorAttractions: [
      {
        name: 'Promenade Beach & White Town Quarter',
        location: 'Puducherry Town',
        summary: 'Car-free evening seafront walkway bordered by mustard-yellow villas draped in bougainvillea.',
      },
      {
        name: 'Matrimandir Viewing Point & Auroville',
        location: 'Viluppuram – Puducherry Border',
        summary: 'Golden geodesic meditation sphere set amid peaceful banyan groves.',
      },
      {
        name: 'Chunnambar Boat House & Paradise Beach',
        location: 'Ariyankuppam Backwaters',
        summary: 'Short backwater ferry crossing leading to an uncrowded sandbar facing the Bay of Bengal.',
      },
    ],
    historicalSignificance:
      'Ancient Roman-trade port town excavated nearby at Arikamedu before evolving into a tranquil coastal sanctuary shaped by Sri Aurobindo’s spiritual philosophy.',
    famousTemples: [
      {
        name: 'Manakula Vinayagar Temple & Sacred Heart Basilica',
        city: 'Puducherry',
        note: 'Centuries-old Ganesha sanctuary beside serene coastal basilica architecture.',
      },
    ],
    localCulture:
      'Bilingual Tamil–French architectural flavour, handmade paper workshops, calm coastal cycling paths, and pottery studios around Auroville.',
    popularFoods: [
      {
        dish: 'White Town Artisan Bakeries & Tamil Tiffin',
        note: 'Warm flaky croissants and artisanal wood-fired breads alongside crisp southern filter coffee.',
      },
      {
        dish: 'Puducherry Coastal Vegetarian Crepes & Sambar',
        note: 'Gentle cross-cultural coastal dishes across shaded courtyard bistros.',
      },
    ],
    recommendedExperiences: [
      'Early sunrise meditation walk along Rock Beach Promenade before morning heat',
      'Day circuit pairing Chennai airport arrival with Mahabalipuram and two serene nights in Puducherry',
      'Optional detour inward toward Chidambaram Nataraja and Thanjavur temples',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Breezy northeast trade winds cool winter afternoons; heavy coastal rains occasionally visit during November–December monsoon waves.',
    },
    accommodationInfo:
      'Available on custom domestic booking (`Apni Pasand Ka India Tour`) featuring heritage White Town guesthouses or peaceful Serenity Beach villas.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'South & Backwaters',
  },
  {
    id: 'dest-lakshadweep',
    slug: 'lakshadweep',
    name: 'Lakshadweep',
    hindiName: 'लक्षद्वीप (केंद्र शासित प्रदेश)',
    entityType: 'Union Territory',
    capitalCity: 'Kavaratti',
    macroZone: 'South India',
    headline: 'Agatti & Bangaram Coral Lagoons, Kalpeni Sandbars & Shallow Reefs',
    heroImage: TOUR_ASSETS.andamanCoast,
    heroImageAlt: 'Translucent shallow turquoise coral lagoon waters in Lakshadweep islands',
    introduction:
      'A necklace of thirty-six unspoilt coral atolls scattered off Kerala’s coast via Kochi flights, Lakshadweep offers glassy translucent lagoons at Agatti, Bangaram, and Kavaratti without towering crowds or noisy motorways.',
    hindiOverview:
      'कोच्चि से जुड़ी लक्षद्वीप की अगात्ती, बंगारम और कावारत्ती प्रवाल झीलें शांत नीले लैगून व कोरल द्वीप अनुभव प्रदान करती हैं।',
    majorAttractions: [
      {
        name: 'Agatti & Bangaram Teardrop Atolls',
        location: 'Agatti Flight Hub',
        summary: 'Narrow sandbar runways and shallow sapphire lagoons suited to calm reef viewing.',
      },
      {
        name: 'Kavaratti Marine Aquarium & Minicoy Lighthouse',
        location: 'Kavaratti & Minicoy',
        summary: 'Quiet island lagoons, sea-turtle habitats, and southern island crescent beaches.',
      },
    ],
    historicalSignificance:
      'Historic Arabian Sea navigational crossroads celebrated in medieval spice trade routes, preserving peaceful seafaring island customs.',
    famousTemples: [
      {
        name: 'Island Heritage Shrines & Marine Museum',
        city: 'Kavaratti',
        note: 'Carved wooden island heritage structures and coral conservation displays.',
      },
    ],
    localCulture:
      'Warm Malayalam–Mahl island hospitality, traditional Lava folk dances, coir rope crafting, and strict ecological island permit stewardship.',
    popularFoods: [
      {
        dish: 'Malabar Island Coconut Rice & Banana Desserts',
        note: 'Mild fragrant island cooking rich in tender coconut milk and curry leaves.',
      },
      {
        dish: 'Freshly Harvested Tender Coconut Waters',
        note: 'Naturally chilled island refreshment beneath shaded coconut palms.',
      },
    ],
    recommendedExperiences: [
      'Official Lakshadweep Entry Permit coordination arranged well ahead of travel',
      'Glass-bottom reef inspection over calm shallow Agatti and Bangaram corals',
      'Pairing smoothly with Kerala Kochi arrivals from Ranchi',
    ],
    seasonalGuidance: {
      bestMonths: 'October – Mid-May',
      summary:
        'Calm open waters permit island transfers and lagoon boat excursions cleanly until May; mandatory entry permits apply for every Indian visitor.',
    },
    accommodationInfo:
      'Arranged strictly on custom request (`Apni Pasand Ka India Tour`) with permit-linked Agatti island resorts and Kochi pre-departure support.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'South & Backwaters',
  },
];

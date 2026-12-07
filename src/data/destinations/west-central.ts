import { TOUR_ASSETS } from '@/data/tours/media';
import type { DestinationGuide } from '@/types/travel';

export const WEST_CENTRAL_DESTINATIONS: DestinationGuide[] = [
  {
    id: 'dest-rajasthan',
    slug: 'rajasthan',
    name: 'Rajasthan',
    hindiName: 'राजस्थान (वीर और राजसी धरोहर)',
    entityType: 'State',
    capitalCity: 'Jaipur',
    macroZone: 'West India',
    headline: 'Lake Palaces of Udaipur, Hilltop Forts, Pushkar & Thar Desert Dunes',
    heroImage: TOUR_ASSETS.udaipurLake,
    heroImageAlt: 'Sunlit sandstone palace overlooking tranquil Lake Pichola in Udaipur Rajasthan',
    introduction:
      'Land of sunlit desert citadels, mirror-worked palace courtyards, shimmering artificial lakes in Udaipur, and sacred Brahma ghats at Pushkar, Rajasthan remains India’s quintessential heritage journey for multi-generational Ranchi families travelling by rail or flight via Jaipur and Delhi.',
    hindiOverview:
      'जयपुर के आमेर व हवा महल, उदयपुर की झीलों, जोधपुर के मेहरानगढ़ और पुष्कर के पावन सरोवर से सजा राजस्थान भारत की गौरवशाली विरासत का दर्पण है।',
    majorAttractions: [
      {
        name: 'Amer Fort, Hawa Mahal & City Palace',
        location: 'Jaipur (Pink City)',
        summary: 'Hilltop Rajput ramparts, honeycomb façade overlooking Johari Bazaar, and Jantar Mantar sundials.',
      },
      {
        name: 'Lake Pichola, City Palace & Saheliyon Ki Bari',
        location: 'Udaipur',
        summary: 'Aravalli-ringed marble island palaces and calm sunset boat rides.',
      },
      {
        name: 'Mehrangarh Citadel & Sam Sand Dunes',
        location: 'Jodhpur & Jaisalmer',
        summary: 'Cliffside sandstone fortress towers above blue lanes and golden Thar Desert evening camps.',
      },
    ],
    historicalSignificance:
      'Forged by Mewar, Marwar, and Kachwaha kingdoms whose architectural patronage built UNESCO hill forts at Chittorgarh, Kumbhalgarh, and Amber alongside astronomical observatories.',
    famousTemples: [
      {
        name: 'Brahma Temple & Pushkar Sarovar',
        city: 'Pushkar',
        note: 'One of India’s rare dedicated Lord Brahma sanctuaries circled by fifty-two ghats.',
      },
      {
        name: 'Shrinathji Temple & Eklingji',
        city: 'Nathdwara & Udaipur Corridor',
        note: 'Deeply revered Haveli-tradition Vaishnava and stone Shiva shrines of Mewar.',
      },
      {
        name: 'Karni Mata & Dilwara Jain Temples',
        city: 'Deshnoke & Mount Abu',
        note: 'Exquisitely carved white marble Jain shrines high on the Aravalli hills.',
      },
    ],
    localCulture:
      'Hand-block Bagru and Sanganeri cotton prints, puppeting and Manganiyar folk ballads, vibrant safas, and gracious Marwari hospitality brighten every bazaar and courtyard.',
    popularFoods: [
      {
        dish: 'Dal Baati Churma',
        note: 'Baked wheat dough spheres dipped in pure ghee with five-lentil dal and sweet cardamom churma.',
      },
      {
        dish: 'Pyaz Kachori & Mirchi Bada',
        note: 'Crisp Jodhpur and Jaipur morning tea-time stuffed savouries.',
      },
      {
        dish: 'Ghevar & Mawa Kachori',
        note: 'Honeycomb syrup-soaked festive discs and rich dry-fruit winter sweets.',
      },
    ],
    recommendedExperiences: [
      'Morning elephant-gate ascent or jeep climb up to Jaipur’s Amer Fort',
      'Late afternoon wooden boat ride on Lake Pichola past Jag Mandir Island',
      'Thar sunset desert cultural evening outside Jaisalmer or Osian',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Crisp daytime sun and cool desert evenings allow relaxed fort walks; April through June daytime temperatures across Jodhpur and Jaisalmer exceed 42°C.',
    },
    accommodationInfo:
      'Illustrative stay options span Jaipur Pink City family hotels, Udaipur lake-neighbourhood properties, and heritage haveli-style rooms subject to availability.',
    linkedTourSlugs: ['royal-rajasthan-darshan', 'delhi-agra-jaipur'],
    defaultEnquiryRegion: 'Rajasthan & Heritage',
  },
  {
    id: 'dest-gujarat',
    slug: 'gujarat',
    name: 'Gujarat',
    hindiName: 'गुजरात (द्वारका एवं सोमनाथ भूमि)',
    entityType: 'State',
    capitalCity: 'Gandhinagar',
    macroZone: 'West India',
    headline: 'Dwarkadhish & Somnath Jyotirlinga, Statue of Unity & Stepwell Heritage',
    heroImage: TOUR_ASSETS.jaipurAmer,
    heroImageAlt: 'Sunlit carved western Indian sandstone heritage colonnade and stepwell architecture',
    introduction:
      'Gujarat unites two paramount coastal Hindu shrines—Dwarkadhish and Somnath—with the serene Sabarmati Ashram, the colossal Narmada riverfront Statue of Unity, ancient stepwells like Rani ki Vav, and the Asiatic lions of Gir forests.',
    hindiOverview:
      'श्री द्वारकाधीश धाम, प्रथम ज्योतिर्लिंग श्री सोमनाथ, साबरमती आश्रम और स्टैच्यू ऑफ़ यूनिटी के साथ गुजरात आध्यात्मिक और सांस्कृतिक पर्यटन का प्रमुख केंद्र है।',
    majorAttractions: [
      {
        name: 'Statue of Unity & Sardar Sarovar Valley',
        location: 'Ekta Nagar (Kevadia)',
        summary: 'World’s tallest bronze statue overlooking Narmada dam gardens and jungle views.',
      },
      {
        name: 'Rani ki Vav & Modhera Sun Temple',
        location: 'Patan & Mehsana',
        summary: 'UNESCO seven-storey subterranean sculpted stepwell and Solanki-era solar reservoir.',
      },
      {
        name: 'Sabarmati Ashram & White Rann of Kutch',
        location: 'Ahmedabad & Bhuj',
        summary: 'Mahatma Gandhi’s riverfront headquarters alongside endless seasonal salt flats.',
      },
    ],
    historicalSignificance:
      'Bridging Harappan port towns at Lothal and Dholavira through Solanki stone architecture and Mahatma Gandhi’s freedom struggle along the Sabarmati.',
    famousTemples: [
      {
        name: 'Shri Somnath Jyotirlinga',
        city: 'Veraval (Prabhas Patan)',
        note: 'First among twelve Jyotirlingas standing proudly along the Arabian Sea shoreline.',
      },
      {
        name: 'Shri Dwarkadhish Jagat Mandir & Nageshwar Jyotirlinga',
        city: 'Dwarka',
        note: 'Char Dham western sea sanctuary beside Gomti creek and Bet Dwarka ferry crossing.',
      },
      {
        name: 'Ambaji & Akshardham Gandhinagar',
        city: 'Banaskantha & Gandhinagar',
        note: 'Revered Shaktipeeth and evening water-show temple gardens.',
      },
    ],
    localCulture:
      'Garba circle folk nights during Navratri, intricate Patola silk and Rogan cloth painting, Bandhani tie-dye, and pure vegetarian community hospitality across Saurashtra.',
    popularFoods: [
      {
        dish: 'Khaman Dhokla, Khandvi & Fafda Jalebi',
        note: 'Steamed fluffy gram-flour squares paired with crisp turmeric strips and warm jalebi.',
      },
      {
        dish: 'Kathiyawadi Thali (Sev Tameta & Bajra Rotla)',
        note: 'Saurashtra winter millet rotis with tangy tomato-sev curry, buttermilk, and white butter.',
      },
      {
        dish: 'Undhiyu',
        note: 'Spiced seasonal mixed-vegetable casserole slow-cooked in winter earthen pots.',
      },
    ],
    recommendedExperiences: [
      'Evening light-and-sound showcase against the sea waves at Somnath Temple',
      'Ferry crossing from Okha jetty to historic Bet Dwarka',
      'Dedicated heritage evening walk across Old Ahmedabad’s pols and Manek Chowk',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Winter delivers pleasant daytime drives across Saurashtra and coincides with Kutch Rann Utsav (Nov–Feb).',
    },
    accommodationInfo:
      'Illustrative family-friendly hotels near Dwarka Gomti Ghat, Veraval–Somnath beach corridors, and Ahmedabad transit hubs are arranged cleanly by road distance.',
    linkedTourSlugs: ['gujarat-spiritual-heritage'],
    defaultEnquiryRegion: 'Spiritual Heartland',
  },
  {
    id: 'dest-maharashtra',
    slug: 'maharashtra',
    name: 'Maharashtra',
    hindiName: 'महाराष्ट्र (पंच ज्योतिर्लिंग एवं सह्याद्री)',
    entityType: 'State',
    capitalCity: 'Mumbai',
    macroZone: 'West India',
    headline: 'Five Sacred Jyotirlingas, Ajanta–Ellora Caves & Sahyadri Hills',
    heroImage: TOUR_ASSETS.hampiHeritage,
    heroImageAlt: 'Ancient stone temple architecture carved into rocky western Deccan hills',
    introduction:
      'Home to five sacred Jyotirlinga shrines linked by scenic Sahyadri hill passes and Deccan highways, Maharashtra also guards the UNESCO rock-cut caves of Ajanta and Ellora, serene Konkan coastlines, and historic hill stations like Mahabaleshwar and Lonavala.',
    hindiOverview:
      'त्र्यंबकेश्वर, भीमाशंकर, घृष्णेश्वर, औंधा नागनाथ और परली वैजनाथ के पाँच ज्योतिर्लिंग तथा अजंता-एलोरा गुफाएँ महाराष्ट्र की पवित्र पहचान हैं।',
    majorAttractions: [
      {
        name: 'Ellora & Ajanta Rock-Cut Caves',
        location: 'Chhatrapati Sambhajinagar District',
        summary: 'Monumental basalt Kailasa monolithic temple carved top-down alongside painted Buddhist chaityas.',
      },
      {
        name: 'Mahabaleshwar & Lonavala Sahyadri Views',
        location: 'Western Ghats',
        summary: 'Misty strawberry plateaus, lush monsoon valleys, and historic Maratha hill forts.',
      },
      {
        name: 'Gateway of India, Elephanta & Konkan Coast',
        location: 'Mumbai & Sindhudurg',
        summary: 'Harbour boat rides to sculpted island caves and quiet coastal forts.',
      },
    ],
    historicalSignificance:
      'Defined by Satavahana cave patronage, Rashtrakuta rock architecture at Ellora, Sant Tukaram’s Bhakti poetry, and Chhatrapati Shivaji Maharaj’s hill-fort legacy.',
    famousTemples: [
      {
        name: 'Trimbakeshwar, Bhimashankar & Grishneshwar Jyotirlingas',
        city: 'Nashik, Pune Hills & Ellora',
        note: 'Three Sahyadri & Deccan Jyotirlingas visited together on dedicated road circuits.',
      },
      {
        name: 'Aundha Nagnath & Parli Vaijnath Jyotirlingas',
        city: 'Marathwada Region',
        note: 'Completing all five revered Jyotirlingas across Maharashtra alongside Shirdi Sai Baba.',
      },
    ],
    localCulture:
      'Paithani silk weaves, Warli folk geometry, Lavani folk traditions, and vibrant Ganeshotsav processions showcase deep civic warmth.',
    popularFoods: [
      {
        dish: 'Puran Poli & Sabudana Khichdi',
        note: 'Sweet lentil-jaggery stuffed festive flatbreads and fasting sago-peanut stir-fry.',
      },
      {
        dish: 'Misal Pav & Kanda Poha',
        note: 'Spiced sprouted-lentil curry topped with farsan alongside morning onion-flattened rice.',
      },
      {
        dish: 'Modak & Solkadhi',
        note: 'Steamed coconut-jaggery festive dumplings and cooling kokum-coconut digestive drink.',
      },
    ],
    recommendedExperiences: [
      'Complete 5-Jyotirlinga road itinerary pacing senior travellers comfortably from Nashik/Pune',
      'Half-day exploration of Ellora’s awe-inspiring Kailasa Cave #16 right beside Grishneshwar',
      'Optional Shirdi and Shani Shingnapur halts along clean Deccan highways',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March (All Tours) · July – September (Lush Sahyadri Ghats)',
      summary:
        'Cool dry winter ensures smooth Marathwada road travel; monsoon blankets Bhimashankar and Lonavala in dramatic mist and waterfalls.',
    },
    accommodationInfo:
      'Illustrative pilgrim-friendly hotels across Nashik, Sambhajinagar (Aurangabad), Shirdi, and Pune corridors are planned cleanly for minimal daily check-ins.',
    linkedTourSlugs: ['maharashtra-jyotirlinga-tour'],
    defaultEnquiryRegion: 'Spiritual Heartland',
  },
  {
    id: 'dest-goa',
    slug: 'goa',
    name: 'Goa',
    hindiName: 'गोवा (समुद्र तट एवं ऐतिहासिक चर्च)',
    entityType: 'State',
    capitalCity: 'Panaji',
    macroZone: 'West India',
    headline: 'Sunlit Arabian Beaches, UNESCO Old Goa Heritage & Mandovi River Breezes',
    heroImage: TOUR_ASSETS.andamanCoast,
    heroImageAlt: 'Golden sandy shoreline and gentle Arabian Sea surf lined with palms in Goa',
    introduction:
      'India’s beloved coastal retreat pairs gentle Arabian Sea bays—lively North Goa shores and peaceful South Goa palm coves—with laterite hilltop forts, Fontainhas Latin quarters, aromatic spice plantations, and mist-drenched Dudhsagar foothills.',
    hindiOverview:
      'कलंगुट-बागा से लेकर दक्षिण गोवा के शांत कोलवा व पालोलेम बीच, फोर्ट अगुआडा और ओल्ड गोवा चर्च परिवार और युवाओं के लिए आदर्श तटीय विश्राम हैं।',
    majorAttractions: [
      {
        name: 'Calangute, Baga & Fort Aguada Headland',
        location: 'North Goa',
        summary: 'Vibrant beachfront promenades crowned by a seventeenth-century lighthouse rampart.',
      },
      {
        name: 'Colva, Benaulim & Palolem Crescent Cove',
        location: 'South Goa',
        summary: 'Wide, unhurried palm-fringed sands ideal for family relaxation and sunset walks.',
      },
      {
        name: 'Basilica of Bom Jesus & Fontainhas Quarter',
        location: 'Old Goa & Panaji',
        summary: 'UNESCO heritage stone cathedrals and pastel ochre street lanes.',
      },
    ],
    historicalSignificance:
      'Ancient Konkan trading ports known as Govapuri later absorbed Indo-Portuguese maritime history across Old Goa’s basilicas, Aguada sea battlements, and quiet riverside villas.',
    famousTemples: [
      {
        name: 'Shri Mangueshi & Shanta Durga Temples',
        city: 'Ponda',
        note: 'Graceful Goan lamp-tower (deepstambha) temples nestled amid betel-nut groves.',
      },
      {
        name: 'Se Cathedral & Basilica of Bom Jesus',
        city: 'Old Goa',
        note: 'Centuries-old UNESCO heritage churches with serene cloistered courtyards.',
      },
    ],
    localCulture:
      'Konkani folk mandos, unhurried "susegad" hospitality, spice-farm courtyard lunches, and shimmering coastal evenings blend relaxed rhythm with reverence.',
    popularFoods: [
      {
        dish: 'Goan Vegetable Xacuti & Poi Bread',
        note: 'Roasted-coconut and aromatic-spice curry served with hollow wood-fired crusty pav.',
      },
      {
        dish: 'Goan Fish Curry Rice (Coastal Regional)',
        note: 'Tangy kokum and coconut coastal staple loved along seaside shacks.',
      },
      {
        dish: 'Bebinca & Dodol',
        note: 'Multi-layered caramel coconut pudding and jaggery festive fudge.',
      },
    ],
    recommendedExperiences: [
      'Balanced split combining lively North Goa sightseeing with calm South Goa beach evenings',
      'Afternoon spice plantation walk in Ponda paired with Mangueshi Temple visit',
      'Sunset boat cruise on the Mandovi River with regional folk songs',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Dry sunny sea breezes and calm Arabian tides run mid-October through March; June–September monsoon turns Dudhsagar hills emerald while ocean swimming pauses.',
    },
    accommodationInfo:
      'Illustrative family resorts in Calangute/Candolim (North) or Colva/Cavelossim (South) are assigned with seamless Dabolim/Mopa airport or Madgaon rail pick-ups.',
    linkedTourSlugs: ['goa-beach-holiday'],
    defaultEnquiryRegion: 'South & Backwaters',
  },
  {
    id: 'dest-dnh-dd',
    slug: 'dadra-and-nagar-haveli-and-daman-and-diu',
    name: 'Dadra & Nagar Haveli and Daman & Diu',
    hindiName: 'दादरा एवं नगर हवेली और दमन एवं दीव',
    entityType: 'Union Territory',
    capitalCity: 'Daman',
    macroZone: 'West India',
    headline: 'Nagoa & Ghoghla Beaches, Diu Sea Fort & Silvassa Forest Reserves',
    heroImage: TOUR_ASSETS.andamanCoast,
    heroImageAlt: 'Tranquil Arabian Sea coastline with limestone cliffs and palm-shaded shores',
    introduction:
      'Combining coastal serenity in Diu and Daman with Silvassa’s quiet forested parks bordering Gujarat and Maharashtra, this Union Territory makes a peaceful add-on alongside Somnath or Mumbai coastal road trips.',
    hindiOverview:
      'दीव का भव्य समुद्री क़िला, नागोआ बीच, गंगेश्वर महादेव मंदिर और सिलवासा की हरियाली पश्चिमी भारत की शांत तटीय यात्रा बनाते हैं।',
    majorAttractions: [
      {
        name: 'Diu Fort & Nagoa Horseshoe Beach',
        location: 'Diu Island',
        summary: 'Arabian sea-lapped sixteenth-century stone bastion and calm curved palm beach.',
      },
      {
        name: 'INS Khukri Memorial & Naida Caves',
        location: 'Diu',
        summary: 'Sunlit natural rock corridors and clifftop naval tribute overlooking the sea.',
      },
      {
        name: 'Vasona Lion Safari Park & Devka – Jampore Shores',
        location: 'Silvassa & Daman',
        summary: 'Green riverfront parks in Dadra alongside broad sandy walks in Daman.',
      },
    ],
    historicalSignificance:
      'Strategically guarded along Saurashtra’s maritime Gulf of Khambhat, preserving coastal bastions, lighthouse ramparts, and centuries-old seaside temples.',
    famousTemples: [
      {
        name: 'Gangeshwar Mahadev Sea-Tide Shrine',
        city: 'Fudam, Diu',
        note: 'Five ancient seashore Shiva lingams naturally washed by gentle Arabian Sea waves.',
      },
      {
        name: 'Somnath Mahadev (Daman) & Bindrabin',
        city: 'Daman & Silvassa',
        note: 'Quiet regional sanctuaries surrounded by coastal palms and banyan groves.',
      },
    ],
    localCulture:
      'Gujarati maritime communities and Warli-Kokna tribal artisans of Dadra celebrate folk dances, tarpa bamboo music, and serene evening beach walks.',
    popularFoods: [
      {
        dish: 'Saurashtra Coastal Thali & Daman Farsan',
        note: 'Warm millet rotis, spiced lentil curries, and light Gujarati snack plates.',
      },
      {
        dish: 'Hoka Palm Fruit & Fresh Coconut Water',
        note: 'Rare branching Hyphaene palm groves native to Diu island.',
      },
    ],
    recommendedExperiences: [
      'Extending the Somnath leg of a Gujarat pilgrimage to spend a restful day at Diu Fort & Nagoa Beach',
      'Sunrise tide viewing at seaside Gangeshwar Mahadev',
      'Quiet family bicycle or walk along Naida red-stone caves',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Breezy coastal winter weather complements Gujarat circuits without intense humidity; Diu stays wonderfully uncrowded outside peak holiday weekends.',
    },
    accommodationInfo:
      'Arranged via custom extension from Somnath or Surat (`Apni Pasand Ka India Tour`) with illustrative beachfront resorts along Nagoa and Devka.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'Spiritual Heartland',
  },
  {
    id: 'dest-madhya-pradesh',
    slug: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    hindiName: 'मध्य प्रदेश (हिन्दुस्तान का हृदय)',
    entityType: 'State',
    capitalCity: 'Bhopal',
    macroZone: 'Central India',
    headline: 'UNESCO Khajuraho Temples, Bandhavgarh Tigers, Ujjain & Omkareshwar',
    heroImage: TOUR_ASSETS.corbettWildlife,
    heroImageAlt: 'Morning mist filtering through Indian sal forest sanctuary and tiger territory',
    introduction:
      'The Heart of Incredible India holds an extraordinary cross-section of domestic travel: Chandela sandstone artistry at Khajuraho, revered Mahakaleshwar and Omkareshwar Jyotirlingas along the Shipra and Narmada rivers, Sanchi’s ancient Buddhist stupa, and premier tiger sanctuaries.',
    hindiOverview:
      'उज्जैन महाकालेश्वर, ओंकारेश्वर, खजुराहो के विश्व धरोहर मंदिर, साँची स्तूप और बांधवगढ़ टाइगर रिज़र्व मध्य प्रदेश की अद्वितीय विरासत हैं।',
    majorAttractions: [
      {
        name: 'Khajuraho Western & Eastern Temple Groups',
        location: 'Chhatarpur District',
        summary: 'UNESCO tenth-century sandstone spires covered in masterfully balanced stone sculpture.',
      },
      {
        name: 'Bandhavgarh & Kanha Sal Reserves',
        location: 'Umaria & Mandla',
        summary: 'Lush bamboo and meadow grasslands famed for Bengal tiger safaris and hilltop ruins.',
      },
      {
        name: 'Orchha River Cenotaphs, Sanchi & Bhedaghat',
        location: 'Niwari, Raisen & Jabalpur',
        summary: 'Betwa riverside Bundela palaces, Mauryan Great Stupa, and glowing Narmada marble gorges.',
      },
    ],
    historicalSignificance:
      'From Mauryan brick stupas at Sanchi and Bhimbetka rock shelters to Kalidasa’s Ujjain, Gond queens of Garha-Mandla, and Ahilyabai Holkar’s Maheshwar ghats.',
    famousTemples: [
      {
        name: 'Shri Mahakaleshwar & Shri Omkareshwar Jyotirlingas',
        city: 'Ujjain & Khandwa',
        note: 'Two paramount Madhya Pradesh Jyotirlingas beside the sacred Shipra and Narmada rivers.',
      },
      {
        name: 'Kandariya Mahadeva & Ram Raja Mandir',
        city: 'Khajuraho & Orchha',
        note: 'Grand sandstone tower architecture and Orchha’s palace-temple where Shri Ram is revered as Raja.',
      },
    ],
    localCulture:
      'Fine Chanderi and Maheshwari handloom saris, Gond forest painting, Malwa folk songs, and calm riverside evening Narmada Aarti ceremonies.',
    popularFoods: [
      {
        dish: 'Indori Poha Jalebi & Bhutte Ka Kees',
        note: 'Steamed lemon-fennel poha topped with crunchy sev alongside grated spiced corn.',
      },
      {
        dish: 'Dal Bafla & Mawa Bati',
        note: 'Rich Malwa boiled-then-baked wheat balls dipped in ghee with sweet stuffed khoya balls.',
      },
    ],
    recommendedExperiences: [
      'Early dawn core-zone gypsy safari in Bandhavgarh arranged around advance forest permit slots',
      'Evening light-and-sound performance at Khajuraho Western Group temples',
      'Custom Ranchi–Ujjain–Omkareshwar–Maheshwar spiritual extension via rail or road',
    ],
    seasonalGuidance: {
      bestMonths: 'October – April (Heritage & Wildlife Parks) · Jul – Sep (Monsoon Mandu & Jabalpur)',
      summary:
        'Core wildlife safaris operate October through June (subject to weekly zone closures). Winter nights in Bandhavgarh and Khajuraho require warm morning safari woollens.',
    },
    accommodationInfo:
      'Illustrative wildlife jungle lodges near Tala gate and heritage courtyard stays across Khajuraho, Orchha, and Ujjain are confirmed strictly with permit windows.',
    linkedTourSlugs: ['madhya-pradesh-heritage-wildlife'],
    defaultEnquiryRegion: 'Spiritual Heartland',
  },
  {
    id: 'dest-chhattisgarh',
    slug: 'chhattisgarh',
    name: 'Chhattisgarh',
    hindiName: 'छत्तीसगढ़ (धान का कटोरा एवं बस्तर वनांचल)',
    entityType: 'State',
    capitalCity: 'Raipur',
    macroZone: 'Central India',
    headline: 'Chitrakote Horse-Shoe Waterfalls, Bastar Crafts & Sirpur Brick Heritage',
    heroImage: TOUR_ASSETS.jharkhandFalls,
    heroImageAlt: 'Wide misty forest waterfall cascading into rocky river canyon pools in Central India',
    introduction:
      'Bordering Jharkhand directly to the southwest by highway and rail, Chhattisgarh is a natural road-trip companion from Ranchi—anchored by the sweeping crescent of Chitrakote Falls, Bastar’s limestone caves, Sirpur’s brick temples, and green Mainpat plateaus.',
    hindiOverview:
      'झारखण्ड से सड़क मार्ग द्वारा सुगम छत्तीसगढ़ में चित्रकोट जलप्रपात, बस्तर की कुटुमसर गुफाएँ, मैनपाट और सिरपुर के प्राचीन मंदिर दर्शनीय हैं।',
    majorAttractions: [
      {
        name: 'Chitrakote & Tirathgarh Waterfalls',
        location: 'Bastar (Jagdalpur)',
        summary: 'Indravati River’s broad crescent cascade framed by forested Kanger Valley cliffs.',
      },
      {
        name: 'Kanger Valley & Kotumsar Limestone Caves',
        location: 'Bastar District',
        summary: 'Subterranean stalactite formations sheltered inside quiet sal forests.',
      },
      {
        name: 'Sirpur Archaeological Site & Mainpat Ridge',
        location: 'Mahasamund & Surguja',
        summary: 'Sixth-century Laxman brick temple on the Mahanadi and breezy Surguja hill meadows.',
      },
    ],
    historicalSignificance:
      'Known historically as Dakshina Kosala, Sirpur flourished as a vibrant Gupta–Panduvanshi hub uniting Hindu, Buddhist, and Jain shrines beside Bastar’s enduring indigenous heritage.',
    famousTemples: [
      {
        name: 'Maa Danteshwari Shaktipeeth',
        city: 'Dantewada',
        note: 'Ancient stone temple at the Shankhini–Dankini river confluence hosting Bastar Dussehra.',
      },
      {
        name: 'Bhoramdeo & Dongargarh Bamleshwari Devi',
        city: 'Kawardha & Rajnandgaon',
        note: 'Eleventh-century carved Nagara temple amid Maikal hills and hilltop Navratri shrine.',
      },
    ],
    localCulture:
      'Lost-wax Bell Metal (Dhokra) artisans, Bastar wrought-iron sculpture, terracotta elephants, and peaceful seasonal haat bazaars.',
    popularFoods: [
      {
        dish: 'Chila & Faraa',
        note: 'Soft rice-flour griddled crepes and steamed rice-dumpling snacks tossed with mustard seeds.',
      },
      {
        dish: 'Aamat & Dehrori',
        note: 'Hearty bamboo-shoot vegetable stew and crispy fermented rice dumplings soaked in syrup.',
      },
    ],
    recommendedExperiences: [
      'Direct private Innova trip from Ranchi to Mainpat or Bilaspur–Raipur–Chitrakote circuit',
      'Sunrise mist photography overlooking Indravati’s broad waterfall arc',
      'Exploring certified Kondagaon artisan workshops for authentic bell-metal crafts',
    ],
    seasonalGuidance: {
      bestMonths: 'September – February',
      summary:
        'Post-monsoon autumn charges Chitrakote and Tirathgarh waterfalls with full majesty while winter breezes keep highway drives comfortable.',
    },
    accommodationInfo:
      'Available on custom private planning from Ranchi (`Apni Pasand Ka India Tour`) using illustrative Raipur, Jagdalpur, and Mainpat eco-resorts.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
];

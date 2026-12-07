import { TOUR_ASSETS } from '@/data/tours/media';
import type { DestinationGuide } from '@/types/travel';

export const EAST_INDIA_DESTINATIONS: DestinationGuide[] = [
  {
    id: 'dest-jharkhand',
    slug: 'jharkhand',
    name: 'Jharkhand',
    hindiName: 'झारखण्ड (हमारा मुख्य आधार — रांची)',
    entityType: 'State',
    capitalCity: 'Ranchi',
    macroZone: 'East India',
    headline: 'Chota Nagpur Waterfalls, Netarhat Pine Valleys & Betla Sal Forests',
    heroImage: TOUR_ASSETS.jharkhandFalls,
    heroImageAlt: 'Cascading emerald waterfall framed by forested cliffs in Jharkhand',
    introduction:
      'As home headquarters of No.1 Tour & Travels in Ranchi, Jharkhand holds a special place in our itineraries. Across terraced granite plateaus lie dramatic waterfalls—Hundru, Dassam, and Jonha—cool pine-shaded ridges at Netarhat, sweeping Patratu valley bends, sacred Baidyanath Dham, and the dense sal woodlands of Betla.',
    hindiOverview:
      'रांची स्थित हमारे मुख्य कार्यालय से झारखण्ड के हुंडरू, दशम व जोन्हा जलप्रपात, नेतरहाट की पहाड़ियाँ, पतरातु घाटी, बेतला वन और देवघर बाबाधाम की आत्मीय यात्राएँ आयोजित की जाती हैं।',
    majorAttractions: [
      {
        name: 'Hundru, Jonha & Dassam Waterfalls',
        location: 'Ranchi Plateau',
        summary: 'Subarnarekha and Kanchi river cascades plunging over dramatic Chota Nagpur rock steps.',
      },
      {
        name: 'Netarhat Sunset Point & Magnolia Point',
        location: 'Latehar District',
        summary: 'Cool 3,700-foot plateau famed as the Queen of Chota Nagpur for misty dawns and pine woods.',
      },
      {
        name: 'Patratu Valley & Betla National Park',
        location: 'Ramgarh & Palamau',
        summary: 'Winding emerald reservoir valley curves and historic Palamau fort ruins nestled in sal jungles.',
      },
    ],
    historicalSignificance:
      'Anchored by ancient Chota Nagpur kingdoms, the twin stone forts of Palamau, tribal freedom movements led by Birsa Munda, and sacred centuries-old pilgrimage trails to Deoghar and Parasnath Hill.',
    famousTemples: [
      {
        name: 'Baba Baidyanath Jyotirlinga Dham',
        city: 'Deoghar',
        note: 'Revered Jyotirlinga shrine visited year-round and celebrated especially during Shravan.',
      },
      {
        name: 'Maa Chhinnamastika Temple & Pahari Mandir',
        city: 'Rajrappa & Ranchi',
        note: 'River-confluence Shakti shrine at Rajrappa and Ranchi’s iconic hilltop Shiva temple.',
      },
      {
        name: 'Dewri Mandir & Jagannath Temple',
        city: 'Tamar & Ranchi',
        note: 'Ancient sixteen-armed Devi sanctuary on NH-33 and Ranchi’s historic Rath Yatra hill shrine.',
      },
    ],
    localCulture:
      'Vibrant Sohrai and Karma harvest murals, graceful Chhau masked dance traditions, Dokra bell-metal casting, and welcoming Santhali, Munda, Oraon, and Sadri hospitality define Jharkhand’s cultural fabric.',
    popularFoods: [
      {
        dish: 'Dhuska with Ghugni & Aloo Chana',
        note: 'Crisp golden rice-and-lentil savoury fritters enjoyed across Ranchi morning kitchens.',
      },
      {
        dish: 'Chilka Roti & Rugda Curry',
        note: 'Soft steamed rice-flour crepes paired with earthy seasonal plateau mushroom curry.',
      },
      {
        dish: 'Thekua & Tilkut',
        note: 'Traditional festive wheat-jaggery crisp and roasted sesame sweets.',
      },
    ],
    recommendedExperiences: [
      'Dawn sunrise and pear-orchard walk across Netarhat’s Magnolia Point ridge',
      'Day loop from Ranchi covering Hundru, Jonha, and Patratu Valley lakefront boating',
      'Combining Betla morning jeep safari with Lodh Falls viewpoint in Latehar',
    ],
    seasonalGuidance: {
      bestMonths: 'September – March',
      summary:
        'Post-monsoon months (September–November) swell waterfalls to peak drama, while winter nights at Netarhat turn pleasantly crisp and misty.',
    },
    accommodationInfo:
      'From clean Ranchi city hotels to Netarhat forest bungalows and Betla nature cottages, every stay is verified directly by our local Ranchi MSR desk before departure.',
    linkedTourSlugs: ['jharkhand-nature-waterfalls'],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-odisha',
    slug: 'odisha',
    name: 'Odisha',
    hindiName: 'ओडिशा',
    entityType: 'State',
    capitalCity: 'Bhubaneswar',
    macroZone: 'East India',
    headline: 'Shri Jagannath Puri Dham, UNESCO Konark Sun Chariot & Chilika Lagoon',
    heroImage: TOUR_ASSETS.andamanCoast,
    heroImageAlt: 'Warm sunlit eastern coastal waters and tranquil sandy shoreline of Odisha',
    introduction:
      'Neighbouring Jharkhand via convenient overnight trains and highway corridors from Ranchi, Odisha offers one of India’s most harmonious blends of sacred Kalinga stone temples, sun-drenched Bay of Bengal beaches at Puri, Raghurajpur’s Pattachitra art village, and dolphin-spotted Chilika waters.',
    hindiOverview:
      'श्री जगन्नाथ पुरी धाम, कोणार्क का विश्व प्रसिद्ध सूर्य मंदिर, भुवनेश्वर के प्राचीन मंदिर और चिलिका झील ओडिशा की गौरवशाली पहचान हैं।',
    majorAttractions: [
      {
        name: 'Konark Sun Temple',
        location: 'Konark Coast',
        summary: 'Thirteenth-century colossal carved sandstone solar chariot facing the rising sun.',
      },
      {
        name: 'Chilika Lake (Satapada) & Puri Golden Beach',
        location: 'Puri District',
        summary: 'Brackish coastal lagoon habitat of Irrawaddy dolphins alongside clean Blue-Flag shoreline.',
      },
      {
        name: 'Udayagiri–Khandagiri Caves & Dhauli Shanti Stupa',
        location: 'Bhubaneswar',
        summary: 'Ancient rock-cut Jain caves and hillside Mauryan peace stupa along the Daya River.',
      },
    ],
    historicalSignificance:
      'Ancient Kalinga witnessed Emperor Ashoka’s transformative peace edicts at Dhauli and later flourished under the Somavanshi and Eastern Ganga rulers who raised Odisha’s timeless temple architecture.',
    famousTemples: [
      {
        name: 'Shree Jagannath Temple (Char Dham)',
        city: 'Puri',
        note: 'Monumental seaside Vaishnava shrine celebrated for Mahaprasad kitchens and Rath Yatra.',
      },
      {
        name: 'Lingaraj & Mukteswara Temples',
        city: 'Bhubaneswar',
        note: 'Masterworks of Kalinga sandstone carving surrounded by peaceful temple courtyards.',
      },
    ],
    localCulture:
      'Classical Odissi dance mudras, hand-painted Pattachitra scroll villages at Raghurajpur, Pipili appliqué canopies, and silver filigree craftsmanship of Cuttack thrive vibrantly.',
    popularFoods: [
      {
        dish: 'Puri Abhada Mahaprasad & Dalma',
        note: 'Wholesome earthen-pot temple rice with spiced vegetables and roasted cumin dal.',
      },
      {
        dish: 'Chhena Poda & Khaja',
        note: 'Caramelized baked cottage-cheese cake and crisp layered festive sweets.',
      },
      {
        dish: 'Pakhala Bhata',
        note: 'Cooling fermented rice accompanied by roasted greens and spiced sides in summer.',
      },
    ],
    recommendedExperiences: [
      'Unassisted or priest-guided darshan schedule planning around Puri temple timings',
      'Sunrise photography at Konark Sun Temple wheels before crowds arrive',
      'Gentle afternoon country-boat cruise across Chilika Lake lagoons',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Winter sea breezes keep temple courtyards and coastal drives pleasant. June–July sees intense devotion during Rath Yatra; monsoon winds are refreshing along Puri Marine Drive.',
    },
    accommodationInfo:
      'Illustrative Puri Chakratirtha beachfront resorts, Grand Road family hotels, and Bhubaneswar city stays are arranged clearly as per proximity to Jagannath Temple.',
    linkedTourSlugs: ['puri-konark-bhubaneswar'],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-west-bengal',
    slug: 'west-bengal',
    name: 'West Bengal',
    hindiName: 'पश्चिम बंगाल',
    entityType: 'State',
    capitalCity: 'Kolkata',
    macroZone: 'East India',
    headline: 'Darjeeling Kanchenjunga Tea Hills, Kalimpong, Shantiniketan & Sundarbans',
    heroImage: TOUR_ASSETS.darjeelingHills,
    heroImageAlt: 'Mist-draped tea plantations in Darjeeling facing snow-covered Himalayan ridges',
    introduction:
      'Stretching from misty tea ridges in Darjeeling and orchid nurseries of Kalimpong down to Gangetic terracotta temples in Bishnupur and Kolkata’s heritage boulevards, West Bengal sits just across Jharkhand’s eastern rail and highway border.',
    hindiOverview:
      'दार्जिलिंग के चाय बागान, टाइगर हिल का सूर्योदय, टॉय ट्रेन, शांतिनिकेतन और सुंदरबन पश्चिम बंगाल की बहुमुखी छटा दिखाते हैं।',
    majorAttractions: [
      {
        name: 'Tiger Hill, Batasia Loop & Padmaja Zoo',
        location: 'Darjeeling',
        summary: 'Dawn Kanchenjunga peaks above undulating single-estate tea gardens and Himalayan narrow-gauge loops.',
      },
      {
        name: 'Kalimpong Deolo Ridge & Mirik Lake',
        location: 'North Bengal Hills',
        summary: 'Peaceful monastery ridges, cactus conservatories, and pine-bordered valley lakes.',
      },
      {
        name: 'Victoria Memorial, Howrah Bridge & Bishnupur',
        location: 'Kolkata & Bankura',
        summary: 'Marble cultural halls beside terracotta-carved seventeenth-century temple towns.',
      },
    ],
    historicalSignificance:
      'Home to the Bengal Renaissance, Rabindranath Tagore’s Santiniketan, Bishnupur Malla terracotta artistry, and iconic colonial architecture alongside vibrant literary cafes.',
    famousTemples: [
      {
        name: 'Dakshineswar Kali & Belur Math',
        city: 'Kolkata',
        note: 'Sacred Hooghly riverside temples linked to Shri Ramakrishna and Swami Vivekananda.',
      },
      {
        name: 'Ghoom Yiga Choeling Monastery & Mahakal Dham',
        city: 'Darjeeling',
        note: 'High-altitude Tibetan Buddhist monastery and ridge-top Shiva shrine.',
      },
    ],
    localCulture:
      'Durga Puja pandal artistry, Rabindra Sangeet evenings, handloom Baluchari and Tant weaves, and Himalayan Gorkha hospitality in North Bengal markets.',
    popularFoods: [
      {
        dish: 'Darjeeling Momos & Thukpa with First-Flush Tea',
        note: 'Steaming hillside dumplings paired with aromatic golden mountain tea leaves.',
      },
      {
        dish: 'Nolen Gur Sandesh & Rosogolla',
        note: 'Winter date-palm jaggery sweets and delicate warm syrupy cottage-cheese dumplings.',
      },
      {
        dish: 'Luchi & Cholar Dal',
        note: 'Crisp puffed breads paired with mildly sweet coconut-and-raisin Bengal gram.',
      },
    ],
    recommendedExperiences: [
      'Early dawn climb to Tiger Hill for crimson sunrise light across Kanchenjunga',
      'Darjeeling Himalayan Railway (Toy Train) joyride between Darjeeling and Ghoom',
      'Afternoon tea tasting overlooking Happy Valley tea slopes',
    ],
    seasonalGuidance: {
      bestMonths: 'March – May & October – December',
      summary:
        'Spring rhododendrons and crisp autumn skies afford the clearest Kanchenjunga views; heavy monsoon rains between July and September often cloud mountain ridges.',
    },
    accommodationInfo:
      'Illustrative Darjeeling Mall Road heritage hotels, hillside tea-view lodges, and NJP/Siliguri transit stays are arranged cleanly with Ranchi rail timings.',
    linkedTourSlugs: ['darjeeling-gangtok'],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-bihar',
    slug: 'bihar',
    name: 'Bihar',
    hindiName: 'बिहार',
    entityType: 'State',
    capitalCity: 'Patna',
    macroZone: 'East India',
    headline: 'Bodh Gaya Mahabodhi Enlightenment Shrine, Rajgir, Nalanda & Gaya Dham',
    heroImage: TOUR_ASSETS.hampiHeritage,
    heroImageAlt: 'Ancient sandstone sacred temple heritage complex illuminated in warm light',
    introduction:
      'Sharing deep historical bonds and quick highway links with Jharkhand, Bihar preserves Buddhism’s holiest awakening site at Bodh Gaya, the sprawling brick monasteries of Nalanda, ancestral pind-daan ghats of Vishnupad Gaya, and serene Valmiki forests.',
    hindiOverview:
      'झारखण्ड से सुगम सड़क मार्ग द्वारा बोधगया का महाबोधि मंदिर, नालंदा विश्वविद्यालय के भग्नावशेष, राजगीर और गया विष्णुपद धाम की यात्राएँ आयोजित की जाती हैं।',
    majorAttractions: [
      {
        name: 'Mahabodhi Temple & Bodhi Tree',
        location: 'Bodh Gaya',
        summary: 'UNESCO ancient brick shrine and tranquil meditation park marking Lord Buddha’s enlightenment.',
      },
      {
        name: 'Nalanda Mahavihara Ruins & Rajgir Vulture Peak',
        location: 'Nalanda District',
        summary: 'Monumental fifth-century residential monastic ruins, Vishwa Shanti Stupa ropeway, and warm hot springs.',
      },
      {
        name: 'Vaishali Ashokan Pillar & Vikramshila',
        location: 'Vaishali & Bhagalpur',
        summary: 'Ancient republican capital relics and riverside archaeological heritage.',
      },
    ],
    historicalSignificance:
      'Heart of ancient Magadha and Mauryan empires under Chandragupta and Ashoka, birthplace of Jainism’s 24th Tirthankara Lord Mahavira, and historic birthplace of Guru Gobind Singh Ji at Patna Sahib.',
    famousTemples: [
      {
        name: 'Vishnupad Temple',
        city: 'Gaya',
        note: 'Ancient basalt temple beside the Falgu River revered across India for ancestral rites.',
      },
      {
        name: 'Takht Sri Patna Sahib & Mundeshwari Devi',
        city: 'Patna & Kaimur',
        note: 'One of Sikhism’s five sacred Takhts and one of India’s oldest surviving stone temples.',
      },
    ],
    localCulture:
      'Madhubani (Mithila) natural-pigment wall paintings, Chhath Puja sun-offering devotion along riverbanks, and gentle monastic silence across Bodh Gaya gardens.',
    popularFoods: [
      {
        dish: 'Litti Chokha',
        note: 'Roasted spiced sattu-stuffed wheat spheres paired with smoky brinjal-tomato-potato mash and ghee.',
      },
      {
        dish: 'Silao Khaja & Gaya Tilkut',
        note: 'Flaky 52-layer festive sweet from Rajgir–Silao and crisp sesame-jaggery discs from Gaya.',
      },
      {
        dish: 'Sattu Paratha & Thekua',
        note: 'Wholesome roasted-gram flatbreads beloved across highway trips from Ranchi.',
      },
    ],
    recommendedExperiences: [
      'Private AC Innova/Dzire weekend circuit from Ranchi covering Bodh Gaya, Rajgir, and Nalanda',
      'Sunrise cable-car ride to Rajgir’s hilltop Vishwa Shanti Stupa',
      'Respectful coordination of Gaya Vishnupad family pilgrimage logistics',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Cool autumn and winter days suit outdoor Nalanda ruins and Bodh Gaya courtyard meditation. Pitrapaksha in September–October draws peak pilgrimage crowds.',
    },
    accommodationInfo:
      'Arranged as a custom private tour departing Ranchi (`Apni Pasand Ka India Tour`) with illustrative Bodh Gaya international guest hotels or family lodges.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
];

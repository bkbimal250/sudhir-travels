import { TOUR_ASSETS } from '@/data/tours/media';
import type { DestinationGuide } from '@/types/travel';

export const NORTHEAST_INDIA_DESTINATIONS: DestinationGuide[] = [
  {
    id: 'dest-sikkim',
    slug: 'sikkim',
    name: 'Sikkim',
    hindiName: 'सिक्किम (कंचनजंघा की गोद)',
    entityType: 'State',
    capitalCity: 'Gangtok',
    macroZone: 'Northeast India',
    headline: 'Tsomgo Glacial Lake, Gangtok Monasteries & Yumthang Flower Valleys',
    heroImage: TOUR_ASSETS.darjeelingHills,
    heroImageAlt: 'Eastern Himalayan mountain slopes beneath snow peaks in Sikkim',
    introduction:
      'India’s cleanest organic mountain state rises from emerald Teesta river gorges through fluttering Buddhist prayer flags in Gangtok, Lachung’s alpine rhododendron valleys, sacred Gurudongmar and Tsomgo glacial lakes, and quiet Pelling views facing Kanchenjunga.',
    hindiOverview:
      'गंगटोक, त्सोमगो झील, नाथू ला, रूमटेक मठ और पेलिंग के शांत हिमालयी दृश्य सिक्किम को पूर्वोत्तर का स्वच्छ एवं सुंदर पर्वतीय प्रदेश बनाते हैं।',
    majorAttractions: [
      {
        name: 'Tsomgo (Changu) Lake & Baba Harbhajan Mandir',
        location: 'East Sikkim (12,310 ft)',
        summary: 'Glacial high-altitude mirror lake ringed by snow-dusted yak slopes along permit roads.',
      },
      {
        name: 'Rumtek Monastery & MG Marg Promenade',
        location: 'Gangtok',
        summary: 'Golden-roofed Buddhist seat overlooking terraced valleys alongside Gangtok’s car-free boulevard.',
      },
      {
        name: 'Pelling Skywalk & Yumthang Valley',
        location: 'West & North Sikkim',
        summary: 'Glass skywalk beside Chenrezig statue and seasonal spring blooms along Lachung Chu.',
      },
    ],
    historicalSignificance:
      'Preserving seventeenth-century Chogyal heritage from Yuksom’s stone coronation throne, ancient Pemayangtse monastery murals, and revered monastic lineages.',
    famousTemples: [
      {
        name: 'Pemayangtse & Enchey Monasteries',
        city: 'Pelling & Gangtok',
        note: 'Centuries-old Nyingma Buddhist sanctuaries painted with intricate wooden carvings.',
      },
      {
        name: 'Siddheshwar Dham (Char Dham Replica) & Kirateshwar',
        city: 'Namchi & Legship',
        note: 'Hilltop Solophok sanctuary uniting replicas of India’s Char Dham and twelve Jyotirlingas.',
      },
    ],
    localCulture:
      'Lepcha, Bhutia, and Sikkimese Nepali communities uphold spotless plastic-free civic manners, vibrant Pang Lhabsol festivals, and hand-woven bamboo crafts.',
    popularFoods: [
      {
        dish: 'Gundruk, Kinema & Steamed Vegetable Momos',
        note: 'Fermented mountain greens, warm soybean curry, and pillowy highland dumplings.',
      },
      {
        dish: 'Phagshapa-Style Pork or Veg Thukpa & Chhurpi Soup',
        note: 'Warm mountain noodle bowls spiced with Dalle Khursani chillies and aged yak cheese.',
      },
    ],
    recommendedExperiences: [
      'Early morning Gangtok departure for permit-regulated Tsomgo Lake and yak lakeside photos',
      'Afternoon pedestrian stroll and handicraft browsing along Gangtok MG Marg',
      'Pairing Gangtok seamlessly with Darjeeling across NJP / Bagdogra rail-flight arrivals from Ranchi',
    ],
    seasonalGuidance: {
      bestMonths: 'March – May & October – December',
      summary:
        'Spring blankets Lachung in rhododendrons while crisp autumn brings unobstructed views of Mount Kanchenjunga; valid Indian photo IDs are required for Protected Area Permits.',
    },
    accommodationInfo:
      'Illustrative Gangtok ridge hotels and cozy Pelling mountain lodges are proposed with NJP/Bagdogra transfer coordination, subject to permit confirmation.',
    linkedTourSlugs: ['darjeeling-gangtok'],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-assam',
    slug: 'assam',
    name: 'Assam',
    hindiName: 'असम (ब्रह्मपुत्र एवं काज़ीरंगा)',
    entityType: 'State',
    capitalCity: 'Dispur (Guwahati)',
    macroZone: 'Northeast India',
    headline: 'Kaziranga One-Horned Rhinos, Maa Kamakhya Shaktipeeth & Majuli Island',
    heroImage: TOUR_ASSETS.corbettWildlife,
    heroImageAlt: 'Tall grassland floodplains and wildlife territory of Kaziranga Assam',
    introduction:
      'Cradled along the vast Brahmaputra River, Assam blends one of India’s paramount Shaktipeeth pilgrimages at Nilachal Hill with the UNESCO elephant-grass plains of Kaziranga, serene Vaishnavite monasteries on Majuli island, and rolling heritage tea estates.',
    hindiOverview:
      'गुवाहाटी का माँ कामाख्या शक्तिपीठ, काज़ीरंगा राष्ट्रीय उद्यान के एक सींग वाले गैंडे और माजुली द्वीप असम की आध्यात्मिक व प्राकृतिक धरोहर हैं।',
    majorAttractions: [
      {
        name: 'Kaziranga National Park',
        location: 'Golaghat – Nagaon Belt',
        summary: 'UNESCO tall-grass savannah harbouring the world’s largest population of Indian one-horned rhinoceros.',
      },
      {
        name: 'Majuli River Island & Umananda Peacock Island',
        location: 'Brahmaputra Channel',
        summary: 'Cultural cradle of Neo-Vaishnavite Satra monasteries, mask-making, and calm ferry crossings.',
      },
      {
        name: 'Jorhat Heritage Tea Bungalows & Sivasagar Tanks',
        location: 'Upper Assam',
        summary: 'Centuries-old Ahom stone amphitheatre Rang Ghar beside lush emerald tea gardens.',
      },
    ],
    historicalSignificance:
      'Ancient Kamarupa kingdoms and six centuries of the Ahom dynasty built magnificent brick pavilions at Sivasagar while Srimanta Sankardev enriched Assam’s Bhakti Satra literature.',
    famousTemples: [
      {
        name: 'Maa Kamakhya Temple',
        city: 'Nilachal Hill, Guwahati',
        note: 'Ancient hilltop Shaktipeeth overlooking the wide Brahmaputra River.',
      },
      {
        name: 'Basistha Ashram & Navagraha Temple',
        city: 'Guwahati',
        note: 'Serene hillside stream sanctuary and historic celestial shrine.',
      },
    ],
    localCulture:
      'Golden Muga and Eri silk handlooms, joyful springtime Rongali Bihu folk rhythms, and hand-woven white-and-red Gamosa greetings honour every guest.',
    popularFoods: [
      {
        dish: 'Assamese Jolpan & Masor Tenga / Veg Khar',
        note: 'Traditional flattened-rice breakfast with curd and jaggery, alongside alkaline banana-stem curry.',
      },
      {
        dish: 'Pitha & Black-Pepper Assam Tea',
        note: 'Steamed sweet coconut rice cakes served alongside robust malty morning Assam brew.',
      },
    ],
    recommendedExperiences: [
      'Dawn Kaziranga Central or Western Range open-jeep safari (subject to November–April park season)',
      'Morning Maa Kamakhya darshan scheduled peacefully before ascending Shillong hills',
      'Sunset Brahmaputra river cruise viewing Saraighat horizons',
    ],
    seasonalGuidance: {
      bestMonths: 'November – April',
      summary:
        'Kaziranga safari ranges open strictly from November to April; monsoon Brahmaputra swells close wildlife parks from May/June until autumn.',
    },
    accommodationInfo:
      'Illustrative Guwahati city stays and Kaziranga jungle eco-lodges near Kohora Gate are planned alongside Meghalaya hill transfers.',
    linkedTourSlugs: ['assam-meghalaya-discovery'],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-meghalaya',
    slug: 'meghalaya',
    name: 'Meghalaya',
    hindiName: 'मेघालय (बादलों का निवास)',
    entityType: 'State',
    capitalCity: 'Shillong',
    macroZone: 'Northeast India',
    headline: 'Crystal Dawki River, Living Root Bridges & Cherrapunji Waterfalls',
    heroImage: TOUR_ASSETS.meghalayaRiver,
    heroImageAlt: 'Translucent emerald Umngot river and misty wooded cliffs in Dawki Meghalaya',
    introduction:
      'Meghalaya’s rolling Khasi and Jaintia highlands reward travellers with glass-clear emerald rivers in Dawki, multi-tiered limestone waterfalls around Sohra (Cherrapunji), spotless village alleys at Mawlynnong, and centuries-old Ficus living root bridges.',
    hindiOverview:
      'शिलॉन्ग की वादियाँ, चेरापूंजी के झरने, डॉकी की पारदर्शी उमंगोट नदी और जीवित जड़ पुल मेघालय को प्रकृति प्रेमियों का स्वर्ग बनाते हैं।',
    majorAttractions: [
      {
        name: 'Umngot River Boating & Mawlynnong Village',
        location: 'Dawki & East Khasi Hills',
        summary: 'Transparent emerald river channel where wooden boats appear to float in mid-air.',
      },
      {
        name: 'Nohkalikai Falls, Seven Sisters & Mawsmai Caves',
        location: 'Sohra (Cherrapunji)',
        summary: 'Dramatic plateau plunge waterfalls and easily accessible illuminated limestone caverns.',
      },
      {
        name: 'Umiam Lake, Elephant Falls & Mawphlang Sacred Grove',
        location: 'Shillong',
        summary: 'Pine-bordered turquoise reservoir and preserved ancient Khasi oak biodiversity.',
      },
    ],
    historicalSignificance:
      'Guardianship of ancient Khasi, Jaintia, and Garo matrilineal communities who engineered living Ficus rubber-tree bridges across monsoon gorges generations before modern steel.',
    famousTemples: [
      {
        name: 'Nartiang Durga Mandir & Shillong Peak Sanctuaries',
        city: 'Jaintia & Khasi Hills',
        note: 'Ancient monoliths and traditional hillside heritage sites woven with Khasi folklore.',
      },
    ],
    localCulture:
      'Warm Khasi, Jaintia, and Garo hospitality, traditional Shad Suk Mynsiem springtime dances, vibrant Shillong acoustic music culture, and community-led village cleanliness.',
    popularFoods: [
      {
        dish: 'Jadoh & Dohneiiong (or Khasi Veg Pulao Variants)',
        note: 'Fragrant red hill rice cooked slowly with ginger and turmeric, paired with local greens.',
      },
      {
        dish: 'Tungrymbai & Sohra Mandarin Honey',
        note: 'Spiced fermented soybean paste and raw Khasi wildflower plateau honey.',
      },
    ],
    recommendedExperiences: [
      'Morning country boat glide across Dawki Umngot waters (clearest October to April)',
      'Scenic walk across Riwai Single-Decker Living Root Bridge suitable for most families',
      'Afternoon viewpoint stop above Umiam Lake en route from Guwahati',
    ],
    seasonalGuidance: {
      bestMonths: 'October – May',
      summary:
        'Post-monsoon winter turns Dawki glass-clear and skies bright; monsoon months (June–September) create roaring Cherrapunji waterfalls under thick mist.',
    },
    accommodationInfo:
      'Illustrative Shillong boutique hotels and Cherrapunji cliffside cottages are paired with Guwahati airport/station transfers.',
    linkedTourSlugs: ['assam-meghalaya-discovery'],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-arunachal-pradesh',
    slug: 'arunachal-pradesh',
    name: 'Arunachal Pradesh',
    hindiName: 'अरुणाचल प्रदेश (उगते सूर्य की भूमि)',
    entityType: 'State',
    capitalCity: 'Itanagar',
    macroZone: 'Northeast India',
    headline: 'Tawang Monastery, Sela High-Altitude Pass & Ziro Pine Valleys',
    heroImage: TOUR_ASSETS.ladakhMonastery,
    heroImageAlt: 'High mountain Buddhist monastery beneath sunlit alpine peaks in Arunachal Pradesh',
    introduction:
      'India’s easternmost frontier welcomes sunrise over lush Kameng and Subansiri river valleys, leading travellers up past frozen alpine lakes at Sela Pass to India’s largest Buddhist monastery in Tawang and terraced pine villages in Ziro.',
    hindiOverview:
      'तवांग का विशाल बौद्ध मठ, सेला दर्रा, बोमडिला और ज़ीरो घाटी भारत के सबसे शांत और भव्य सीमांत पर्वतीय अनुभव प्रदान करते हैं।',
    majorAttractions: [
      {
        name: 'Tawang Monastery & Bum La / Madhuri Lake',
        location: 'Tawang District',
        summary: '400-year-old hilltop Gelugpa gompa housing towering golden Buddha shrines.',
      },
      {
        name: 'Sela Pass & Jaswant Garh Memorial',
        location: 'West Kameng (13,700 ft)',
        summary: 'Prayer-flag gateway cradling emerald Sela Lake between snow ridges.',
      },
      {
        name: 'Ziro Pine Valley & Dirang Hot Springs',
        location: 'Lower Subansiri & Dirang',
        summary: 'Apatani paddy terraces, kiwi orchards, and soothing Sangti valley drives.',
      },
    ],
    historicalSignificance:
      'Crossroads of Monpa Buddhist heritage founded by Merak Lama Lodre Gyatso in 1681 and poignant modern Indian frontier history around Jaswant Garh and Nuranang Falls.',
    famousTemples: [
      {
        name: 'Tawang Galden Namgyal Lhatse Monastery',
        city: 'Tawang',
        note: 'Second-largest monastery in Asia featuring an ancient museum library and assembly hall.',
      },
      {
        name: 'Bomdila & Urgelling Monasteries',
        city: 'Bomdila & Tawang',
        note: 'Peaceful monastic prayer halls surrounded by mountain mist.',
      },
    ],
    localCulture:
      'Distinct Monpa, Apatani, Nyishi, and Adi traditions shine through intricate bamboo hats, woven geometric shawls, and Losar winter celebrations.',
    popularFoods: [
      {
        dish: 'Zan Millet Porridge & Thukpa',
        note: 'Warm Monpa millet and boiled spinach dishes tempered with yak-butter cheese.',
      },
      {
        dish: 'Apatani Bamboo-Shoots & Organic Kiwi Jam',
        note: 'Highland valley harvests from Dirang and Ziro homesteads.',
      },
    ],
    recommendedExperiences: [
      'Custom Guwahati–Bhalukpong–Dirang–Tawang multi-day SUV circuit with ILP permit guidance',
      'Mandatory Inner Line Permit (ILP) assistance arranged cleanly before travel dates',
      'Early morning butter-lamp attendance with monks in Tawang Monastery',
    ],
    seasonalGuidance: {
      bestMonths: 'March – June & October – November',
      summary:
        'Spring rhododendrons and clear autumn mountain light offer smooth travel across Sela Pass; Indian travellers must obtain valid Inner Line Permits (ILP) beforehand.',
    },
    accommodationInfo:
      'Arranged strictly via custom tour enquiry (`Apni Pasand Ka India Tour`) with illustrative Dirang river lodges, Bomdila inns, and Tawang mountain hotels.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-nagaland',
    slug: 'nagaland',
    name: 'Nagaland',
    hindiName: 'नागालैंड',
    entityType: 'State',
    capitalCity: 'Kohima',
    macroZone: 'Northeast India',
    headline: 'Dzukou Bamboo Valley, Khonoma Green Village & Kohima War Memorial',
    heroImage: TOUR_ASSETS.meghalayaRiver,
    heroImageAlt: 'Lush mist-veiled green mountain valley across India’s Northeast hills',
    introduction:
      'Set along emerald Patkai mountain ridges bordering Myanmar, Nagaland is celebrated for Asia’s first green conservation village at Khonoma, rolling emerald Dzukou Valley ridges, heartfelt hospitality, and December’s Hornbill cultural gathering.',
    hindiOverview:
      'कोहिमा, खोनोमा ग्रीन विलेज, ज़ुकोऊ घाटी और प्रसिद्ध हॉर्नबिल सांस्कृतिक उत्सव नागालैंड की अद्वितीय पहचान हैं।',
    majorAttractions: [
      {
        name: 'Khonoma Village & Kisama Heritage Village',
        location: 'Kohima District',
        summary: 'Alder-terraced green conservation village paired with traditional tribal morung pavilions.',
      },
      {
        name: 'Dzukou Valley Ridge',
        location: 'Kohima – Manipur Border',
        summary: 'Rolling bamboo slopes bursting with seasonal wildflowers and quiet valley streams.',
      },
      {
        name: 'Kohima War Cemetery',
        location: 'Kohima',
        summary: 'Terraced garden memorial honouring Garrison Hill bravery amid calm hillside roses.',
      },
    ],
    historicalSignificance:
      'Guarded by sixteen indigenous warrior-artisan communities alongside historic Second World War Garrison Hill heritage and stone megalith villages.',
    famousTemples: [
      {
        name: 'Dimapur Kachari Ruins & Kohima Cathedral',
        city: 'Dimapur & Kohima',
        note: 'Ancient sandstone mushroom pillars of Kachari kingdoms alongside hillside Aradura Cathedral.',
      },
    ],
    localCulture:
      'Vibrant handloom shawls encoding village motifs, polyphonic folk choirs, traditional woodcarving, and December’s ten-day Hornbill cultural showcase.',
    popularFoods: [
      {
        dish: 'Galho Rice Stew & Bamboo Shoot Greens',
        note: 'Comforting Naga rice-and-vegetable porridge seasoned with local herbs.',
      },
      {
        dish: 'Axone (Fermented Soybean) & Anishi Dishes',
        note: 'Distinctive smoky heirloom hill flavours served beside boiled seasonal vegetables.',
      },
    ],
    recommendedExperiences: [
      'Guided heritage walk through Khonoma’s terraced alder fields and village gates',
      'Coordinated ILP permit planning and Dimapur airport / rail pick-up into Kohima',
      'Attending December’s Hornbill Festival in Kisama with advance stay reservation',
    ],
    seasonalGuidance: {
      bestMonths: 'October – May',
      summary:
        'Cool dry autumn and December festival season bring bright mountain skies; Indian citizens require valid Inner Line Permits (ILP) prior to Dimapur exit.',
    },
    accommodationInfo:
      'Planned through custom domestic enquiry (`Apni Pasand Ka India Tour`) pairing Kohima boutique hotels with Khonoma heritage homestays.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-manipur',
    slug: 'manipur',
    name: 'Manipur',
    hindiName: 'मणिपुर (भारत का रत्न)',
    entityType: 'State',
    capitalCity: 'Imphal',
    macroZone: 'Northeast India',
    headline: 'Loktak Floating Phumdis, Keibul Lamjao National Park & Kangla Fort',
    heroImage: TOUR_ASSETS.keralaBackwaters,
    heroImageAlt: 'Calm sunlit freshwater wetlands with green floating islands in India',
    introduction:
      'Ringed by nine gentle green mountain ranges around an oval central valley, Manipur enchants visitors with Loktak Lake’s floating vegetation islands—home to the rare Sangai brow-antlered deer—alongside historic Kangla Fort and classical Ras Lila traditions.',
    hindiOverview:
      'लोकटक झील के तैरते हुए फुमडी द्वीप, केयबुल लामजाओ राष्ट्रीय उद्यान, कांगला क़िला और ईमा कैथेल महिला बाज़ार मणिपुर के प्रमुख आकर्षण हैं।',
    majorAttractions: [
      {
        name: 'Loktak Lake & Keibul Lamjao National Park',
        location: 'Bishnupur District',
        summary: 'Largest freshwater lake in Northeast India hosting the world’s only floating wildlife sanctuary.',
      },
      {
        name: 'Kangla Fort & Ima Keithel (Mothers’ Market)',
        location: 'Imphal',
        summary: 'Ancient riverside Meitei palace grounds alongside Asia’s famed market run entirely by women.',
      },
      {
        name: 'INA Memorial Museum',
        location: 'Moirang',
        summary: 'Moving historical gallery commemorating Subhas Chandra Bose’s Tricolour hoisting.',
      },
    ],
    historicalSignificance:
      'Seat of ancient Kangla civilization for two millennia, cradle of classical Manipuri dance and modern polo (Sagol Kangjei), and historic Second World War turning point at Moirang.',
    famousTemples: [
      {
        name: 'Shree Govindajee Temple',
        city: 'Imphal',
        note: 'Golden-domed Vaishnava courtyard sanctuary adjacent to Kangla palace grounds.',
      },
    ],
    localCulture:
      'Classical Manipuri Ras Lila silk costumes, Kouna water-reed mat weaving, exquisite Phanek handlooms, and graceful Pung Cholom drum dances.',
    popularFoods: [
      {
        dish: 'Eromba & Kangshoi',
        note: 'Steamed seasonal valley vegetables mashed lightly with herbs and black-rice Chak-hao kheer.',
      },
      {
        dish: 'Chak-hao Black Rice Kheer & Singju',
        note: 'Fragrant violet-black glutinous rice pudding and crunchy lotus-stem salad.',
      },
    ],
    recommendedExperiences: [
      'Dawn view from Sendra Hillock overlooking golden Loktak floating rings',
      'Walking Ima Keithel women-run handloom and flower stalls in central Imphal',
      'Guided visit to historic Moirang INA Museum along the lakeside drive',
    ],
    seasonalGuidance: {
      bestMonths: 'October – April',
      summary:
        'Crisp winter skies illuminate Loktak waters and coincide with November’s Sangai Festival; verify current road and permit advisories with our Ranchi desk beforehand.',
    },
    accommodationInfo:
      'Arranged cleanly as a custom Imphal fly-in domestic itinerary (`Apni Pasand Ka India Tour`) with vetted central city and Sendra lake-view stays.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-mizoram',
    slug: 'mizoram',
    name: 'Mizoram',
    hindiName: 'मिज़ोरम',
    entityType: 'State',
    capitalCity: 'Aizawl',
    macroZone: 'Northeast India',
    headline: 'Aizawl Ridge Skyline, Reiek Heritage Village & Vantawng Waterfalls',
    heroImage: TOUR_ASSETS.meghalayaRiver,
    heroImageAlt: 'Wooded mountain ridges and cascading cliff waterfall in Mizoram',
    introduction:
      'Perched dramatically atop steep green bamboo-clad ridges, Mizoram offers serene highland horizons from Aizawl’s hillside streets to Reiek Tlang cliff views, cascading Vantawng Falls, and the quiet spirit of Tlawmngaihna—selfless community hospitality.',
    hindiOverview:
      'आइज़ोल की पहाड़ी गलियाँ, रीएक हेरिटेज विलेज और वांतावांग जलप्रपात मिज़ोरम की शांत पर्वतीय संस्कृति को दर्शाते हैं।',
    majorAttractions: [
      {
        name: 'Reiek Tlang & Heritage Village',
        location: 'Mamit – Aizawl Corridor',
        summary: 'Misty mountain ridge overlook paired with restored traditional Mizo hillside houses.',
      },
      {
        name: 'Vantawng Falls & Thenzawl Valley',
        location: 'Serchhip District',
        summary: 'Mizoram’s tallest twin-tier jungle plunge waterfall surrounded by dense bamboo woods.',
      },
      {
        name: 'Phawngpui (Blue Mountain) & Tam Dil Lake',
        location: 'Lawngtlai & Saitual',
        summary: 'Lush orchid hillsides and serene forest-bordered mirror lake retreats.',
      },
    ],
    historicalSignificance:
      'Guided by rich Mizo oral heritage, traditional Zawlbuk youth brotherhood halls, and peaceful mountain conservation villages.',
    famousTemples: [
      {
        name: 'Solomon’s Temple & KV Paradise',
        city: 'Chawlhhmun, Aizawl',
        note: 'Spacious white stone hilltop sanctuary and scenic mountain monument gardens overlooking Aizawl.',
      },
    ],
    localCulture:
      'Graceful Cheraw bamboo dance steps, colourful hand-woven Puanchei shawls, spotless traffic-lane discipline in Aizawl, and acoustic evening singing.',
    popularFoods: [
      {
        dish: 'Bai & Mizo Sawhchiar (Veg / Local Stew)',
        note: 'Nutritious steamed seasonal greens simmered with bamboo shoots and aromatic forest herbs.',
      },
      {
        dish: 'Vawksa / Vegetable Chhum & Fresh Banana-Blossom Salad',
        note: 'Clean light mountain cooking celebrating garden produce.',
      },
    ],
    recommendedExperiences: [
      'Early afternoon drive from Aizawl out to Reiek ridge overlooking sunlit cloud valleys',
      'Watching traditional Puan cloth weaving inside quiet Thenzawl cooperatives',
      'Smooth ILP permit & Lengpui airport pickup arranged prior to arrival',
    ],
    seasonalGuidance: {
      bestMonths: 'October – April',
      summary:
        'Dry cool days showcase vast mountain valleys cleanly; March hosts joyful Chapchar Kut spring celebrations. Indian nationals require an Inner Line Permit (ILP).',
    },
    accommodationInfo:
      'Custom planned (`Apni Pasand Ka India Tour`) featuring clean Aizawl ridge hotels and Reiek tourist resort cottages.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
  {
    id: 'dest-tripura',
    slug: 'tripura',
    name: 'Tripura',
    hindiName: 'त्रिपुरा',
    entityType: 'State',
    capitalCity: 'Agartala',
    macroZone: 'Northeast India',
    headline: 'Neermahal Lake Palace, Unakoti Rock Carvings & Maa Tripurasundari',
    heroImage: TOUR_ASSETS.udaipurLake,
    heroImageAlt: 'White heritage palace reflected softly in tranquil calm Indian lake waters',
    introduction:
      'Tucked quietly along eastern river valleys, Tripura surprises travellers with India’s easternmost lake palace at Neermahal, colossal rock-cut Shaivite bas-reliefs hidden in the bamboo hills of Unakoti, and the revered Maa Tripurasundari Shaktipeeth.',
    hindiOverview:
      'अगरतला का उज्जयंत महल, रुद्रसागर झील में स्थित नीरमहल, माता त्रिपुरसुंदरी शक्तिपीठ और उनाकोटी के विशाल शैल चित्र त्रिपुरा की अनुपम धरोहर हैं।',
    majorAttractions: [
      {
        name: 'Neermahal Water Palace',
        location: 'Rudrasagar Lake (Melaghar)',
        summary: 'Ivory-and-sandstone summer palace floating serenely at the centre of Rudrasagar waters.',
      },
      {
        name: 'Unakoti Rock-Cut Heritage Hills',
        location: 'Unakoti District',
        summary: 'Dramatic cliffside stone bas-reliefs and ancient monolithic carvings rising beside forest streams.',
      },
      {
        name: 'Ujjayanta Palace & Sepahijala Sanctuary',
        location: 'Agartala Corridor',
        summary: 'Neoclassical former Manikya royal palace housing Northeast India’s finest state museum.',
      },
    ],
    historicalSignificance:
      'Ruled continuously by the Manikya dynasty across centuries celebrated by Rabindranath Tagore’s royal visits and ancient Unakoti sculptural traditions.',
    famousTemples: [
      {
        name: 'Maa Tripurasundari Temple (Matabari)',
        city: 'Udaipur (Gomati District)',
        note: 'One of the fifty-one Shaktipeeths beside sacred Kalyan Sagar lake teeming with gentle turtles.',
      },
      {
        name: 'Chaturdasha Devata (Fourteen Gods) Mandir',
        city: 'Old Agartala',
        note: 'Historic sanctuary hosting summer Kharchi Puja pilgrims.',
      },
    ],
    localCulture:
      'Fine hand-woven Risa and Pachra textiles, bamboo-cane architectural crafts, graceful Hojagiri balancing dances, and deep Bengali–Tripuri cultural harmony.',
    popularFoods: [
      {
        dish: 'Mui Borok & Chakhwi',
        note: 'Traditional oil-free bamboo-shoot and seasonal leafy curries served with fragrant local rice.',
      },
      {
        dish: 'Matabari Peda & Queen Pineapple',
        note: 'Warm milk-fudge temple prasad and famously sweet GI-tagged Tripura Queen pineapples.',
      },
    ],
    recommendedExperiences: [
      'Morning boat ride out to Neermahal Palace rooms followed by Matabari Temple darshan',
      'Full-day northern excursion to explore Unakoti’s colossal stone reliefs',
      'Combining Agartala cleanly on a flight loop from Kolkata or Guwahati',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Mild winter mornings make Unakoti stair climbs and Rudrasagar lakeside walks pleasant before spring rains arrive.',
    },
    accommodationInfo:
      'Arranged under custom domestic planning (`Apni Pasand Ka India Tour`) with illustrative Agartala central hotels and Udaipur heritage stopovers.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'Jharkhand & East',
  },
];

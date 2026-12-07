import { TOUR_ASSETS } from '@/data/tours/media';
import type { DestinationGuide } from '@/types/travel';

export const NORTH_INDIA_DESTINATIONS: DestinationGuide[] = [
  {
    id: 'dest-uttarakhand',
    slug: 'uttarakhand',
    name: 'Uttarakhand',
    hindiName: 'उत्तराखण्ड (देवभूमि)',
    entityType: 'State',
    capitalCity: 'Dehradun',
    macroZone: 'North India',
    headline: 'Himalayan Char Dham Sanctuaries, Ganga Ghats & Garhwal Valleys',
    heroImage: TOUR_ASSETS.varanasiGhats,
    heroImageAlt: 'Sacred Himalayan Ganga riverfront ghats and evening prayer lamps in Uttarakhand',
    introduction:
      'Known across India as Devbhoomi, Uttarakhand unites high-altitude Garhwal pilgrimage shrines with the serene riverside towns of Haridwar and Rishikesh, cool oak ridges in Mussoorie and Nainital, and forested wildlife foothills. Travellers from Ranchi frequently begin Uttarakhand journeys by overnight rail or flight to Delhi, Dehradun, or Haridwar.',
    hindiOverview:
      'देवभूमि उत्तराखण्ड चारधाम यात्रा (यमुनोत्री, गंगोत्री, केदारनाथ, बद्रीनाथ) तथा हरिद्वार-ऋषिकेश की पावन गंगा आरती के लिए पूरे भारत में प्रसिद्ध है।',
    majorAttractions: [
      {
        name: 'Har Ki Pauri & Chandi Devi',
        location: 'Haridwar',
        summary: 'Historic Ganga canal ghats hosting the dusk Aarti and hilltop ropeway shrines.',
      },
      {
        name: 'Laxman Jhula, Parmarth Niketan & Triveni Ghat',
        location: 'Rishikesh',
        summary: 'Suspension footbridges, riverside ashrams, and evening kirtan along clear mountain currents.',
      },
      {
        name: 'Naini Lake, Tiffin Top & Mussoorie Mall Ridge',
        location: 'Kumaon & Garhwal Hills',
        summary: 'Forested lake towns offering cedar walks, Himalayan panoramas, and family boating.',
      },
    ],
    historicalSignificance:
      'Historically guarded by the Katyuri, Chand, and Garhwal Panwar kingdoms, Uttarakhand served for millennia as the northern pilgrimage artery of Adi Shankaracharya, who established key monastic traditions at Joshimath and Badrinath.',
    famousTemples: [
      {
        name: 'Shri Kedarnath Jyotirlinga & Shri Badrinath Dham',
        city: 'Rudraprayag & Chamoli',
        note: 'Two paramount Himalayan shrines open from Akshaya Tritiya season through autumn.',
      },
      {
        name: 'Gangotri & Yamunotri Shrines',
        city: 'Uttarkashi',
        note: 'Traditional sources of the sacred Ganga and Yamuna rivers in Garhwal.',
      },
      {
        name: 'Neelkanth Mahadev & Jageshwar Dham',
        city: 'Pauri & Almora',
        note: 'Ancient stone temple clusters framed by deodar cedar groves.',
      },
    ],
    localCulture:
      'Garhwali and Kumaoni hospitality shines through folk melodies, brass temple instruments, Aipan geometric floor motifs, and hand-woven woollen pichhoras and shawls worn during mountain festivals.',
    popularFoods: [
      {
        dish: 'Kafuli & Chainsoo',
        note: 'Slow-cooked Garhwali spinach and roasted black gram curries served hot with steamed rice.',
      },
      {
        dish: 'Aloo Ke Gutke & Bhang Ki Chutney',
        note: 'Kumaoni spiced hill potatoes tossed with dry red chillies and tempered mountain herbs.',
      },
      {
        dish: 'Bal Mithai',
        note: 'Roasted khoya fudge coated with white sugar pearls, a signature Almora sweet.',
      },
    ],
    recommendedExperiences: [
      'Witnessing evening Ganga Aarti at Har Ki Pauri in Haridwar and Triveni Ghat in Rishikesh',
      'Senior-paced Garhwal valley drives halting at Devprayag confluence',
      'Sunrise mountain walks across Nainital lakefront or Mussoorie Camel Back Road',
    ],
    seasonalGuidance: {
      bestMonths: 'May – June & September – November (Char Dham); March – June & Oct – Dec (Haridwar/Hills)',
      summary:
        'Char Dham shrine portals open around late April or May and close near Bhai Dooj. Monsoon (July–August) can trigger Garhwal landslide delays; warm woollens are vital even in May.',
    },
    accommodationInfo:
      'Illustrative stay tiers span clean pilgrimage guest houses near Haridwar ghats and mountain lodges in Guptkashi, Joshimath, Nainital, and Mussoorie. Final hotels are assigned in writing upon seasonal availability.',
    linkedTourSlugs: ['char-dham-yatra', 'rishikesh-haridwar'],
    defaultEnquiryRegion: 'North & Himalayas',
  },
  {
    id: 'dest-uttar-pradesh',
    slug: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    hindiName: 'उत्तर प्रदेश',
    entityType: 'State',
    capitalCity: 'Lucknow',
    macroZone: 'North India',
    headline: 'Kashi Vishwanath, Ayodhya Dham, Prayagraj Sangam & Agra Heritage',
    heroImage: TOUR_ASSETS.varanasiGhats,
    heroImageAlt: 'Morning boats and sandstone ghats of Varanasi along the Ganga River',
    introduction:
      'Heartland of northern Indian spirituality and imperial architecture, Uttar Pradesh connects Jharkhand travellers by direct overnight rail to Varanasi, Ayodhya, Prayagraj, and Agra. Few states hold such a dense tapestry of sacred river confluences, Buddhist sanctuaries, and Mughal stone masterpieces.',
    hindiOverview:
      'काशी विश्वनाथ, अयोध्या राम मंदिर, प्रयागराज त्रिवेणी संगम तथा आगरा के ताजमहल से सजा उत्तर प्रदेश आस्था और इतिहास का प्रमुख केंद्र है।',
    majorAttractions: [
      {
        name: 'Dashashwamedh Ghat & Sarnath Stupa',
        location: 'Varanasi District',
        summary: 'Dawn boat rides past 84 river ghats paired with the deer park where Buddha taught his first sermon.',
      },
      {
        name: 'Triveni Sangam',
        location: 'Prayagraj',
        summary: 'Sacred confluence of the Ganga, Yamuna, and mythical Saraswati rivers.',
      },
      {
        name: 'Taj Mahal, Agra Fort & Fatehpur Sikri',
        location: 'Agra District',
        summary: 'UNESCO white marble mausoleum and red sandstone Mughal courtyards along the Yamuna.',
      },
    ],
    historicalSignificance:
      'Home to ancient Kosala and Kashi janapadas, Mauryan pillars at Sarnath, the Mughal capitals of Agra and Fatehpur Sikri, and the Nawabi literary heritage of Lucknow’s Imambaras.',
    famousTemples: [
      {
        name: 'Shri Kashi Vishwanath Corridor',
        city: 'Varanasi',
        note: 'One of the twelve Jyotirlingas standing beside the Manikarnika riverfront.',
      },
      {
        name: 'Shri Ram Janmabhoomi Mandir & Hanuman Garhi',
        city: 'Ayodhya',
        note: 'Newly consecrated Nagara-style sandstone temple complex beside the Sarayu River.',
      },
      {
        name: 'Shri Krishna Janmabhoomi & Banke Bihari Temple',
        city: 'Mathura – Vrindavan',
        note: 'Braj pilgrimage shrines famed for devotional music and seasonal festivals.',
      },
    ],
    localCulture:
      'Banarasi silk brocade weaving, classical Hindustani shehnai and kathak lineages, Awadhi chikankari embroidery, and soulful dawn chanting at river ghats define daily life.',
    popularFoods: [
      {
        dish: 'Banarasi Kachori Sabzi & Tamatar Chaat',
        note: 'Crisp morning kachoris paired with spiced potato curry and tangy earthen-cup chaat.',
      },
      {
        dish: 'Malaiyyo & Banarasi Thandai',
        note: 'Winter dew-whipped saffron milk foam and cool almond-spiced festive drinks.',
      },
      {
        dish: 'Agra Petha & Lucknow Tunday-Style Kulcha',
        note: 'Translucent ash-gourd confections in Agra and crisp Mughlai breads in heritage quarters.',
      },
    ],
    recommendedExperiences: [
      'Early morning wooden boat ride between Assi and Manikarnika Ghats in Varanasi',
      'Evening Sarayu Aarti at Ram Ki Paidi in Ayodhya Dham',
      'Sunrise viewing of the Taj Mahal followed by Agra Fort marble pavilions',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Crisp winter mornings and pleasant afternoons make river ghats and temple queues comfortable. Summers (April–June) grow hot; Dev Deepawali in November and Ram Navami attract peak crowds.',
    },
    accommodationInfo:
      'Illustrative options include family guest houses and 3-star / 4-star hotels near Varanasi godowlia corridors, Ayodhya bypass zones, and Agra Fatehabad Road, subject to written confirmation.',
    linkedTourSlugs: ['kashi-ayodhya-prayagraj', 'delhi-agra-jaipur'],
    defaultEnquiryRegion: 'Spiritual Heartland',
  },
  {
    id: 'dest-himachal-pradesh',
    slug: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    hindiName: 'हिमाचल प्रदेश',
    entityType: 'State',
    capitalCity: 'Shimla',
    macroZone: 'North India',
    headline: 'Cedar Ridge Walks, Apple Orchards, Kullu Valleys & Alpine Passes',
    heroImage: TOUR_ASSETS.darjeelingHills,
    heroImageAlt: 'Deodar cedar ridges and cool mountain hills reminiscent of Himachal valleys',
    introduction:
      'Himachal Pradesh blends gentle colonial-era promenades in Shimla with the snow-fed Beas valleys of Kullu and Manali, monastic settlements in Dharamshala and Spiti, and ancient wooden pagodas. It remains one of Jharkhand families’ favourite summer retreats from May heat.',
    hindiOverview:
      'शिमला के देवदार वन, कुल्लू-मनाली की घाटियाँ, अटल टनल और धर्मशाला का शांत वातावरण हिमाचल को परिवारों की पसंदीदा पर्वतीय यात्रा बनाता है।',
    majorAttractions: [
      {
        name: 'The Ridge, Christ Church & Kufri Crest',
        location: 'Shimla District',
        summary: 'Pedestrian mountain promenade overlooking snow peaks alongside Kufri’s cedar viewpoints.',
      },
      {
        name: 'Solang Valley & Atal Tunnel South Portal',
        location: 'Manali – Rohtang Corridor',
        summary: 'Broad alpine meadow for scenic cable-car rides leading directly into Lahaul valley views.',
      },
      {
        name: 'Khajjiar Meadow & Dharamshala McLeod Ganj',
        location: 'Kangra & Chamba',
        summary: 'Highland saucer pastures framed by pines and serene Tibetan monastery complexes.',
      },
    ],
    historicalSignificance:
      'Once ruled by hill chieftains of Kullu, Kangra, and Chamba, Himachal preserves centuries-old Kath-Kuni timber-stone temples and became India’s historic summer hill capital along the Kalka–Shimla narrow-gauge line.',
    famousTemples: [
      {
        name: 'Hadimba Devi Wooden Pagoda',
        city: 'Manali',
        note: 'Sixteenth-century four-tiered timber shrine standing within tall Dhungri cedar woods.',
      },
      {
        name: 'Jakhu Hanuman Temple',
        city: 'Shimla',
        note: 'Peak-top sanctuary overlooking the entire Shimla amphitheatre.',
      },
      {
        name: 'Jwala Ji & Chintpurni Shaktipeeths',
        city: 'Kangra & Una',
        note: 'Revered eternal-flame and hill Devi shrines visited year-round.',
      },
    ],
    localCulture:
      'Distinctive woven Kullu woollen caps, folk Nati circle dances, wood-carved courtyard balconies, and unhurried hill hospitality define village and town markets alike.',
    popularFoods: [
      {
        dish: 'Himachali Dham & Madra',
        note: 'Traditional festive thali featuring yoghurt-slow-cooked chickpeas, rajma, and saffron rice.',
      },
      {
        dish: 'Siddu',
        note: 'Steamed stuffed wheat bread filled with spiced walnuts or lentils, paired with warm ghee.',
      },
      {
        dish: 'Fresh Orchard Apple Cider & Chana Madra',
        note: 'Autumn harvests across Kotgarh and Kullu road stalls.',
      },
    ],
    recommendedExperiences: [
      'Toy-train heritage ride along the UNESCO Kalka–Shimla railway bridges',
      'Day excursion through the engineering marvel of Atal Tunnel toward Sissu waterfall',
      'Afternoon Beas riverside stroll and Mall Road shopping in Old Manali',
    ],
    seasonalGuidance: {
      bestMonths: 'March – June & September – December',
      summary:
        'Spring and summer offer pleasant mountain relief; December–January brings winter snowfall in Kufri and Solang. July–August monsoon travel requires caution on hill highways.',
    },
    accommodationInfo:
      'Illustrative mountain stays range from Shimla ridge cottages and Manali orchard-facing hotels to Spiti homestays, confirmed by No.1 Tour & Travels per seasonal dates.',
    linkedTourSlugs: ['shimla-manali'],
    defaultEnquiryRegion: 'North & Himalayas',
  },
  {
    id: 'dest-jammu-kashmir',
    slug: 'jammu-and-kashmir',
    name: 'Jammu & Kashmir',
    hindiName: 'जम्मू एवं कश्मीर',
    entityType: 'Union Territory',
    capitalCity: 'Srinagar (Summer) / Jammu (Winter)',
    macroZone: 'North India',
    headline: 'Shikara Lakes, Mughal Gardens, Gulmarg Gondola & Vaishno Devi Shrine',
    heroImage: TOUR_ASSETS.ladakhMonastery,
    heroImageAlt: 'High Himalayan peaks and sunlit mountain valley across northern India',
    introduction:
      'From the revered Trikuta hills of Katra–Vaishno Devi in Jammu to the mirror-still waters of Dal Lake, Gulmarg’s flower and snow meadows, and Pahalgam’s Lidder Valley pines, Jammu & Kashmir blends spiritual devotion with breathtaking alpine scenery.',
    hindiOverview:
      'माँ वैष्णो देवी कटरा से लेकर श्रीनगर डल झील, गुलमर्ग गोंडोला और पहलगाम की वादियों तक जम्मू-कश्मीर अद्वितीय सौंदर्य और आस्था का संगम है।',
    majorAttractions: [
      {
        name: 'Dal Lake Shikara Ride & Mughal Gardens',
        location: 'Srinagar',
        summary: 'Cedar-carved houseboats alongside terraced Chashme Shahi, Nishat, and Shalimar gardens.',
      },
      {
        name: 'Gulmarg Phase 1 & 2 Gondola & Meadow',
        location: 'Baramulla District',
        summary: 'High-altitude cable-car ascent to Apharwat slopes overlooking Nanga Parbat horizons.',
      },
      {
        name: 'Betaab Valley, Aru & Lidder Riverbanks',
        location: 'Pahalgam',
        summary: 'Gentle pine valleys suited to family walks and mountain photography.',
      },
    ],
    historicalSignificance:
      'Shaped by ancient Kashmiri Sanskrit scholarship, Shankaracharya Hill temple traditions, Lalitaditya’s stone Martand Sun Temple, and terraced Mughal garden architecture overlooking Dal Lake.',
    famousTemples: [
      {
        name: 'Shri Mata Vaishno Devi Bhawan',
        city: 'Katra, Jammu',
        note: 'One of India’s foremost cave shrine pilgrimages nestled in the Trikuta mountains.',
      },
      {
        name: 'Shankaracharya Temple & Kheer Bhawani',
        city: 'Srinagar & Ganderbal',
        note: 'Stone hilltop Shiva shrine overlooking Dal Lake and sacred chinar-ringed spring temple.',
      },
      {
        name: 'Amarnath Cave Shrine (Seasonal)',
        city: 'Anantnag',
        note: 'Annual summer ice-lingam pilgrimage requiring official registration.',
      },
    ],
    localCulture:
      'Exquisite pashmina and sozni needlework, papier-mâché craft boxes, walnut-wood carvings, and hospitality centred around warm copper samovar teas greet visitors across the valley.',
    popularFoods: [
      {
        dish: 'Kashmiri Kahwa',
        note: 'Fragrant green tea brewed with saffron strands, cardamom, cinnamon, and crushed almonds.',
      },
      {
        dish: 'Dum Aloo & Nadru Yakhni (Vegetarian)',
        note: 'Whole baby potatoes simmered in spiced fennel gravy and lotus-stem yoghurt curry.',
      },
      {
        dish: 'Rajma Chawal of Peerah & Kaladi Kulcha',
        note: 'Iconic Jammu highway comfort food made from slow-simmered red beans and pan-seared milk cheese.',
      },
    ],
    recommendedExperiences: [
      'One night in an illustrative cedar-wood Dal Lake houseboat with sunset shikara cruise',
      'Morning walk beneath towering chinar trees in Pahalgam and Betaab Valley',
      'Guided visit to Srinagar spice bazaars for authentic Pampore saffron',
    ],
    seasonalGuidance: {
      bestMonths: 'March – June (Tulips & Meadows) · September – November (Golden Chinar Autumn) · Dec – Feb (Snow)',
      summary:
        'Each season paints Kashmir uniquely: April brings almond and tulip gardens; summer offers cool Sonamarg and Pahalgam streams; late autumn turns chinar avenues copper-gold.',
    },
    accommodationInfo:
      'Illustrative Srinagar houseboats, boulevard hotels, and cozy Pahalgam valley resorts are proposed according to family size and seasonal confirmation.',
    linkedTourSlugs: ['kashmir-paradise'],
    defaultEnquiryRegion: 'North & Himalayas',
  },
  {
    id: 'dest-ladakh',
    slug: 'ladakh',
    name: 'Ladakh',
    hindiName: 'लद्दाख़ (केंद्र शासित प्रदेश)',
    entityType: 'Union Territory',
    capitalCity: 'Leh',
    macroZone: 'North India',
    headline: 'High-Altitude Monasteries, Pangong Lake & Nubra Desert Dunes',
    heroImage: TOUR_ASSETS.ladakhMonastery,
    heroImageAlt: 'Whitewashed Buddhist monastery perched above sunlit Leh mountain valley in Ladakh',
    introduction:
      'Set above 11,000 feet between the Karakoram and Great Himalayan ranges, Ladakh rewards patient travellers with cobalt mountain lakes, whitewashed cliffside gompas, double-humped camel dunes in Nubra, and crisp star-filled night skies.',
    hindiOverview:
      'लेह, थिकसे मठ, खारदुंग ला दर्रा, नुब्रा वैली और पैंगोंग झील के साथ लद्दाख़ रोमांच और हिमालयी शांति का अनूठा संसार है।',
    majorAttractions: [
      {
        name: 'Pangong Tso & Tso Moriri',
        location: 'Changthang Plateau',
        summary: 'High-altitude brackish mountain lakes shifting from turquoise to deep cobalt across sunlit hours.',
      },
      {
        name: 'Hunder Sand Dunes & Diskit Monastery',
        location: 'Nubra Valley',
        summary: 'Silvery river desert dunes crossed via Khardung La motorable mountain pass.',
      },
      {
        name: 'Sangam Confluence, Hall of Fame & Shanti Stupa',
        location: 'Leh – Sham Valley',
        summary: 'Indus–Zanskar river confluence, Magnetic Hill optical slopes, and hillside peace stupa.',
      },
    ],
    historicalSignificance:
      'Once a vital crossroads on Central Asian trade trails under the Namgyal dynasty, Ladakh preserves centuries of Indo-Tibetan Buddhist art in Alchi, Hemis, and Leh Palace.',
    famousTemples: [
      {
        name: 'Thiksey & Hemis Monasteries',
        city: 'Leh District',
        note: 'Iconic twelve-storey hillside gompa and Ladakh’s largest monastic complex.',
      },
      {
        name: 'Diskit Maitreya Buddha & Lamayuru Gompa',
        city: 'Nubra & Sham Valley',
        note: 'Colossal valley-facing statue and moonland-cliff monastic heritage.',
      },
    ],
    localCulture:
      'Ladakhi life harmonizes Buddhist prayer flags, butter-lamp shrines, Pashmina goat herding across Changthang, and joyful summer mask-dance festivals in monastery courtyards.',
    popularFoods: [
      {
        dish: 'Thukpa & Skyu',
        note: 'Hearty hand-pulled noodle and root-vegetable soups ideal for crisp mountain evenings.',
      },
      {
        dish: 'Butter Tea (Gur Gur Chai) & Tingmo',
        note: 'Steamed fluffy spiral bread paired with salted mountain tea and roasted barley tsampa.',
      },
      {
        dish: 'Fresh Nubra Apricot Preserves',
        note: 'Sun-dried wild apricots harvested along Shyam and Shyok river orchards.',
      },
    ],
    recommendedExperiences: [
      'Mandatory 48-hour Leh acclimatization rest before crossing high mountain passes',
      'Sunrise reflections along the western shore of Pangong Tso',
      'Attending early morning monastic prayers at Thiksey Gompa',
    ],
    seasonalGuidance: {
      bestMonths: 'May – September',
      summary:
        'Summer months open mountain highways and Nubra–Pangong roads cleanly. Travellers should carry thermal layers, hydration salts, and allow calm altitude adjustment on arrival.',
    },
    accommodationInfo:
      'Illustrative Leh heritage hotels, warm Nubra eco-camps, and seasonal Pangong lakeside cottages are arranged with permit coordination, subject to confirmation.',
    linkedTourSlugs: ['leh-ladakh-adventure'],
    defaultEnquiryRegion: 'North & Himalayas',
  },
  {
    id: 'dest-delhi',
    slug: 'delhi',
    name: 'Delhi (NCT)',
    hindiName: 'दिल्ली (राष्ट्रीय राजधानी क्षेत्र)',
    entityType: 'Union Territory',
    capitalCity: 'New Delhi',
    macroZone: 'North India',
    headline: 'Imperial Heritage Monuments, Akshardham & Rail/Air Transit Gateway',
    heroImage: TOUR_ASSETS.jaipurAmer,
    heroImageAlt: 'Northern Indian heritage sandstone monument silhouette in golden hour sunlight',
    introduction:
      'Delhi connects Ranchi travellers smoothly via Rajdhani trains and direct Birsa Munda Airport flights, functioning both as an extraordinary multi-era heritage city and the starting hub for Golden Triangle, Himachal, Uttarakhand, and Rajasthan journeys.',
    hindiOverview:
      'लाल क़िला, क़ुतुब मीनार, अक्षरधाम मंदिर और इंडिया गेट वाली दिल्ली उत्तर भारत और चारधाम व गोल्डन ट्रायंगल यात्राओं का प्रमुख प्रवेश द्वार है।',
    majorAttractions: [
      {
        name: 'Qutub Minar & Humayun’s Tomb',
        location: 'South Delhi',
        summary: 'UNESCO medieval sandstone tower and Persia-inspired charbagh garden mausoleum.',
      },
      {
        name: 'India Gate, Kartavya Path & Lotus Temple',
        location: 'Central & South Delhi',
        summary: 'Broad tree-lined ceremonial avenues and petal-shaped modern marble sanctuary.',
      },
      {
        name: 'Red Fort (Lal Qila) & Chandni Chowk',
        location: 'Old Delhi',
        summary: 'Seventeenth-century imperial citadel bordering bustling spice and silver bazaars.',
      },
    ],
    historicalSignificance:
      'From ancient Indraprastha mounds and medieval Sultanate citadels to Shahjahanabad and Lutyens’ New Delhi, seven distinct historic cities stand layered within Delhi’s borders.',
    famousTemples: [
      {
        name: 'Swaminarayan Akshardham Temple',
        city: 'East Delhi',
        note: 'Intricately hand-carved pink sandstone complex beside the Yamuna featuring cultural boat displays.',
      },
      {
        name: 'Birla Mandir (Laxminarayan Temple) & Gurudwara Bangla Sahib',
        city: 'Central New Delhi',
        note: 'Golden-domed sarovar shrine and historic temple welcoming visitors of all faiths.',
      },
    ],
    localCulture:
      'Multilingual urban neighbourhoods mingle Old Delhi craft alleys, classical music auditoriums at Mandi House, and sprawling green Lodhi Art & heritage gardens.',
    popularFoods: [
      {
        dish: 'Chandni Chowk Paranthe & Daulat Ki Chaat',
        note: 'Traditional stuffed flatbreads and delicate winter saffron milk foam.',
      },
      {
        dish: 'Chole Bhature & Dilli Chaat',
        note: 'Crisp spiced chickpeas paired with tamarind-yogurt street plates.',
      },
    ],
    recommendedExperiences: [
      'Morning walk through Humayun’s Tomb gardens followed by Sunder Nursery',
      'Afternoon visit to Akshardham carved mandir halls and evening musical fountain',
      'Seamless rail/airport pick-up connecting into Agra, Jaipur, or Haridwar',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Cool winter days allow comfortable full-day monument sightseeing. Carry warm jackets in December–January; summer afternoons from May to June are intensely warm.',
    },
    accommodationInfo:
      'Illustrative transit stays near New Delhi Railway Station, Aerocity, and Central Karol Bagh / Connaught hubs are selected based on early-morning onward road or rail timings.',
    linkedTourSlugs: ['delhi-agra-jaipur'],
    defaultEnquiryRegion: 'North & Himalayas',
  },
  {
    id: 'dest-punjab',
    slug: 'punjab',
    name: 'Punjab',
    hindiName: 'पंजाब',
    entityType: 'State',
    capitalCity: 'Chandigarh',
    macroZone: 'North India',
    headline: 'Sri Harmandir Sahib, Jallianwala Bagh & Rural Heritage Hospitality',
    heroImage: TOUR_ASSETS.varanasiGhats,
    heroImageAlt: 'Sacred northern Indian shrine waterfront illuminated at twilight',
    introduction:
      'Punjab welcomes visitors with unmeasured warmth, golden temple reflections in Amritsar, green mustard-bordered farmlands, and moving chapters of modern Indian history. Custom domestic tours from Ranchi routinely pair Amritsar with Vaishno Devi or Shimla.',
    hindiOverview:
      'अमृतसर का श्री हरिमंदिर साहिब (स्वर्ण मंदिर), जलियाँवाला बाग़ और वाघा बॉर्डर पंजाब की आध्यात्मिक और ऐतिहासिक पहचान हैं।',
    majorAttractions: [
      {
        name: 'Jallianwala Bagh & Partition Museum',
        location: 'Amritsar',
        summary: 'Preserved national memorial and deeply moving Town Hall historical galleries.',
      },
      {
        name: 'Attari – Wagah Border Ceremony',
        location: 'Amritsar Border Corridor',
        summary: 'Evening lowering-of-the-flags drill attended by spirited family crowds.',
      },
      {
        name: 'Virasat-e-Khalsa Heritage Complex',
        location: 'Anandpur Sahib',
        summary: 'Acclaimed sandstone and steel museum chronicling five centuries of Punjabi culture.',
      },
    ],
    historicalSignificance:
      'Land of five rivers where Guru Nanak Dev Ji inspired egalitarian seva, later uniting under Maharaja Ranjit Singh’s court before playing a decisive role in India’s independence movement.',
    famousTemples: [
      {
        name: 'Sri Harmandir Sahib (Golden Temple)',
        city: 'Amritsar',
        note: 'Holiest Sikh shrine surrounded by the Amrit Sarovar pool and world-renowned community Langar.',
      },
      {
        name: 'Durgiana Temple & Devi Talab Mandir',
        city: 'Amritsar & Jalandhar',
        note: 'Sacred sarovar-set Hindu temples echoing serene classical architecture.',
      },
    ],
    localCulture:
      'Phulkari silk embroidery, vibrant Baisakhi harvest gatherings, energetic bhangra-gidda folk rhythms, and selfless langar kitchen traditions define Punjabi social spirit.',
    popularFoods: [
      {
        dish: 'Amritsari Kulcha & Chole',
        note: 'Flaky clay-oven stuffed kulcha brushed with butter alongside tangy spiced chickpeas.',
      },
      {
        dish: 'Sarson Da Saag & Makki Di Roti',
        note: 'Winter mustard greens slow-cooked with ginger and topped with white butter.',
      },
      {
        dish: 'Pedewali Lassi & Pinni',
        note: 'Tall chilled brass-tumbler lassi and slow-roasted wheat-jaggery winter sweets.',
      },
    ],
    recommendedExperiences: [
      'Listening to dawn Gurbani kirtan beside the tranquil Amrit Sarovar in Amritsar',
      'Volunteering respectfully in the Golden Temple Langar hall',
      'Combining Amritsar with Dharmashala or Katra on a custom family circuit',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Winter brings lush green mustard fields and pleasant daytime walks; April hosts colourful Baisakhi celebrations before peak May–June heat arrives.',
    },
    accommodationInfo:
      'Available through custom tour enquiry (`Apni Pasand Ka India Tour`): illustrative Amritsar heritage stays within walking distance of Heritage Street or quiet boutique resorts.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'North & Himalayas',
  },
  {
    id: 'dest-haryana',
    slug: 'haryana',
    name: 'Haryana',
    hindiName: 'हरियाणा',
    entityType: 'State',
    capitalCity: 'Chandigarh',
    macroZone: 'North India',
    headline: 'Kurukshetra Sacred Tirthas, Sultanpur Bird Wetlands & Craft Melas',
    heroImage: TOUR_ASSETS.jaipurAmer,
    heroImageAlt: 'Serene northern Indian heritage tank and historic colonnade',
    introduction:
      'Encompassing the sacred land of Kurukshetra and lush migratory wetlands bordering the Aravalli hills, Haryana holds deep epic significance along historic Grand Trunk highways leading northward from Delhi.',
    hindiOverview:
      'महाभारत की पावन भूमि कुरुक्षेत्र, ब्रह्म सरोवर, पिंजौर के मुग़ल उद्यान और सूरजकुंड शिल्प मेला हरियाणा के प्रमुख आकर्षण हैं।',
    majorAttractions: [
      {
        name: 'Brahma Sarovar & Jyotisar',
        location: 'Kurukshetra',
        summary: 'Monumental brick-stepped sacred water tank and the historic site linked to the Bhagavad Gita discourse.',
      },
      {
        name: 'Yadavindra Gardens',
        location: 'Pinjore',
        summary: 'Terraced seventeenth-century fountains and mango groves at the Shivalik foothills.',
      },
      {
        name: 'Sultanpur National Park & Surajkund Lake',
        location: 'Gurugram & Faridabad',
        summary: 'Winter migratory bird sanctuary and venue of India’s premier February crafts festival.',
      },
    ],
    historicalSignificance:
      'Known in ancient texts as Brahmavarta, Haryana spans Indus Valley excavations at Rakhigarhi, the Mahabharata battlefields of Kurukshetra, and historic Panipat turning points.',
    famousTemples: [
      {
        name: 'Sthaneshwar Mahadev & Bhadrakali Shaktipeeth',
        city: 'Kurukshetra',
        note: 'Ancient sacred sites cherished by spiritual travellers breaking road journeys north.',
      },
      {
        name: 'Mansa Devi Shrine',
        city: 'Panchkula',
        note: 'Foothill Devi temple revered during Navratri pilgrimages near Chandigarh.',
      },
    ],
    localCulture:
      'Vibrant rural fairs, traditional folk raginis, brassware crafts from Rewari, and hospitable highway stops celebrate agrarian roots and devotion.',
    popularFoods: [
      {
        dish: 'Bajre Ki Khichdi & Kadhi Pakora',
        note: 'Warm pearl-millet porridge served generously with farm ghee and tangy yoghurt kadhi.',
      },
      {
        dish: 'Besan Masala Roti & Choorma',
        note: 'Spiced chickpea-flour flatbreads paired with sweet crushed-roti jaggery dessert.',
      },
    ],
    recommendedExperiences: [
      'Evening light-and-sound heritage showcase beside Brahma Sarovar in Kurukshetra',
      'February visit to Surajkund International Crafts Mela for pan-Indian handlooms',
      'Convenient en-route halt when travelling by car between Delhi and Shimla or Chandigarh',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March',
      summary:
        'Cool winter days highlight migratory birds at Sultanpur and pleasant temple walks in Kurukshetra; summers grow dry and warm.',
    },
    accommodationInfo:
      'Available as a custom domestic stopover or dedicated Kurukshetra pilgrimage stay arranged by No.1 Tour & Travels upon request.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'North & Himalayas',
  },
  {
    id: 'dest-chandigarh',
    slug: 'chandigarh',
    name: 'Chandigarh',
    hindiName: 'चंडीगढ़ (केंद्र शासित प्रदेश)',
    entityType: 'Union Territory',
    capitalCity: 'Chandigarh',
    macroZone: 'North India',
    headline: 'Sukhna Lake Promenades, Nek Chand Rock Garden & Shivalik Rail Gateway',
    heroImage: TOUR_ASSETS.heroIndia,
    heroImageAlt: 'Calm sunlit northern Indian waterfront pavilion surrounded by gardens',
    introduction:
      'Serving jointly as capital of Punjab and Haryana, Chandigarh blends tree-canopied boulevards, UNESCO Capitol architecture, tranquil Sukhna Lake mornings, and India’s most imaginative folk sculpture park, making it an effortless start for Shimla or Manali drives.',
    hindiOverview:
      'सुखना झील, नेक चंद रॉक गार्डन और रोज़ गार्डन के साथ चंडीगढ़ शिमला-मनाली एवं हिमाचल यात्रा का सुगम प्रवेश द्वार है।',
    majorAttractions: [
      {
        name: 'Rock Garden of Chandigarh',
        location: 'Sector 1',
        summary: 'Labyrinth of waterfalls and mosaic sculptures crafted creatively from recycled ceramics and stone.',
      },
      {
        name: 'Sukhna Lake & Zakir Hussain Rose Garden',
        location: 'Sukhna Sector 1 & 16',
        summary: 'Calm pedestrian reservoir embankment framed by Shivalik hills and seasonal botanical avenues.',
      },
      {
        name: 'Capitol Complex',
        location: 'Sector 1',
        summary: 'UNESCO modernist civic plaza featuring the Open Hand monument.',
      },
    ],
    historicalSignificance:
      'Conceived in the 1950s as independent India’s flagship planned city by Le Corbusier and Indian planners, marking a milestone in modern urban design.',
    famousTemples: [
      {
        name: 'Chandi Mandir & Mansa Devi Complex',
        city: 'Chandigarh Outskirts',
        note: 'Shrine of Goddess Chandi from which the city derives its name, set against Shivalik hills.',
      },
    ],
    localCulture:
      'Punjabi and Himachali communities share brisk morning lake walks, vibrant Sector 17 plazas, book cafés, and clean pedestrian greenbelts.',
    popularFoods: [
      {
        dish: 'Sector 17 Chole Bhature & Rajma Rice',
        note: 'Classic North Indian comfort plates favoured by families starting hill journeys.',
      },
      {
        dish: 'Kesar Lassi & Fresh Seasonal Fruit Chaat',
        note: 'Refreshing roadside favourites around lakeside markets.',
      },
    ],
    recommendedExperiences: [
      'Early morning stroll along Sukhna Lake before ascending to Shimla or Kasauli',
      'Explored mosaic courtyards inside Nek Chand’s Rock Garden',
      'Seamless rail/airport pick-up connecting into Himachal or Amritsar circuits',
    ],
    seasonalGuidance: {
      bestMonths: 'October – March & Festival Spring (Feb Rose Festival)',
      summary:
        'Crisp winters and February spring blooms offer the finest walking weather; monsoon afternoons bring emerald Shivalik backdrops.',
    },
    accommodationInfo:
      'Custom transit hotels and family Sector stays are arranged cleanly as first-night stopovers or departure points toward Shimla, Manali, and Amritsar.',
    linkedTourSlugs: [],
    defaultEnquiryRegion: 'North & Himalayas',
  },
];

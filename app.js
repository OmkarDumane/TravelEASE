/**
 * TravelEase Application Core & Data Layer
 * Comprehensive Indian Travel Marketplace, Group Tours, Trip Planner & Assistant
 */

// ==========================================================================
// 1. Realistic Travel Datasets
// ==========================================================================

const DESTINATIONS = [
  {
    id: 'dest-kashmir',
    name: 'Kashmir Valley',
    category: ['India', 'Mountains', 'Honeymoon', 'Family'],
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80',
    description: 'Paradise on Earth with serene Dal Lake houseboats, snow peaks of Gulmarg, and saffron valleys.',
    startingPrice: 28500,
    rating: 4.9,
    tag: 'Trending'
  },
  {
    id: 'dest-kerala',
    name: 'Kerala Backwaters & Hills',
    category: ['India', 'Beaches', 'Honeymoon', 'Family', 'Weekend Getaways'],
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    description: 'Tranquil emerald backwaters in Alleppey, rolling Munnar tea gardens, and spice plantations.',
    startingPrice: 24999,
    rating: 4.8,
    tag: 'Best Seller'
  },
  {
    id: 'dest-rajasthan',
    name: 'Royal Rajasthan',
    category: ['India', 'Heritage', 'Family', 'Spiritual'],
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    description: 'Grand palaces of Udaipur, golden sands of Jaisalmer, and vibrant Pink City bazaars in Jaipur.',
    startingPrice: 34500,
    rating: 4.9,
    tag: 'Heritage Gold'
  },
  {
    id: 'dest-himachal',
    name: 'Himachal Pradesh',
    category: ['India', 'Mountains', 'Adventure', 'Family', 'Weekend Getaways'],
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    description: 'Pine-scented trails of Manali, colonial Shimla, and thrilling adventure sports in Solang Valley.',
    startingPrice: 22800,
    rating: 4.7,
    tag: 'Popular'
  },
  {
    id: 'dest-northeast',
    name: 'Northeast India & Meghalaya',
    category: ['India', 'Adventure', 'Mountains', 'Family'],
    image: 'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80',
    description: 'Living root bridges in Cherrapunji, crystal-clear Dawki river, and Kaziranga rhinos.',
    startingPrice: 38900,
    rating: 4.9,
    tag: 'New Wonder'
  },
  {
    id: 'dest-andaman',
    name: 'Andaman & Nicobar Islands',
    category: ['India', 'Beaches', 'Honeymoon', 'Adventure'],
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
    description: 'Pristine Radhanagar Beach on Havelock Island, coral reefs, and historic Cellular Jail.',
    startingPrice: 32500,
    rating: 4.8,
    tag: 'Island Paradise'
  },
  {
    id: 'dest-goa',
    name: 'Goa Coastal Getaway',
    category: ['India', 'Beaches', 'Weekend Getaways', 'Family'],
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    description: 'Sun-kissed beaches, Portuguese architecture in Old Goa, beach shacks, and spice farms.',
    startingPrice: 14999,
    rating: 4.6,
    tag: 'Quick Escape'
  },
  {
    id: 'dest-dubai',
    name: 'Dubai & Abu Dhabi',
    category: ['International', 'Family', 'Luxury', 'Honeymoon'],
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    description: 'Burj Khalifa, golden desert safari dune bashing, luxury marina dhow cruises, and theme parks.',
    startingPrice: 54000,
    rating: 4.9,
    tag: 'Family Favorite'
  },
  {
    id: 'dest-europe',
    name: 'Europe Highlights (Paris & Swiss)',
    category: ['International', 'Honeymoon', 'Family', 'Mountains', 'Luxury'],
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    description: 'Eiffel Tower lights, snow-covered Mt. Titlis in Switzerland, and scenic alpine train rides.',
    startingPrice: 165000,
    rating: 4.95,
    tag: 'All-Time Classic'
  },
  {
    id: 'dest-japan',
    name: 'Japan Cherry Blossom Discovery',
    category: ['International', 'Heritage', 'Family', 'Luxury'],
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    description: 'Tokyo neon lights, historic Kyoto temples, Mount Fuji views, and high-speed Shinkansen trains.',
    startingPrice: 185000,
    rating: 4.92,
    tag: 'Top Rated'
  },
  {
    id: 'dest-varanasi',
    name: 'Spiritual Kashi & Ayodhya',
    category: ['India', 'Spiritual', 'Heritage', 'Family'],
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
    description: 'Sublime Ganga Aarti at Dashashwamedh Ghat, Kashi Vishwanath corridor, and Ram Mandir Ayodhya.',
    startingPrice: 18500,
    rating: 4.85,
    tag: 'Spiritual Haven'
  },
  {
    id: 'dest-ladakh',
    name: 'Ladakh High Altitude Odyssey',
    category: ['India', 'Adventure', 'Mountains'],
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80',
    description: 'Khardung La high pass, shimmering Pangong Tso Lake, ancient monasteries, and Nubra dunes.',
    startingPrice: 36000,
    rating: 4.9,
    tag: 'Adventure Epic'
  }
];

const GROUP_TOURS = [
  {
    id: 'tour-kashmir-01',
    code: 'TE-KAS-06',
    title: 'Amazing Kashmir Paradise',
    badge: 'Best Seller',
    badgeClass: 'badge-bestseller',
    type: 'Family',
    region: 'Domestic',
    destination: 'Kashmir',
    durationDays: 6,
    durationNights: 5,
    durationLabel: '6 Days / 5 Nights',
    price: 28500,
    rating: 4.9,
    reviewsCount: 384,
    travellersCount: 1420,
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=600&q=80'
    ],
    routeStops: ['Srinagar 2N', 'Gulmarg 1N', 'Pahalgam 2N'],
    departureDates: ['15 Oct 2026', '24 Oct 2026', '08 Nov 2026', '22 Nov 2026'],
    travelMonth: 'October',
    inclusions: ['4-Star Hotels & Deluxe Houseboat', 'All Meals (Buffet Veg/Non-Veg + Jain)', 'Private Tempo/Sedan Transfers', 'Gulmarg Gondola Phase-1', 'Dedicated Tour Guide'],
    overview: 'Experience the crown of India with TravelEase! Glide on iconic Shikara boats across Dal Lake, take the Gondola to snow peaks in Gulmarg, stroll through Pahalgam betaab valley, and stay on a heritage cedar houseboat.',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Srinagar & Dal Lake Shikara',
        morning: 'Arrive at Srinagar Sheikh Ul-Alam Airport; warm traditional Kashmiri welcome and transfer to luxury houseboat.',
        afternoon: 'Enjoy traditional lunch followed by leisurely Shikara ride on Dal Lake passing floating vegetable gardens and char chinar.',
        evening: 'Visit Mughal Gardens (Nishat & Shalimar Bagh). Dinner on houseboat featuring Kashmiri specialties.'
      },
      {
        day: 2,
        title: 'Srinagar to Gulmarg Meadow of Flowers',
        morning: 'Breakfast and scenic drive to Gulmarg (2,730m). Marvel at pine forests and pastoral sheep meadows.',
        afternoon: 'Board the world-famous Gulmarg Gondola Cable Car to Kongdoori Phase 1. Snow views and photo opportunities.',
        evening: 'Return to Srinagar hotel. Evening stroll through local Lal Chowk dry fruit & saffron spice bazaars.'
      },
      {
        day: 3,
        title: 'Excursion to Sonamarg Golden Meadow',
        morning: 'Drive along Sindh River to Sonamarg. Witness towering glaciers and rushing mountain streams.',
        afternoon: 'Optional pony ride or local union car to Thajiwas Glacier. Riverside picnic lunch.',
        evening: 'Return to Srinagar. Relaxing evening with piping hot Kashmiri Kahwa tea.'
      },
      {
        day: 4,
        title: 'Srinagar to Pahalgam Valley of Shepherds',
        morning: 'Scenic journey to Pahalgam via Pampore saffron fields and historic Avantipur temple ruins.',
        afternoon: 'Explore Betaab Valley and Aru Valley. Listen to the soothing roar of the Lidder River.',
        evening: 'Check-in to riverfront Pahalgam resort. Campfire and musical dinner.'
      },
      {
        day: 5,
        title: 'Pahalgam Local Exploration & Leisure',
        morning: 'Visit Baisaran valley (Mini Switzerland) via pony or nature walk through dense fir forests.',
        afternoon: 'Local Kashmiri craft shopping (Pashmina shawls, walnut wood carving, cricket bats).',
        evening: 'Riverside relaxation and farewell group banquet dinner.'
      },
      {
        day: 6,
        title: 'Pahalgam to Srinagar Airport Departure',
        morning: 'Hearty breakfast, check-out and transfer to Srinagar Airport for your onward journey home with cherished memories.'
      }
    ],
    hotelDetails: 'Stay at 4-Star properties: Wangnoo Heritage Houseboat (Srinagar), Hotel Heevan Pahalgam, and Pine Palace Gulmarg.',
    transportDetails: 'Sanitized AC Tempo Traveller / Innova for the entire tour route with professional driver.',
    mealsDetails: 'Daily Breakfast, Lunch, and Dinner included. Pure vegetarian and Jain food prepared by experienced tour chefs.',
    exclusions: ['Airfare / Train tickets to Srinagar', 'Gondola Phase-2 ticket', 'Pony/Horse rides at Pahalgam & Sonamarg', 'Personal expenses & tips'],
    cancellationPolicy: 'Full refund up to 15 days before departure. 50% refund between 14 to 7 days. Rescheduling allowed at nominal fee.'
  },
  {
    id: 'tour-kerala-02',
    code: 'TE-KER-07',
    title: 'Kerala Explorer: Hills & Houseboats',
    badge: 'Popular',
    badgeClass: 'badge-popular',
    type: 'Family',
    region: 'Domestic',
    destination: 'Kerala',
    durationDays: 7,
    durationNights: 6,
    durationLabel: '7 Days / 6 Nights',
    price: 24999,
    rating: 4.8,
    reviewsCount: 420,
    travellersCount: 1650,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80'
    ],
    routeStops: ['Kochi 1N', 'Munnar 2N', 'Thekkady 1N', 'Alleppey 1N', 'Kovalam 1N'],
    departureDates: ['18 Oct 2026', '28 Oct 2026', '12 Nov 2026', '26 Nov 2026'],
    travelMonth: 'October',
    inclusions: ['4-Star Hill & Beach Resorts', 'Private Alleppey Houseboat Cruise', 'All Breakfasts & Dinners', 'Spice Plantation Tour', 'Kathakali Dance Show'],
    overview: 'Explore "God\'s Own Country" across colonial Fort Kochi, mist-covered Munnar tea estates, wildlife boating in Periyar Lake, and a luxury overnight cruise through Alleppey backwaters.',
    itinerary: [
      { day: 1, title: 'Arrival in Kochi & Fort Kochi Heritage', morning: 'Arrival at Cochin Airport. Transfer to hotel.', afternoon: 'Visit Chinese Fishing Nets, St. Francis Church and Mattancherry Palace.', evening: 'Authentic Kathakali classical dance performance.' },
      { day: 2, title: 'Kochi to Munnar Tea Gardens', morning: 'Drive through rubber plantations and Cheeyappara waterfalls.', afternoon: 'Arrive in Munnar, visit Tata Tea Museum and tea tasting.', evening: 'Leisure at hill resort with misty mountain views.' },
      { day: 3, title: 'Munnar Sightseeing: Eravikulam & Mattupetty', morning: 'Spot endangered Nilgiri Tahr at Eravikulam National Park.', afternoon: 'Mattupetty Dam boat ride and Echo Point.', evening: 'Explore Munnar spice town market.' },
      { day: 4, title: 'Munnar to Thekkady (Periyar)', morning: 'Scenic drive to Periyar wildlife sanctuary.', afternoon: 'Guided spice plantation walk (cardamom, pepper, cinnamon).', evening: 'Kalaripayattu martial arts show.' },
      { day: 5, title: 'Thekkady to Alleppey Houseboat Cruise', morning: 'Drive to Alleppey. Board private deluxe Kettuvallam houseboat.', afternoon: 'Cruise peaceful canals; freshly prepared Kerala Sadya lunch on board.', evening: 'Sunset over Vembanad Lake. Dinner on tranquil backwaters.' },
      { day: 6, title: 'Alleppey to Kovalam Beach Resort', morning: 'Houseboat check-out and coastal drive to Kovalam.', afternoon: 'Relax at Lighthouse Beach and Samudra Beach.', evening: 'Beachside seafood/veg dinner under palm trees.' },
      { day: 7, title: 'Kovalam to Trivandrum Departure', morning: 'Visit Sree Padmanabhaswamy Temple, then transfer to Trivandrum Airport.' }
    ],
    hotelDetails: 'Grand Hyatt Kochi, Tall Trees Munnar, Cardamom County Thekkady, Deluxe Private Houseboat Alleppey.',
    transportDetails: 'AC Luxury Coach for group; private AC sedan for small families.',
    mealsDetails: 'Breakfast and Dinner included daily, plus traditional full Kerala lunch on houseboat.',
    exclusions: ['Airfare / Train tickets', 'Personal laundry and telephone expenses', 'Any optional water sports'],
    cancellationPolicy: 'Cancel up to 10 days before departure for a full refund minus booking processing fees.'
  },
  {
    id: 'tour-rajasthan-03',
    code: 'TE-RAJ-08',
    title: 'Royal Rajasthan: Forts & Palaces',
    badge: 'Heritage Gold',
    badgeClass: 'badge-luxury',
    type: 'Senior-friendly',
    region: 'Domestic',
    destination: 'Rajasthan',
    durationDays: 8,
    durationNights: 7,
    durationLabel: '8 Days / 7 Nights',
    price: 34500,
    rating: 4.9,
    reviewsCount: 310,
    travellersCount: 1100,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1605649487212-47bdab064df8?auto=format&fit=crop&w=600&q=80'
    ],
    routeStops: ['Jaipur 2N', 'Jodhpur 1N', 'Jaisalmer 2N', 'Udaipur 2N'],
    departureDates: ['20 Oct 2026', '05 Nov 2026', '15 Nov 2026', '01 Dec 2026'],
    travelMonth: 'November',
    inclusions: ['Heritage Haveli & Palace Stays', 'Sam Sand Dunes Desert Safari & Folk Dance', 'All Meals Included', 'Lake Pichola Boat Cruise', 'Monument Entry & Royal Guide'],
    overview: 'Step into the land of kings and chivalry! Marvel at the Amber Fort in Jaipur, the blue alleys of Jodhpur, desert camel rides in Jaisalmer, and sunset boat rides on Lake Pichola in romantic Udaipur.',
    itinerary: [
      { day: 1, title: 'Arrival in Pink City Jaipur', morning: 'Arrival at Jaipur Airport/Station. Check-in at heritage hotel.', afternoon: 'Visit City Palace Museum and Jantar Mantar observatory.', evening: 'Photo stop at illuminated Hawa Mahal.' },
      { day: 2, title: 'Jaipur Forts & Cultural Dinner', morning: 'Ascend to Amber Fort with its mirror-studded Sheesh Mahal.', afternoon: 'Visit Nahargarh Fort and Jaigarh Cannon.', evening: 'Chokhi Dhani ethnic village experience with Rajasthani thali.' },
      { day: 3, title: 'Jaipur to Jodhpur Sun City', morning: 'Drive across the Aravalli landscape to Jodhpur.', afternoon: 'Explore Mehrangarh Fort towering above the blue city.', evening: 'Jaswant Thada white marble memorial and clock tower bazaar.' },
      { day: 4, title: 'Jodhpur to Jaisalmer Desert Gateway', morning: 'Journey into the Thar Desert towards the Golden City.', afternoon: 'Check into luxury Swiss tents at Sam Sand Dunes.', evening: 'Camel safari over sand dunes, cultural Kalbelia folk dance, and campfire dinner.' },
      { day: 5, title: 'Jaisalmer Fort & Patwon Ki Haveli', morning: 'Visit living Jaisalmer Golden Fort and intricately carved Jain temples.', afternoon: 'Tour Patwon ki Haveli and Gadisar Lake.', evening: 'Sunset at Vyas Chhatri.' },
      { day: 6, title: 'Jaisalmer to Udaipur City of Lakes', morning: 'Scenic drive to Udaipur with lunch stop at Ranakpur Marble Jain Temple.', afternoon: 'Arrival in Udaipur and check-in to lakefront hotel.', evening: 'Relax along the ghats of Lake Pichola.' },
      { day: 7, title: 'Udaipur Palaces & Lake Pichola Cruise', morning: 'Extensive tour of magnificent City Palace and Crystal Gallery.', afternoon: 'Visit Saheliyon-ki-Bari royal garden.', evening: 'Sunset boat cruise on Lake Pichola overlooking Jag Mandir.' },
      { day: 8, title: 'Udaipur Departure', morning: 'Breakfast, shopping for miniature paintings and silver, transfer to Udaipur Airport.' }
    ],
    hotelDetails: 'Heritage Mandawa Haveli Jaipur, Indana Palace Jodhpur, Desert Luxury Camp Jaisalmer, Fateh Garh Udaipur.',
    transportDetails: 'AC Luxury Tourist Coach with experienced driver & first-aid amenities.',
    mealsDetails: 'Daily Breakfast, Traditional Rajasthani Lunch, and Palace Dinners (Pure vegetarian / Jain food always available).',
    exclusions: ['Flight/Train fare to Jaipur and from Udaipur', 'Camel cart upgrades', 'Personal camera fees'],
    cancellationPolicy: 'Free cancellation up to 14 days prior to departure.'
  },
  {
    id: 'tour-himachal-04',
    code: 'TE-HIM-07',
    title: 'Himachal Mountain Escape',
    badge: 'Popular',
    badgeClass: 'badge-popular',
    type: 'Friends',
    region: 'Domestic',
    destination: 'Himachal',
    durationDays: 7,
    durationNights: 6,
    durationLabel: '7 Days / 6 Nights',
    price: 22800,
    rating: 4.75,
    reviewsCount: 290,
    travellersCount: 1350,
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=600&q=80'
    ],
    routeStops: ['Shimla 2N', 'Kullu 1N', 'Manali 3N'],
    departureDates: ['25 Oct 2026', '10 Nov 2026', '20 Nov 2026', '05 Dec 2026'],
    travelMonth: 'October',
    inclusions: ['Mountain View Hotels', 'Atal Tunnel & Solang Valley Excursion', 'Breakfast & Dinner', 'River Rafting in Beas', 'Shimla Heritage Walk'],
    overview: 'Breathe the pure mountain air of Himachal Pradesh! Walk along Shimla\'s historic Mall Road, drive through the engineering marvel of Atal Tunnel, and enjoy snow activities in Solang Valley.',
    itinerary: [
      { day: 1, title: 'Delhi/Chandigarh to Shimla', morning: 'Pick up from Delhi/Chandigarh and scenic climb to Shimla.', afternoon: 'Hotel check-in and leisure.', evening: 'Evening walk at Mall Road, Ridge, and Christ Church.' },
      { day: 2, title: 'Shimla & Kufri Snow View', morning: 'Drive to Kufri for panoramic snow vistas and yak rides.', afternoon: 'Visit Jakhu Temple (Hanuman statue).', evening: 'Shopping at Lakkar Bazaar for wooden handicrafts.' },
      { day: 3, title: 'Shimla to Kullu & Manali', morning: 'Scenic drive along the Beas River toward Kullu valley.', afternoon: 'Visit Kullu Shawl weaving factories and optional Beas white-water rafting.', evening: 'Arrival in Manali, check-in to resort.' },
      { day: 4, title: 'Solang Valley & Atal Tunnel Adventure', morning: 'Full-day excursion to Solang Valley (paragliding, zorbing).', afternoon: 'Drive through Atal Tunnel into Lahaul Valley.', evening: 'Return to Manali for hot soup and bonfire dinner.' },
      { day: 5, title: 'Manali Local Sightseeing', morning: 'Visit ancient Hadimba Devi Temple set amidst tall cedar trees.', afternoon: 'Vashisht Hot Water Springs and Tibetan Monastery.', evening: 'Café hopping and shopping in Old Manali.' },
      { day: 6, title: 'Manali Nature Excursion & Naggar Castle', morning: 'Visit historic wooden Naggar Castle and Roerich Art Gallery.', afternoon: 'Jana Waterfall with traditional local Siddu lunch.', evening: 'Farewell celebration in Manali.' },
      { day: 7, title: 'Manali to Chandigarh Departure', morning: 'Breakfast and descend to Chandigarh/Delhi airport for departure.' }
    ],
    hotelDetails: 'Radisson Shimla, Apple Country Resort Manali.',
    transportDetails: 'Comfortable pushback Volvo / AC Tempo Coach throughout.',
    mealsDetails: 'Daily Breakfast & Dinner with North Indian, South Indian & Jain selections.',
    exclusions: ['Adventure activities charges (paragliding, rafting)', 'Heater charges in budget rooms'],
    cancellationPolicy: 'Flexible cancellation up to 7 days prior.'
  },
  {
    id: 'tour-northeast-05',
    code: 'TE-NE-08',
    title: 'Northeast India: Meghalaya & Kaziranga',
    badge: 'New',
    badgeClass: 'badge-new',
    type: 'Adventure',
    region: 'Domestic',
    destination: 'Northeast India',
    durationDays: 8,
    durationNights: 7,
    durationLabel: '8 Days / 7 Nights',
    price: 38900,
    rating: 4.95,
    reviewsCount: 180,
    travellersCount: 650,
    image: 'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80'
    ],
    routeStops: ['Guwahati 1N', 'Shillong 2N', 'Cherrapunji 2N', 'Kaziranga 2N'],
    departureDates: ['02 Nov 2026', '16 Nov 2026', '30 Nov 2026', '14 Dec 2026'],
    travelMonth: 'November',
    inclusions: ['Eco Resorts & Luxury Lodges', 'Kaziranga Jeep & Elephant Safari', 'Living Root Bridge Trek', 'All Meals', 'Kamakhya Temple VIP Darshan'],
    overview: 'Discover the mystical Northeast! Walk across centuries-old living root bridges in Cherrapunji, boat on the crystal waters of Dawki, and spot the rare one-horned rhinoceros in Kaziranga National Park.',
    itinerary: [
      { day: 1, title: 'Arrival in Guwahati & Kamakhya Temple', morning: 'Arrival at Guwahati Airport; VIP darshan at Kamakhya Temple.', afternoon: 'Brahmaputra river sunset cruise.', evening: 'Assamese cultural dinner in Guwahati.' },
      { day: 2, title: 'Guwahati to Shillong Scotland of East', morning: 'Drive through verdant Khasi hills; stop at Umiam Lake.', afternoon: 'Check-in at Shillong; visit Don Bosco Museum.', evening: 'Police Bazar shopping and live music café.' },
      { day: 3, title: 'Shillong to Cherrapunji Waterfalls', morning: 'Drive to Cherrapunji (Sohra); witness Nohkalikai Falls.', afternoon: 'Explore Mawsmai Cave and Seven Sisters Falls.', evening: 'Overnight in Cherrapunji eco resort.' },
      { day: 4, title: 'Double Decker Living Root Bridge Trek', morning: 'Guided trek to Tyrna village and famous Living Root Bridge.', afternoon: 'Relax in natural turquoise pools.', evening: 'Campfire and Khasi dinner.' },
      { day: 5, title: 'Dawki River & Mawlynnong Cleanest Village', morning: 'Visit Mawlynnong, celebrated as Asia\'s cleanest village.', afternoon: 'Boat ride on Dawki Umngot river with crystal clear waters.', evening: 'Return to Shillong.' },
      { day: 6, title: 'Shillong to Kaziranga National Park', morning: 'Drive through tea gardens towards Kaziranga.', afternoon: 'Check into safari lodge; visit Orchid Park.', evening: 'Bihu dance performance and Assamese thali.' },
      { day: 7, title: 'Kaziranga Jungle Safari', morning: 'Early morning Elephant safari to spot one-horned rhinos.', afternoon: 'Afternoon open Jeep safari in Central/Western Range.', evening: 'Wildlife photography discussion & dinner.' },
      { day: 8, title: 'Kaziranga to Guwahati Airport', morning: 'Breakfast and smooth transfer to Guwahati Airport.' }
    ],
    hotelDetails: 'Vivanta Shillong, Polo Orchid Cherrapunji, Borgos Resort Kaziranga.',
    transportDetails: 'Comfortable 4x4 & AC Tourist tempo for hill terrain.',
    mealsDetails: 'All 3 meals included with regional specialties and vegetarian options.',
    exclusions: ['Camera fees at wildlife sanctuaries', 'Personal porter fees'],
    cancellationPolicy: 'Cancel up to 14 days before departure.'
  },
  {
    id: 'tour-andaman-06',
    code: 'TE-AND-06',
    title: 'Andaman Tropical Island Fantasy',
    badge: 'Popular',
    badgeClass: 'badge-popular',
    type: 'Couple',
    region: 'Domestic',
    destination: 'Andaman',
    durationDays: 6,
    durationNights: 5,
    durationLabel: '6 Days / 5 Nights',
    price: 32500,
    rating: 4.88,
    reviewsCount: 240,
    travellersCount: 920,
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80'
    ],
    routeStops: ['Port Blair 2N', 'Havelock Island 2N', 'Neil Island 1N'],
    departureDates: ['22 Oct 2026', '06 Nov 2026', '20 Nov 2026'],
    travelMonth: 'November',
    inclusions: ['Beachfront Resorts', 'Makruzz Luxury Catamaran Tickets', 'Radhanagar Beach Sunset', 'Cellular Jail Sound & Light', 'Snorkeling Session'],
    overview: 'Unwind on powdery white sand beaches and azure waters in the Andaman Islands with premium catamaran transfers.',
    itinerary: [
      { day: 1, title: 'Arrival in Port Blair & Cellular Jail', morning: 'Arrive at Veer Savarkar Airport; transfer to hotel.', afternoon: 'Visit historic Cellular Jail.', evening: 'Emotional Sound & Light Show.' },
      { day: 2, title: 'Port Blair to Havelock (Swaraj Dweep)', morning: 'High-speed Makruzz catamaran cruise to Havelock.', afternoon: 'Relax at famous Radhanagar Beach (Asia’s best beach).', evening: 'Spectacular sunset over the Bay of Bengal.' },
      { day: 3, title: 'Elephant Beach Snorkeling & Water Sports', morning: 'Speedboat to Elephant Beach; complimentary snorkeling.', afternoon: 'Scuba diving / Sea walk options available.', evening: 'Café relaxation in Havelock.' },
      { day: 4, title: 'Havelock to Neil Island (Shaheed Dweep)', morning: 'Cruise to Neil Island.', afternoon: 'Visit Bharatpur Beach and natural coral rock bridge.', evening: 'Laxmanpur beach sunset.' },
      { day: 5, title: 'Neil to Port Blair & Ross Island', morning: 'Cruise back to Port Blair.', afternoon: 'Excursion to Ross Island (Netaji Subhash Chandra Bose Dweep).', evening: 'Souvenir shopping at Sagarika Emporium.' },
      { day: 6, title: 'Port Blair Departure', morning: 'Breakfast and airport drop-off.' }
    ],
    hotelDetails: 'Symphony Palms Havelock, Sea Shell Neil, Sinclairs Bayview Port Blair.',
    transportDetails: 'AC private transfers + Makruzz/Nautika Luxury Ferries.',
    mealsDetails: 'Daily breakfast and dinner included.',
    exclusions: ['Airfare to Port Blair', 'Optional Scuba/Sea walk charges'],
    cancellationPolicy: 'Refundable up to 10 days before departure.'
  },
  {
    id: 'tour-goa-07',
    code: 'TE-GOA-04',
    title: 'Goa Coastal Sun & Heritage',
    badge: 'Trending',
    badgeClass: 'badge-popular',
    type: 'Weekend Getaways',
    region: 'Domestic',
    destination: 'Goa',
    durationDays: 4,
    durationNights: 3,
    durationLabel: '4 Days / 3 Nights',
    price: 14999,
    rating: 4.65,
    reviewsCount: 510,
    travellersCount: 2200,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80'
    ],
    routeStops: ['North Goa 2N', 'South Goa 1N'],
    departureDates: ['Weekly Departures Every Thursday & Friday'],
    travelMonth: 'October',
    inclusions: ['4-Star Beach Resort', 'Mandovi River Sunset Cruise', 'Spice Plantation Tour with Lunch', 'Old Goa Churches', 'Breakfasts'],
    overview: 'The quintessential Goa holiday: golden beaches, Portuguese heritage churches, lively flea markets, and relaxed susegad vibes.',
    itinerary: [
      { day: 1, title: 'Arrival in North Goa & Beach Vibes', morning: 'Airport/Madgaon station pickup and resort check-in.', afternoon: 'Relax at Calangute/Baga beach.', evening: 'Candolim night market and seaside dinner.' },
      { day: 2, title: 'Fort Aguada & North Goa Highlights', morning: 'Visit 17th-century Portuguese Fort Aguada and lighthouse.', afternoon: 'Anjuna & Vagator beaches, Chapora Fort.', evening: 'Sunset beach shack relaxation.' },
      { day: 3, title: 'Old Goa & Sahakari Spice Farm', morning: 'Explore Basilica of Bom Jesus and Se Cathedral.', afternoon: 'Traditional Goan spice plantation tour with buffet lunch.', evening: 'Mandovi river cruise with live Goan folk dance.' },
      { day: 4, title: 'Miramar Beach & Departure', morning: 'Visit Dona Paula viewpoint and transfer to airport.' }
    ],
    hotelDetails: 'Lemon Tree Amarante Beach Resort / Novotel Goa Candolim.',
    transportDetails: 'AC private coach throughout.',
    mealsDetails: 'Daily breakfast + 1 authentic spice plantation buffet lunch.',
    exclusions: ['Water sports charges', 'Personal beverages'],
    cancellationPolicy: 'Free cancellation up to 48 hours before trip.'
  },
  {
    id: 'tour-dubai-08',
    code: 'TE-DUB-05',
    title: 'Dubai & Abu Dhabi Extravaganza',
    badge: 'Best Seller',
    badgeClass: 'badge-bestseller',
    type: 'Family',
    region: 'International',
    destination: 'Dubai',
    durationDays: 5,
    durationNights: 4,
    durationLabel: '5 Days / 4 Nights',
    price: 54000,
    rating: 4.9,
    reviewsCount: 360,
    travellersCount: 1400,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80'
    ],
    routeStops: ['Dubai 3N', 'Abu Dhabi 1N'],
    departureDates: ['19 Oct 2026', '02 Nov 2026', '16 Nov 2026', '07 Dec 2026'],
    travelMonth: 'November',
    inclusions: ['4-Star Luxury Dubai Hotel', 'Burj Khalifa 124th Floor Ticket', 'Thar/Desert Safari with BBQ & Belly Dance', 'Abu Dhabi Grand Mosque Tour', 'Marina Dhow Dinner Cruise'],
    overview: 'Experience the glitz and glamour of the UAE! Ascend the world\'s tallest tower, enjoy exhilarating desert dune bashing, and visit the majestic Sheikh Zayed Grand Mosque.',
    itinerary: [
      { day: 1, title: 'Arrival in Dubai & Marina Dhow Cruise', morning: 'Arrival at Dubai International Airport. Check-in to hotel.', afternoon: 'Leisure and visit Dubai Mall.', evening: 'Marina Dhow Cruise with international buffet dinner.' },
      { day: 2, title: 'Dubai City Tour & Burj Khalifa At The Top', morning: 'Half-day city tour: Dubai Frame, Palm Jumeirah, Atlantis photo stop.', afternoon: 'Ascend to Burj Khalifa 124th floor observatory.', evening: 'Watch the dazzling Dubai Fountain show.' },
      { day: 3, title: 'Desert Safari with Dune Bashing & BBQ', morning: 'Morning free for shopping at Gold & Spice Souks.', afternoon: '4x4 Land Cruiser desert dune bashing.', evening: 'Bedouin desert camp with camel rides, henna, tanoura show, and BBQ.' },
      { day: 4, title: 'Day Excursion to Abu Dhabi', morning: 'Drive to capital Abu Dhabi; visit magnificent Sheikh Zayed Grand Mosque.', afternoon: 'Drive past Emirates Palace, visit Louvre Abu Dhabi or Ferrari World.', evening: 'Return to Dubai.' },
      { day: 5, title: 'Miracle Garden & Departure', morning: 'Visit colorful Dubai Miracle Garden.', afternoon: 'Transfer to Dubai Airport for return flight.' }
    ],
    hotelDetails: 'Holiday Inn Bur Dubai / Millennium Place Marina.',
    transportDetails: 'AC luxury coach and 4x4 desert cruisers.',
    mealsDetails: 'All breakfasts, Desert BBQ dinner, and Marina Dhow cruise dinner.',
    exclusions: ['UAE Visa (available as add-on for ₹6,500)', 'Tourism Dirham Fee'],
    cancellationPolicy: 'Refundable up to 15 days before flight.'
  },
  {
    id: 'tour-europe-09',
    code: 'TE-EUR-10',
    title: 'European Grandeur: Paris & Swiss Alps',
    badge: 'Luxury',
    badgeClass: 'badge-luxury',
    type: 'Couple',
    region: 'International',
    destination: 'Europe',
    durationDays: 10,
    durationNights: 9,
    durationLabel: '10 Days / 9 Nights',
    price: 165000,
    rating: 4.96,
    reviewsCount: 220,
    travellersCount: 810,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80'
    ],
    routeStops: ['Paris 3N', 'Central Switzerland (Lucerne/Engelberg) 4N', 'Zurich 2N'],
    departureDates: ['28 Oct 2026', '14 Nov 2026', '12 Dec 2026'],
    travelMonth: 'November',
    inclusions: ['4-Star Hotels with Indian Breakfast & Dinners', 'Eiffel Tower Top Level', 'Seine River Cruise', 'Mt. Titlis Cable Car with Rotair', 'Scenic Jungfraujoch Top of Europe', 'Schengen Visa Assistance'],
    overview: 'The dream European vacation made easy for Indian families and couples. Experience the romantic lights of Paris, alpine wonders of Mount Titlis, and scenic Swiss train landscapes.',
    itinerary: [
      { day: 1, title: 'Arrival in Paris City of Lights', morning: 'Arrival at Charles de Gaulle Airport Paris; transfer to hotel.', afternoon: 'Rest and orientation.', evening: 'Seine river romantic illuminated boat cruise.' },
      { day: 2, title: 'Paris City Tour & Eiffel Tower Summit', morning: 'Guided tour of Champs-Élysées, Arc de Triomphe, Louvre exterior.', afternoon: 'Ascend to top level of Eiffel Tower for panoramic view.', evening: 'Indian buffet dinner in Paris.' },
      { day: 3, title: 'Palace of Versailles & Montmartre', morning: 'Visit the opulent Palace of Versailles and Hall of Mirrors.', afternoon: 'Stroll around bohemian Montmartre and Sacré-Cœur.', evening: 'Optional Lido / Moulin Rouge cabaret show.' },
      { day: 4, title: 'Paris to Switzerland by High-Speed TGV', morning: 'Board the superfast TGV train into the Swiss Alps.', afternoon: 'Arrive in picturesque Lucerne; walk Chapel Bridge.', evening: 'Check-in to Swiss alpine hotel.' },
      { day: 5, title: 'Mount Titlis Snow Mountain Adventure', morning: 'Board the revolving Rotair cable car to Mt. Titlis (10,000 ft).', afternoon: 'Walk the Titlis Cliff Walk bridge and explore the Ice Grotto.', evening: 'Hot Indian tea and dinner in Engelberg.' },
      { day: 6, title: 'Jungfraujoch Top of Europe Day Excursion', morning: 'Scenic cogwheel train ride through Eiger to Jungfraujoch.', afternoon: 'Visit Sphinx observatory and Ice Palace.', evening: 'Stroll through Interlaken town.' },
      { day: 7, title: 'Rhine Falls & Black Forest', morning: 'Visit roaring Rhine Falls in Schaffhausen.', afternoon: 'Scenic drive through Germany’s Black Forest; cuckoo clock demo.', evening: 'Zurich lakeside dinner.' },
      { day: 8, title: 'Bern Capital City & Lake Geneva', morning: 'Explore UNESCO heritage Old Town of Bern.', afternoon: 'Lake Brienz scenic photo stop.', evening: 'Swiss fondue / Indian dinner.' },
      { day: 9, title: 'Zurich Sightseeing & Swiss Chocolate Tasting', morning: 'Bahnhofstrasse shopping and Lindt Home of Chocolate visit.', afternoon: 'Boat cruise on Lake Zurich.', evening: 'Farewell Gala dinner.' },
      { day: 10, title: 'Zurich Airport Departure', morning: 'Check-out and transfer to Zurich International Airport for return flight.' }
    ],
    hotelDetails: 'Novotel Paris Centre Tour Eiffel, Hotel Terrace Engelberg, Radisson Blu Zurich Airport.',
    transportDetails: 'Deluxe AC European Coach + 1st Class Swiss Rail passes.',
    mealsDetails: 'Buffet Breakfast daily and carefully prepared Indian dinners (pure veg & Jain catered).',
    exclusions: ['Schengen Visa fee', 'Personal city taxes (payable at hotel)'],
    cancellationPolicy: 'Refundable up to 21 days before departure.'
  },
  {
    id: 'tour-japan-10',
    code: 'TE-JPN-08',
    title: 'Japan Discovery: Tokyo, Kyoto & Mt. Fuji',
    badge: 'Popular',
    badgeClass: 'badge-popular',
    type: 'Family',
    region: 'International',
    destination: 'Japan',
    durationDays: 8,
    durationNights: 7,
    durationLabel: '8 Days / 7 Nights',
    price: 185000,
    rating: 4.93,
    reviewsCount: 160,
    travellersCount: 520,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80'
    ],
    routeStops: ['Tokyo 3N', 'Hakone / Mt Fuji 1N', 'Kyoto 2N', 'Osaka 1N'],
    departureDates: ['25 Oct 2026', '15 Nov 2026', '28 Mar 2027'],
    travelMonth: 'November',
    inclusions: ['Bullet Train (Shinkansen) Experience', 'Mt. Fuji 5th Station & Lake Ashi Cruise', 'Tokyo Skytree Admission', 'Kyoto Golden Pavilion & Bamboo Grove', 'All Breakfasts & Dinners'],
    overview: 'A seamless journey through Japan\'s harmonious blend of ancient traditions and futuristic innovation.',
    itinerary: [
      { day: 1, title: 'Arrival in Tokyo', morning: 'Arrival at Narita/Haneda Airport. Transfer to hotel.', afternoon: 'Shibuya Crossing walk and Hachiko statue.', evening: 'Welcome dinner in Shinjuku.' },
      { day: 2, title: 'Tokyo Heritage & Modern Wonders', morning: 'Visit Asakusa Senso-ji Temple and Nakamise market.', afternoon: 'Tokyo Skytree observation deck.', evening: 'Akihabara electronic district tour.' },
      { day: 3, title: 'TeamLab Planets & Odaiba', morning: 'Interactive digital art museum teamLab Planets.', afternoon: 'Odaiba waterfront and Statue of Liberty replica.', evening: 'Dinner in Ginza.' },
      { day: 4, title: 'Mt. Fuji & Hakone Hot Springs', morning: 'Drive to Mt. Fuji 5th Station for majestic volcanic views.', afternoon: 'Lake Ashi pirate ship cruise and Owakudani cable car.', evening: 'Traditional Onsen hot spring bath in Hakone.' },
      { day: 5, title: 'Bullet Train to Ancient Kyoto', morning: 'Ride the 300 km/h Shinkansen Bullet Train to Kyoto.', afternoon: 'Visit Kinkaku-ji (Golden Pavilion) and Ryoan-ji rock garden.', evening: 'Stroll through Gion geisha district.' },
      { day: 6, title: 'Arashiyama Bamboo Grove & Fushimi Inari', morning: 'Walk through towering Arashiyama Bamboo Grove.', afternoon: 'Walk beneath thousands of vermilion torii gates at Fushimi Inari.', evening: 'Kyoto tea ceremony experience.' },
      { day: 7, title: 'Kyoto to Osaka Castle & Dotonbori', morning: 'Drive to Osaka; tour grand Osaka Castle and gardens.', afternoon: 'Umeda Sky Building floating garden observatory.', evening: 'Vibrant neon street food at Dotonbori.' },
      { day: 8, title: 'Osaka Kansai Airport Departure', morning: 'Breakfast and transfer to Kansai Airport for departure.' }
    ],
    hotelDetails: 'Hotel Gracery Shinjuku Tokyo, Hakone Highland Hotel, Kyoto Century Hotel.',
    transportDetails: 'Shinkansen Bullet train + Luxury AC motorcoach.',
    mealsDetails: 'Daily breakfast and curated dinners with Indian options available.',
    exclusions: ['Japan tourist visa fee', 'Personal shopping'],
    cancellationPolicy: 'Refundable up to 20 days prior to departure.'
  }
];

// Multilingual Phrasebook Data
const PHRASEBOOK = {
  hi: {
    langName: 'Hindi (हिन्दी)',
    categories: [
      {
        title: 'Driver & Taxi',
        phrases: [
          { en: 'Please take me to this hotel address.', local: 'कृपया मुझे इस होटल के पते पर ले चलिए।', pronounce: 'Kripya mujhe is hotel ke pate par le chaliye.' },
          { en: 'How much will the fare be by meter?', local: 'मीटर से कितना किराया होगा?', pronounce: 'Meter se kitna kiraya hoga?' },
          { en: 'Please stop here for a moment.', local: 'कृपया यहाँ एक मिनट के लिए रोकिए।', pronounce: 'Kripya yahan ek minute ke liye rokiye.' }
        ]
      },
      {
        title: 'Food & Dining (Pure Veg & Jain)',
        phrases: [
          { en: 'Is pure vegetarian food available here?', local: 'क्या यहाँ शुद्ध शाकाहारी खाना मिलेगा?', pronounce: 'Kya yahan shuddh shakahari khana milega?' },
          { en: 'Please do not add onion and garlic (Jain food).', local: 'कृपया प्याज और लहसुन मत डालिए (जैन खाना)।', pronounce: 'Kripya pyaaz aur lehsun mat daaliye (Jain khana).' },
          { en: 'Please give us bottled drinking water.', local: 'कृपया हमें बोतलबंद पीने का पानी दीजिए।', pronounce: 'Kripya humein bottled peene ka paani dijiye.' }
        ]
      },
      {
        title: 'Hotel & Assistance',
        phrases: [
          { en: 'I have a booking under my name.', local: 'मेरे नाम से एक बुकिंग है।', pronounce: 'Mere naam se ek booking hai.' },
          { en: 'Can you help with our luggage?', local: 'क्या आप हमारे सामान में मदद कर सकते हैं?', pronounce: 'Kya aap humare saaman mein madad kar sakte hain?' },
          { en: 'Where is the nearest medical shop / pharmacy?', local: 'नज़दीकी मेडिकल स्टोर / दवा की दुकान कहाँ है?', pronounce: 'Nazdeeki medical store / dawa ki dukaan kahan hai?' }
        ]
      }
    ]
  },
  mr: {
    langName: 'Marathi (मराठी)',
    categories: [
      {
        title: 'Driver & Taxi',
        phrases: [
          { en: 'Please take me to this hotel address.', local: 'कृपया मला या हॉटेलच्या पत्त्यावर घेऊन चला.', pronounce: 'Krupaya mala ya hotelchya patyavar gheun chala.' },
          { en: 'How much will the fare be?', local: 'भाडं किती होईल?', pronounce: 'Bhaada kiti hoil?' },
          { en: 'Please wait here for 5 minutes.', local: 'कृपया इथे ५ मिनिटे थांबा.', pronounce: 'Krupaya ithe paach minute thamba.' }
        ]
      },
      {
        title: 'Food & Dining',
        phrases: [
          { en: 'Is pure vegetarian food available here?', local: 'येथे शुद्ध शाकाहारी जेवण मिळेल का?', pronounce: 'Yethe shuddha shakahari jevan milel ka?' },
          { en: 'Please make the food less spicy.', local: 'कृपया जेवण कमी तिखट बनवा.', pronounce: 'Krupaya jevan kami tikhat banva.' },
          { en: 'Please give us packaged drinking water.', local: 'कृपया आम्हाला पिण्याचे पाणी द्या.', pronounce: 'Krupaya aamhala pinyache paani dya.' }
        ]
      },
      {
        title: 'Hotel & Directions',
        phrases: [
          { en: 'I have a room booking here.', local: 'माझी इथे खोलीची बुकिंग आहे.', pronounce: 'Maajhi ithe kholichi booking ahe.' },
          { en: 'Which way goes to the main station?', local: 'मुख्य स्टेशनकडे जाणारा रस्ता कोणता?', pronounce: 'Mukhya stationkade jaanara rasta konta?' },
          { en: 'Where is the nearest doctor or clinic?', local: 'जवळचा डॉक्टर किंवा दवाखाना कुठे आहे?', pronounce: 'Javalcha doctor kinva davakhana kuthe ahe?' }
        ]
      }
    ]
  },
  gu: {
    langName: 'Gujarati (ગુજરાતી)',
    categories: [
      {
        title: 'Driver & Taxi',
        phrases: [
          { en: 'Please take me to this hotel address.', local: 'કૃપા કરીને મને આ હોટેલના સરનામે લઈ જાઓ.', pronounce: 'Krupa karine mane aa hotelna sarnaame lai jaao.' },
          { en: 'How much will the fare be?', local: 'કેટલું ભાડું થશે?', pronounce: 'Ketlu bhaadu thashe?' },
          { en: 'Please stop here for a moment.', local: 'કૃપા કરીને અહીં એક ક્ષણ માટે થોભો.', pronounce: 'Krupa karine ahi ek kshan maate thobho.' }
        ]
      },
      {
        title: 'Food & Dining',
        phrases: [
          { en: 'Do you have Jain food available?', local: 'શું તમારી પાસે જૈન ખાવાનું મળશે?', pronounce: 'Shu tamari paase Jain khavanu malshe?' },
          { en: 'Is pure vegetarian food available?', local: 'શું અહીં શુદ્ધ શાકાહારી ભોજન ઉપલબ્ધ છે?', pronounce: 'Shu ahi shuddh shakahari bhojan uplabdh chhe?' },
          { en: 'Please give us bottled drinking water.', local: 'કૃપા કરીને અમને બોટલનું પીવાનું પાણી આપો.', pronounce: 'Krupa karine amne bottle-nu pivanoo paani aapo.' }
        ]
      },
      {
        title: 'Hotel & Emergency',
        phrases: [
          { en: 'I have a booking under my name.', local: 'મારા નામથી એક બુકિંગ છે.', pronounce: 'Maara naam-thi ek booking chhe.' },
          { en: 'Please call a doctor urgently.', local: 'કૃપા કરીને તાત્કાલિક ડૉક્ટરને બોલાવો.', pronounce: 'Krupa karine tatkalik doctorne bolavo.' },
          { en: 'Where is the hotel reception desk?', local: 'હોટેલનું રિસેપ્શન ડેસ્ક ક્યાં છે?', pronounce: 'Hotelnu reception desk kyaan chhe?' }
        ]
      }
    ]
  },
  ta: {
    langName: 'Tamil (தமிழ்)',
    categories: [
      {
        title: 'Driver & Taxi',
        phrases: [
          { en: 'Please take me to this hotel address.', local: 'தயவுசெய்து என்னை இந்த ஹோட்டல் முகவரிக்கு அழைத்துச் செல்லுங்கள்.', pronounce: 'Dayavuseythu ennai intha hotel mugavari-kku azhaithu chellungal.' },
          { en: 'How much is the auto fare?', local: 'ஆட்டோ கட்டணம் எவ்வளவு?', pronounce: 'Auto kattanam evvalavu?' },
          { en: 'Please wait here for 5 minutes.', local: 'தயவுசெய்து இங்கே 5 நிமிடங்கள் காத்திருங்கள்.', pronounce: 'Dayavuseythu inge 5 nimidangal kaathirungal.' }
        ]
      },
      {
        title: 'Food & Dining',
        phrases: [
          { en: 'Is vegetarian food available here?', local: 'இங்கு சைவ உணவு கிடைக்குமா?', pronounce: 'Ingu saiva unavu kidaikkuma?' },
          { en: 'Please make the food less spicy.', local: 'தயவுசெய்து காரம் குறைவாக வையுங்கள்.', pronounce: 'Dayavuseythu kaaram kuraivaaga vaiyungal.' },
          { en: 'Please give fresh drinking water.', local: 'குடிநீர் கொடுங்கள்.', pronounce: 'Kudineer kodungal.' }
        ]
      },
      {
        title: 'Hotel & Assistance',
        phrases: [
          { en: 'I have a hotel room reservation.', local: 'எனக்கு இங்கே அறை முன்பதிவு உள்ளது.', pronounce: 'Enakku inge arai munpathivu ullathu.' },
          { en: 'Can you help with our luggage?', local: 'எங்கள் சாமான்களை கொண்டு செல்ல உதவ முடியுமா?', pronounce: 'Engal saamaankalai kondu sella uthava mudiyuma?' },
          { en: 'Where is the nearest hospital or medical store?', local: 'அருகிலுள்ள மருத்துவமனை எங்கே உள்ளது?', pronounce: 'Arugilulla maruthuvamanai enge ullathu?' }
        ]
      }
    ]
  },
  bn: {
    langName: 'Bengali (বাংলা)',
    categories: [
      {
        title: 'Driver & Transport',
        phrases: [
          { en: 'Please take me to this hotel address.', local: 'দয়া করে আমাকে এই হোটেলের ঠিকানায় নিয়ে চলুন।', pronounce: 'Doya kore amake ei hoteler thikanay niye cholun.' },
          { en: 'How much will the fare be?', local: 'ভাড়া কত হবে?', pronounce: 'Bhara koto hobe?' },
          { en: 'Please wait here for 5 minutes.', local: 'দয়া করে এখানে ৫ মিনিট অপেক্ষা করুন।', pronounce: 'Doya kore ekhane paach minute opekkha korun.' }
        ]
      },
      {
        title: 'Food & Dining',
        phrases: [
          { en: 'Is pure vegetarian food available here?', local: 'এখানে কি শুদ্ধ নিরামিষ খাবার পাওয়া যাবে?', pronounce: 'Ekhane ki shuddho niramish khabar paoa jabe?' },
          { en: 'Please bring less spicy food.', local: 'দয়া করে কম ঝালের খাবার দিন।', pronounce: 'Doya kore kom jhaler khabar din.' },
          { en: 'Please give us bottled drinking water.', local: 'দয়া করে আমাদের বোতলের জল দিন।', pronounce: 'Doya kore amader botoler jol din.' }
        ]
      },
      {
        title: 'Help & Emergency',
        phrases: [
          { en: 'I have a hotel room reservation.', local: 'আমার নামে একটি রুম বুকিং আছে।', pronounce: 'Amar name ekti room booking ache.' },
          { en: 'Where is the nearest doctor or medical shop?', local: 'কাছের ওষুধের দোকান কোথায়?', pronounce: 'Kacher oushodher dokan kothay?' },
          { en: 'Please call a doctor urgently.', local: 'দয়া করে জরুরি একজন ডাক্তার ডাকুন।', pronounce: 'Doya kore joruri ekjon daktar dakun.' }
        ]
      }
    ]
  }
};

const REVIEWS = [
  {
    name: 'Rajesh & Sunita Sharma',
    city: 'Pune, Maharashtra',
    tour: 'Amazing Kashmir Paradise',
    stars: 5,
    date: 'August 2026',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    text: 'Traveling with elderly parents can be stressful, but TravelEase managed everything flawlessly! Delicious pure-veg Jain meals on time, dedicated tour manager, and the houseboat stay in Srinagar was unforgettable.'
  },
  {
    name: 'Vikram Mehta',
    city: 'Ahmedabad, Gujarat',
    tour: 'European Grandeur: Paris & Swiss Alps',
    stars: 5,
    date: 'July 2026',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    text: 'Clear transparent pricing with zero surprise charges. The Mt Titlis excursion and Indian dinners in Paris felt right at home. Truly the best holiday of our lives.'
  },
  {
    name: 'Pooja Iyer & Friends',
    city: 'Bengaluru, Karnataka',
    tour: 'Northeast India & Meghalaya',
    stars: 5,
    date: 'May 2026',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    text: 'The Living Root Bridge trek and Dawki river boating were out of this world! Excellent local guides and very comfortable tempo travellers throughout the hills.'
  }
];

// ==========================================================================
// 2. Application State Management
// ==========================================================================

const AppState = {
  activeDestCategory: 'India',
  tours: [...GROUP_TOURS],
  filteredTours: [...GROUP_TOURS],
  filters: {
    budget: [],
    region: 'all',
    duration: [],
    tourType: [],
    month: 'all',
    minRating: 0
  },
  searchQuery: '',
  searchDate: '',
  searchGuests: 2,
  sortOption: 'recommended',
  savedTrips: JSON.parse(localStorage.getItem('travelease_saved_trips') || '[]'),
  currentSelectedTour: null,
  activeLanguage: 'hi',
  phraseSearch: '',
  phraseCategory: 'all',
  currentUser: JSON.parse(localStorage.getItem('travelease_current_user') || 'null')
};

// ==========================================================================
// 3. UI Helper Utilities
// ==========================================================================

function toIsoDateLocal(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatTourDepartureDate(d) {
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function getUpcomingTourDates(tour) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const validExisting = (tour.departureDates || []).filter(str => {
    const parsed = Date.parse(str);
    return !Number.isNaN(parsed) && new Date(parsed) >= today;
  });

  if (validExisting.length >= 4) {
    return validExisting;
  }

  // Generate real upcoming departure dates relative to today so dates are never expired
  const tourSeed = (tour.code || tour.id || '').split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const firstOffsetDays = 4 + (tourSeed % 9);
  const intervalDays = tour.durationDays <= 4 ? 7 : 12;
  const generated = [...validExisting];

  for (let i = 0; generated.length < 4; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + firstOffsetDays + (i * intervalDays));
    const label = formatTourDepartureDate(d);
    if (!generated.includes(label)) {
      generated.push(label);
    }
  }
  return generated;
}

function refreshDynamicTourDatesAndInputs() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayIso = toIsoDateLocal(today);

  const plus7 = new Date(today);
  plus7.setDate(today.getDate() + 7);
  const plus7Iso = toIsoDateLocal(plus7);

  // Sync hero departure date input to real upcoming date
  const heroDate = document.getElementById('heroDateInput');
  if (heroDate) {
    heroDate.min = todayIso;
    if (!heroDate.value || heroDate.value < todayIso) {
      heroDate.value = plus7Iso;
    }
  }

  // Refresh every tour's upcoming departure dates relative to today
  GROUP_TOURS.forEach(tour => {
    const upcoming = getUpcomingTourDates(tour);
    tour.departureDates = upcoming;
    const months = upcoming.map(ds => {
      const p = Date.parse(ds);
      return !Number.isNaN(p) ? new Date(p).toLocaleString('en-US', { month: 'long' }) : '';
    }).filter(Boolean);
    if (months.length > 0) {
      tour.upcomingMonths = [...new Set(months)];
      tour.travelMonth = months[0];
    }
  });

  // Populate Travel Month filter dynamically with upcoming 5 months
  const monthSelect = document.getElementById('filterMonthSelect');
  if (monthSelect) {
    const currentVal = monthSelect.value;
    const monthOpts = ['<option value="all">Any Travel Month</option>'];
    for (let m = 0; m < 6; m++) {
      const d = new Date(today.getFullYear(), today.getMonth() + m, 1);
      const mName = d.toLocaleString('en-US', { month: 'long' });
      const yNum = d.getFullYear();
      monthOpts.push(`<option value="${mName}">${mName} ${yNum}</option>`);
    }
    monthSelect.innerHTML = monthOpts.join('');
    if (Array.from(monthSelect.options).some(o => o.value === currentVal)) {
      monthSelect.value = currentVal;
    }
  }
}

function formatINR(number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(number);
}

function saveToLocalStorage() {
  localStorage.setItem('travelease_saved_trips', JSON.stringify(AppState.savedTrips));
  updateSavedBadgeCount();
}

function updateSavedBadgeCount() {
  const badge = document.getElementById('savedCountBadge');
  if (badge) {
    badge.textContent = AppState.savedTrips.length;
  }
}

// ==========================================================================
// 4. Render Destination Cards
// ==========================================================================

function renderDestinations() {
  const container = document.getElementById('destinationsGrid');
  if (!container) return;

  const filtered = DESTINATIONS.filter(item => {
    if (AppState.activeDestCategory === 'India') return item.category.includes('India');
    if (AppState.activeDestCategory === 'International') return item.category.includes('International');
    return item.category.includes(AppState.activeDestCategory);
  });

  container.innerHTML = filtered.map(dest => {
    const isSaved = AppState.savedTrips.some(s => s.id === dest.id);
    return `
      <div class="destination-card" data-id="${dest.id}">
        <div class="dest-img-wrap">
          <img src="${dest.image}" alt="${dest.name}" loading="lazy">
          <span class="dest-tag-badge">${dest.tag}</span>
          <button class="dest-save-btn ${isSaved ? 'saved' : ''}" onclick="toggleSaveTrip('${dest.id}', 'dest')" aria-label="Save Destination">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <div class="dest-content">
          <h3 class="dest-name">${dest.name}</h3>
          <p class="dest-desc">${dest.description}</p>
          <div class="dest-footer">
            <div>
              <span class="dest-price-label">Starting from</span>
              <div class="dest-price">${formatINR(dest.startingPrice)}</div>
            </div>
            <button class="btn btn-outline-primary btn-sm" onclick="filterToursByDestName('${dest.name}')">Explore Tours</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================================================
// 5. Render Group Tours Marketplace & Tour Cards (Kesari Architecture)
// ==========================================================================

function renderGroupTours() {
  const container = document.getElementById('toursListGrid');
  const countEl = document.getElementById('toursResultCount');
  if (!container) return;

  if (countEl) {
    countEl.textContent = `${AppState.filteredTours.length} Group Tours Available`;
  }

  if (AppState.filteredTours.length === 0) {
    container.innerHTML = `
      <div style="background:#fff; padding:3rem; border-radius:16px; text-align:center; border:1px solid #e2e8f0;">
        <div style="font-size:2.5rem; margin-bottom:1rem;">🏖️</div>
        <h3 style="font-size:1.25rem; font-weight:700; margin-bottom:0.5rem;">No Tours Match Your Criteria</h3>
        <p style="color:#64748b; margin-bottom:1.5rem;">Try relaxing budget filters or clearing selected travel months.</p>
        <button class="btn btn-primary" onclick="resetAllFilters()">Clear All Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = AppState.filteredTours.map(tour => {
    const isSaved = AppState.savedTrips.some(s => s.id === tour.id);
    const stopsPills = tour.routeStops.map(stop => `<span class="route-stop-pill">${stop}</span>`).join(' • ');
    const datesPills = tour.departureDates.slice(0, 3).map(d => `<span class="date-pill">${d}</span>`).join('');

    return `
      <article class="tour-card-horizontal" data-id="${tour.id}">
        <div class="tour-card-media">
          <img src="${tour.image}" alt="${tour.title}" loading="lazy">
          <div class="tour-badge-strip">
            <span class="badge ${tour.badgeClass}">${tour.badge}</span>
            <span class="badge" style="background:rgba(0,0,0,0.6); color:#fff;">Code: ${tour.code}</span>
          </div>
          <button class="tour-save-icon-btn ${isSaved ? 'saved' : ''}" onclick="toggleSaveTrip('${tour.id}', 'tour')" aria-label="Save Tour">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="${isSaved ? '#ef4444' : 'none'}" stroke="${isSaved ? '#ef4444' : 'currentColor'}" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <div class="tour-card-body">
          <div>
            <div class="tour-header-meta">
              <span class="tour-duration-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                ${tour.durationLabel}
              </span>
              <div class="tour-rating-wrap">
                ★ <strong>${tour.rating}</strong> <span style="color:#78350f; font-size:0.75rem;">(${tour.reviewsCount} reviews)</span>
              </div>
            </div>

            <h3 class="tour-title">${tour.title}</h3>
            
            <div class="tour-route-stops">
              <span style="font-weight:700; color:#0f172a;">Route:</span> ${stopsPills}
            </div>

            <!-- Inclusions Icons Row (Hotel, Meals, Transport, Sightseeing, Guide) -->
            <div class="tour-inclusions-row">
              <div class="inclusion-item" title="Star Hotels Included">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-3"></path></svg>
                <span>Hotels</span>
              </div>
              <div class="inclusion-item" title="All Meals Buffet (Veg / Jain available)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
                <span>Meals</span>
              </div>
              <div class="inclusion-item" title="Sanitized AC Transport">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                <span>Transport</span>
              </div>
              <div class="inclusion-item" title="Monument & Sightseeing Admissions">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>
                <span>Sightseeing</span>
              </div>
              <div class="inclusion-item" title="Experienced Friendly Tour Manager">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                <span>Guide</span>
              </div>
            </div>

            <!-- Departures preview -->
            <div class="tour-departures-preview">
              <span class="departure-label">Upcoming Departures:</span>
              ${datesPills}
            </div>
          </div>

          <!-- Bottom Pricing and CTA -->
          <div class="tour-card-bottom">
            <div class="tour-pricing-block">
              <span class="price-sub">Starting from / person</span>
              <span class="price-main">${formatINR(tour.price)}</span>
              <span class="price-meta">+ 5% GST & TCS as applicable</span>
            </div>

            <div class="tour-actions-group">
              <button class="btn btn-outline" onclick="openTourDetails('${tour.id}')">View Details</button>
              <button class="btn btn-primary" onclick="openBookingDrawer('${tour.id}')">Book Now</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ==========================================================================
// 6. Advanced Filters & Sorting Logic
// ==========================================================================

function applyTourFilters() {
  let list = [...GROUP_TOURS];

  // Budget Filter
  const selectedBudgets = Array.from(document.querySelectorAll('input[name="filter-budget"]:checked')).map(cb => cb.value);
  if (selectedBudgets.length > 0) {
    list = list.filter(t => {
      return selectedBudgets.some(b => {
        if (b === 'b1') return t.price >= 10000 && t.price <= 25000;
        if (b === 'b2') return t.price > 25000 && t.price <= 50000;
        if (b === 'b3') return t.price > 50000 && t.price <= 100000;
        if (b === 'b4') return t.price > 100000;
        return false;
      });
    });
  }

  // Region Filter (Domestic vs International)
  const regionVal = document.querySelector('input[name="filter-region"]:checked')?.value || 'all';
  if (regionVal !== 'all') {
    list = list.filter(t => t.region.toLowerCase() === regionVal.toLowerCase());
  }

  // Duration Filter
  const selectedDurations = Array.from(document.querySelectorAll('input[name="filter-duration"]:checked')).map(cb => cb.value);
  if (selectedDurations.length > 0) {
    list = list.filter(t => {
      return selectedDurations.some(d => {
        if (d === 'd1') return t.durationDays <= 4;
        if (d === 'd2') return t.durationDays >= 5 && t.durationDays <= 7;
        if (d === 'd3') return t.durationDays >= 8 && t.durationDays <= 12;
        if (d === 'd4') return t.durationDays > 12;
        return false;
      });
    });
  }

  // Tour Type Filter
  const selectedTypes = Array.from(document.querySelectorAll('input[name="filter-type"]:checked')).map(cb => cb.value);
  if (selectedTypes.length > 0) {
    list = list.filter(t => selectedTypes.includes(t.type));
  }

  // Month Filter
  const monthVal = document.getElementById('filterMonthSelect')?.value || 'all';
  if (monthVal !== 'all') {
    list = list.filter(t => {
      const target = monthVal.toLowerCase();
      if (Array.isArray(t.upcomingMonths)) {
        return t.upcomingMonths.some(m => m.toLowerCase() === target);
      }
      return t.travelMonth.toLowerCase() === target;
    });
  }

  // Star Rating Filter
  const minRatingVal = parseFloat(document.querySelector('input[name="filter-rating"]:checked')?.value || '0');
  if (minRatingVal > 0) {
    list = list.filter(t => t.rating >= minRatingVal);
  }

  // Search Query filter
  if (AppState.searchQuery.trim() !== '') {
    const q = AppState.searchQuery.toLowerCase();
    list = list.filter(t => 
      t.title.toLowerCase().includes(q) || 
      t.destination.toLowerCase().includes(q) || 
      t.routeStops.some(s => s.toLowerCase().includes(q))
    );
  }

  // Sorting
  const sort = document.getElementById('tourSortSelect')?.value || AppState.sortOption;
  if (sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (sort === 'duration') {
    list.sort((a, b) => a.durationDays - b.durationDays);
  } else if (sort === 'popular') {
    list.sort((a, b) => b.travellersCount - a.travellersCount);
  } else {
    // Recommended
    list.sort((a, b) => (b.rating * b.reviewsCount) - (a.rating * a.reviewsCount));
  }

  AppState.filteredTours = list;
  renderGroupTours();
}

function resetAllFilters() {
  document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
  const allRegionRadio = document.querySelector('input[name="filter-region"][value="all"]');
  if (allRegionRadio) allRegionRadio.checked = true;
  const allRatingRadio = document.querySelector('input[name="filter-rating"][value="0"]');
  if (allRatingRadio) allRatingRadio.checked = true;
  const monthSelect = document.getElementById('filterMonthSelect');
  if (monthSelect) monthSelect.value = 'all';

  AppState.searchQuery = '';
  const searchInp = document.getElementById('heroSearchInput');
  if (searchInp) searchInp.value = '';

  applyTourFilters();
}

function filterToursByDestName(destName) {
  AppState.searchQuery = destName;
  const searchInp = document.getElementById('heroSearchInput');
  if (searchInp) searchInp.value = destName;
  
  applyTourFilters();
  
  const target = document.getElementById('group-tours');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

// ==========================================================================
// 7. Tour Details Modal & Booking Flow
// ==========================================================================

function openTourDetails(tourId) {
  const tour = GROUP_TOURS.find(t => t.id === tourId);
  if (!tour) return;

  AppState.currentSelectedTour = tour;

  const modal = document.getElementById('tourDetailsModal');
  const titleEl = document.getElementById('modalTourTitle');
  const leadImg = document.getElementById('modalLeadImage');
  const subImg1 = document.getElementById('modalSubImage1');
  const subImg2 = document.getElementById('modalSubImage2');
  const priceEl = document.getElementById('modalStickyPrice');
  const durationEl = document.getElementById('modalDurationBadge');
  const ratingEl = document.getElementById('modalRatingBadge');
  const overviewEl = document.getElementById('modalOverviewText');
  const itineraryContainer = document.getElementById('modalItineraryAccordion');
  const inclusionsList = document.getElementById('modalInclusionsList');
  const exclusionsList = document.getElementById('modalExclusionsList');
  const hotelText = document.getElementById('modalHotelText');
  const transportText = document.getElementById('modalTransportText');
  const mealsText = document.getElementById('modalMealsText');
  const policyText = document.getElementById('modalPolicyText');
  const dateSelect = document.getElementById('modalBookingDepartureSelect');

  if (titleEl) titleEl.textContent = `${tour.title} (${tour.code})`;
  if (leadImg) leadImg.src = tour.gallery[0] || tour.image;
  if (subImg1) subImg1.src = tour.gallery[1] || tour.image;
  if (subImg2) subImg2.src = tour.gallery[2] || tour.image;
  if (priceEl) priceEl.textContent = formatINR(tour.price);
  if (durationEl) durationEl.textContent = tour.durationLabel;
  if (ratingEl) ratingEl.textContent = `★ ${tour.rating} (${tour.reviewsCount} reviews)`;
  if (overviewEl) overviewEl.textContent = tour.overview;

  // Itinerary
  if (itineraryContainer) {
    itineraryContainer.innerHTML = tour.itinerary.map((item, idx) => `
      <div class="timeline-day-card">
        <div class="timeline-day-header" onclick="toggleTimelineDay(this)">
          <div>
            <span class="day-badge-pill">Day ${item.day}</span>
            <span>${item.title}</span>
          </div>
          <span style="font-size:1.25rem; color:#64748b;">+</span>
        </div>
        <div class="timeline-day-content" style="${idx === 0 ? 'display:block;' : 'display:none;'}">
          <div class="day-time-slots">
            ${item.morning ? `<div class="time-slot"><span class="time-slot-tag">Morning</span><div>${item.morning}</div></div>` : ''}
            ${item.afternoon ? `<div class="time-slot"><span class="time-slot-tag">Afternoon</span><div>${item.afternoon}</div></div>` : ''}
            ${item.evening ? `<div class="time-slot"><span class="time-slot-tag">Evening</span><div>${item.evening}</div></div>` : ''}
          </div>
        </div>
      </div>
    `).join('');
  }

  // Inclusions & Exclusions
  if (inclusionsList) {
    inclusionsList.innerHTML = tour.inclusions.map(inc => `
      <li>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>${inc}</span>
      </li>
    `).join('');
  }

  if (exclusionsList) {
    exclusionsList.innerHTML = tour.exclusions.map(exc => `
      <li>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        <span>${exc}</span>
      </li>
    `).join('');
  }

  if (hotelText) hotelText.textContent = tour.hotelDetails;
  if (transportText) transportText.textContent = tour.transportDetails;
  if (mealsText) mealsText.textContent = tour.mealsDetails;
  if (policyText) policyText.textContent = tour.cancellationPolicy;

  // Populate Departure dates selector
  if (dateSelect) {
    dateSelect.innerHTML = tour.departureDates.map(d => `<option value="${d}">${d}</option>`).join('');
  }

  updateModalBookingPriceBreakdown();

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeTourDetails() {
  const modal = document.getElementById('tourDetailsModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}

function toggleTimelineDay(headerEl) {
  const content = headerEl.nextElementSibling;
  const isExpanded = content.style.display === 'block';
  content.style.display = isExpanded ? 'none' : 'block';
  headerEl.querySelector('span:last-child').textContent = isExpanded ? '+' : '−';
}

function switchDetailsTab(tabName, btnEl) {
  document.querySelectorAll('.details-tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));

  btnEl.classList.add('active');
  const targetPane = document.getElementById(`tab-${tabName}`);
  if (targetPane) targetPane.classList.add('active');
}

function updateGuestCount(type, delta) {
  const countEl = document.getElementById(`modalGuestCount-${type}`);
  if (!countEl) return;
  let current = parseInt(countEl.textContent, 10);
  current = Math.max(type === 'adults' ? 1 : 0, current + delta);
  countEl.textContent = current;
  updateModalBookingPriceBreakdown();
}

function updateModalBookingPriceBreakdown() {
  if (!AppState.currentSelectedTour) return;
  const adults = parseInt(document.getElementById('modalGuestCount-adults')?.textContent || '2', 10);
  const children = parseInt(document.getElementById('modalGuestCount-children')?.textContent || '0', 10);

  const baseRate = AppState.currentSelectedTour.price;
  const childRate = Math.round(baseRate * 0.75); // 75% for children
  const subtotal = (adults * baseRate) + (children * childRate);
  const gst = Math.round(subtotal * 0.05); // 5% GST
  const grandTotal = subtotal + gst;

  const baseSummaryEl = document.getElementById('modalBreakdownSubtotal');
  const gstSummaryEl = document.getElementById('modalBreakdownGST');
  const grandTotalEl = document.getElementById('modalBreakdownGrandTotal');

  if (baseSummaryEl) baseSummaryEl.textContent = formatINR(subtotal);
  if (gstSummaryEl) gstSummaryEl.textContent = formatINR(gst);
  if (grandTotalEl) grandTotalEl.textContent = formatINR(grandTotal);
}

// ==========================================================================
// 8. Interactive AI Trip Planner & Route Comparison Matrix
// ==========================================================================

function generateCustomPlan() {
  const dest = document.getElementById('plannerDestinationSelect').value;
  const days = parseInt(document.getElementById('plannerDaysSelect').value, 10);
  const travellers = parseInt(document.getElementById('plannerTravellersInput').value || '2', 10);
  const budget = document.getElementById('plannerBudgetSelect').value;
  const interest = document.getElementById('plannerInterestSelect').value;
  const pace = document.getElementById('plannerPaceSelect').value;
  const preferredTransport = document.getElementById('plannerTransportSelect').value;

  const resultsBlock = document.getElementById('generatedPlanResults');
  if (!resultsBlock) return;

  // Build Route Options Matrix for this corridor
  renderRouteOptions(dest);

  // Generate Day-by-Day schedule
  const daysContainer = document.getElementById('planDaysContainer');
  let daysHTML = '';

  for (let i = 1; i <= days; i++) {
    const morningAction = i === 1 
      ? `Arrival at ${dest} airport/railway junction. Check into your hotel & refresh.`
      : `Morning sightseeing of top historic & scenic landmarks in ${dest} with morning tea.`;
    
    const afternoonAction = `Curated lunch at a top-rated local dining spot. Afternoon guided visit focused on ${interest}.`;
    const eveningAction = i === days 
      ? `Farewell evening dinner and transfer for your return journey.`
      : `Evening bazaar stroll, leisure café stop, and authentic regional dinner.`;

    daysHTML += `
      <div class="plan-day-block">
        <div class="plan-day-top">
          <div><span class="day-badge-pill">Day ${i}</span> Day in ${dest}</div>
          <span style="font-size:0.875rem; color:#475569; font-weight:600;">Pace: ${pace}</span>
        </div>
        <div class="plan-day-body">
          <div>
            <div class="slot-box">
              <div class="slot-title">🌅 Morning</div>
              <p style="font-size:0.9375rem; color:#334155;">${morningAction}</p>
            </div>
            <div class="slot-box">
              <div class="slot-title">☀️ Afternoon</div>
              <p style="font-size:0.9375rem; color:#334155;">${afternoonAction}</p>
            </div>
            <div class="slot-box">
              <div class="slot-title">🌙 Evening</div>
              <p style="font-size:0.9375rem; color:#334155;">${eveningAction}</p>
            </div>
          </div>

          <div class="plan-side-meta">
            <div>
              <strong style="font-size:0.8125rem; color:#1e3a8a; text-transform:uppercase;">Recommended Hotel:</strong>
              <div style="font-weight:700; font-size:0.9375rem;">Grand ${dest} Heritage Resort (4★)</div>
            </div>
            <div>
              <strong style="font-size:0.8125rem; color:#059669; text-transform:uppercase;">Food & Dining:</strong>
              <div style="font-size:0.875rem; color:#475569;">Pure vegetarian & Jain options guaranteed at curated restaurants.</div>
            </div>
            <div>
              <strong style="font-size:0.8125rem; color:#ea580c; text-transform:uppercase;">Estimated Day Spend:</strong>
              <div style="font-size:1.1rem; font-weight:800; color:#ea580c;">₹${Math.round((days * 4500) / days)} / day</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  daysContainer.innerHTML = daysHTML;

  // Summary header
  document.getElementById('planSummaryDest').textContent = dest;
  document.getElementById('planSummaryMeta').textContent = `${days} Days • ${travellers} Travellers • ${interest} • Budget: ${budget}`;
  document.getElementById('planEstimatedTotalCost').textContent = formatINR(days * 4800 * travellers);

  resultsBlock.classList.add('active');
  resultsBlock.scrollIntoView({ behavior: 'smooth' });
}

function renderRouteOptions(dest) {
  const container = document.getElementById('routeOptionsGrid');
  if (!container) return;

  const routes = [
    {
      mode: 'Flight (Airways)',
      icon: '✈️',
      duration: '2h 15m (Non-stop)',
      cost: '₹5,500 – ₹7,800',
      transfers: '0 transfers',
      convenience: 'Fastest & Recommended',
      badgeClass: 'badge-fastest',
      isRecommended: true
    },
    {
      mode: 'Train (Vande Bharat / Express)',
      icon: '🚆',
      duration: '8h 30m',
      cost: '₹1,850 – ₹3,200',
      transfers: 'Direct AC Chair Car / 2nd AC',
      convenience: 'Scenic & Comfortable',
      badgeClass: 'badge-scenic',
      isRecommended: false
    },
    {
      mode: 'Volvo / Sleeper Bus',
      icon: '🚌',
      duration: '11h 45m (Overnight)',
      cost: '₹1,200 – ₹1,800',
      transfers: '1 rest stop',
      convenience: 'Budget Friendly',
      badgeClass: 'badge-budget',
      isRecommended: false
    },
    {
      mode: 'Private AC Cab',
      icon: '🚗',
      duration: '9h 00m via Expressway',
      cost: '₹9,500 (Full Car)',
      transfers: 'Doorstep pickup',
      convenience: 'Maximum Flexibility',
      badgeClass: 'badge-flexible',
      isRecommended: false
    }
  ];

  container.innerHTML = routes.map(r => `
    <div class="route-card ${r.isRecommended ? 'recommended' : ''}">
      <span class="route-convenience-badge ${r.badgeClass}">${r.convenience}</span>
      <div class="route-mode-header">
        <span>${r.icon}</span>
        <span>${r.mode}</span>
      </div>
      <div style="margin-top:0.5rem;">
        <div class="route-stat-line">
          <span>Travel Time:</span>
          <strong>${r.duration}</strong>
        </div>
        <div class="route-stat-line">
          <span>Approx Cost:</span>
          <strong style="color:#ea580c;">${r.cost}</strong>
        </div>
        <div class="route-stat-line">
          <span>Transfers:</span>
          <span>${r.transfers}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ==========================================================================
// 9. Saved Trips & Compare Feature
// ==========================================================================

function toggleSaveTrip(id, type) {
  const index = AppState.savedTrips.findIndex(item => item.id === id);
  if (index > -1) {
    AppState.savedTrips.splice(index, 1);
  } else {
    if (type === 'tour') {
      const tour = GROUP_TOURS.find(t => t.id === id);
      if (tour) {
        AppState.savedTrips.push({
          id: tour.id,
          type: 'tour',
          title: tour.title,
          price: tour.price,
          duration: tour.durationLabel,
          image: tour.image,
          rating: tour.rating
        });
      }
    } else {
      const dest = DESTINATIONS.find(d => d.id === id);
      if (dest) {
        AppState.savedTrips.push({
          id: dest.id,
          type: 'destination',
          title: dest.name,
          price: dest.startingPrice,
          duration: 'Custom Duration',
          image: dest.image,
          rating: dest.rating
        });
      }
    }
  }

  saveToLocalStorage();
  renderDestinations();
  renderGroupTours();
  renderSavedTripsDrawer();
}

function renderSavedTripsDrawer() {
  const container = document.getElementById('savedTripsList');
  if (!container) return;

  if (AppState.savedTrips.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:3rem 1rem; color:#64748b;">
        <div style="font-size:2rem; margin-bottom:0.75rem;">📑</div>
        <h4 style="font-weight:700; color:#0f172a; margin-bottom:0.35rem;">No Saved Items Yet</h4>
        <p style="font-size:0.875rem;">Click the heart icon on any tour or destination to save it for later comparison.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = AppState.savedTrips.map(item => `
    <div class="saved-item-card">
      <img src="${item.image}" alt="${item.title}" class="saved-item-thumb">
      <div class="saved-item-info">
        <h4 class="saved-item-title">${item.title}</h4>
        <div style="font-size:0.75rem; color:#64748b;">${item.duration} • ★ ${item.rating}</div>
        <div class="saved-item-price">${formatINR(item.price)}</div>
      </div>
      <button class="remove-saved-btn" onclick="toggleSaveTrip('${item.id}', '${item.type}')" title="Remove from saved">
        ✕
      </button>
    </div>
  `).join('');
}

function openSavedDrawer() {
  renderSavedTripsDrawer();
  const drawer = document.getElementById('savedTripsDrawer');
  if (drawer) drawer.classList.add('active');
}

function closeSavedDrawer() {
  const drawer = document.getElementById('savedTripsDrawer');
  if (drawer) drawer.classList.remove('active');
}

function openCompareModal() {
  const savedTours = AppState.savedTrips.filter(s => s.type === 'tour');
  if (savedTours.length < 2) {
    alert('Please save at least 2 tours to compare them side-by-side.');
    return;
  }

  const modal = document.getElementById('compareTripsModal');
  const container = document.getElementById('comparisonTableContainer');
  if (!container) return;

  const fullTours = savedTours.map(s => GROUP_TOURS.find(t => t.id === s.id)).filter(Boolean);

  let html = `
    <table class="comparison-table">
      <thead>
        <tr>
          <th style="width:200px;">Features</th>
          ${fullTours.map(t => `<th><strong>${t.title}</strong><br><span style="font-size:0.8125rem; color:#64748b;">${t.code}</span></th>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Price / Person</strong></td>
          ${fullTours.map(t => `<td style="color:#ea580c; font-weight:800; font-size:1.1rem;">${formatINR(t.price)}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Duration</strong></td>
          ${fullTours.map(t => `<td>${t.durationLabel}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Rating</strong></td>
          ${fullTours.map(t => `<td>★ ${t.rating} (${t.reviewsCount} reviews)</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Route Highlights</strong></td>
          ${fullTours.map(t => `<td>${t.routeStops.join(' • ')}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Meals Included</strong></td>
          ${fullTours.map(t => `<td>${t.mealsDetails}</td>`).join('')}
        </tr>
        <tr>
          <td><strong>Actions</strong></td>
          ${fullTours.map(t => `<td><button class="btn btn-primary btn-sm" onclick="openBookingDrawer('${t.id}')">Book This Tour</button></td>`).join('')}
        </tr>
      </tbody>
    </table>
  `;

  container.innerHTML = html;
  modal.classList.add('active');
}

function closeCompareModal() {
  const modal = document.getElementById('compareTripsModal');
  if (modal) modal.classList.remove('active');
}

// ==========================================================================
// 10. Indian Language Phrases & "Show This to Someone" Flashcard Modal
// ==========================================================================

const LANG_VOICE_MAP = {
  hi: { code: 'hi-IN', name: 'Hindi' },
  mr: { code: 'mr-IN', fallbackCode: 'hi-IN', name: 'Marathi' },
  gu: { code: 'gu-IN', fallbackCode: 'hi-IN', name: 'Gujarati' },
  ta: { code: 'ta-IN', name: 'Tamil' },
  bn: { code: 'bn-IN', name: 'Bengali' }
};

let activeFlashcardState = {
  local: '',
  en: '',
  pronounce: '',
  lang: 'hi'
};

// Prime speech synthesis voices
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

function speakPhrase(text, langKey, visualEl) {
  if (!('speechSynthesis' in window)) {
    alert('Speech synthesis audio is not supported in this browser environment.');
    return;
  }

  // Cancel any ongoing speech to prevent queue deadlock in Chrome/Edge
  window.speechSynthesis.cancel();

  const cleanText = (text || '').trim();
  if (!cleanText) return;

  const langConfig = LANG_VOICE_MAP[langKey] || { code: 'hi-IN', name: 'Hindi' };
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = langConfig.code;
  utterance.rate = 0.85; // Slightly measured rate for clear traveler comprehension
  utterance.pitch = 1.0;

  // Attempt to select the most appropriate native voice
  try {
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
      const matchedVoice = voices.find(v => v.lang === langConfig.code || v.lang.replace('_', '-') === langConfig.code)
        || (langConfig.fallbackCode ? voices.find(v => v.lang === langConfig.fallbackCode || v.lang.replace('_', '-') === langConfig.fallbackCode) : null)
        || voices.find(v => v.lang.toLowerCase().startsWith(langKey));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
    }
  } catch (e) {
    console.warn('Voice matching error:', e);
  }

  if (visualEl) {
    visualEl.classList.add('is-speaking');
  }

  utterance.onstart = () => {
    if (visualEl) visualEl.classList.add('is-speaking');
  };

  utterance.onend = () => {
    if (visualEl) visualEl.classList.remove('is-speaking');
  };

  utterance.onerror = () => {
    if (visualEl) visualEl.classList.remove('is-speaking');
  };

  window.speechSynthesis.speak(utterance);
}

// Global legacy alias for direct onclick compatibility
function speakText(text) {
  speakPhrase(text, AppState.activeLanguage || 'hi', null);
}

function switchLanguage(langCode, btnEl) {
  AppState.activeLanguage = langCode;
  document.querySelectorAll('.lang-pill-btn').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  renderPhrasebook();
}

function handlePhraseSearch(query) {
  AppState.phraseSearch = query;
  const clearBtn = document.getElementById('phraseSearchClear');
  if (clearBtn) {
    clearBtn.style.display = query ? 'block' : 'none';
  }
  renderPhrasebook();
}

function clearPhraseSearch() {
  AppState.phraseSearch = '';
  const input = document.getElementById('phraseSearchInput');
  if (input) input.value = '';
  const clearBtn = document.getElementById('phraseSearchClear');
  if (clearBtn) clearBtn.style.display = 'none';
  renderPhrasebook();
}

function filterPhraseCategory(categoryKey, btnEl) {
  AppState.phraseCategory = categoryKey;
  document.querySelectorAll('.phrase-cat-pill').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderPhrasebook();
}

function renderPhrasebook() {
  const container = document.getElementById('phrasesCategoryGrid');
  if (!container) return;

  const activeLang = AppState.activeLanguage || 'hi';
  const data = PHRASEBOOK[activeLang] || PHRASEBOOK.hi;
  const query = (AppState.phraseSearch || '').toLowerCase().trim();
  const selectedCat = AppState.phraseCategory || 'all';

  let categoriesToRender = data.categories;

  // Filter by category pill if selected
  if (selectedCat !== 'all') {
    categoriesToRender = categoriesToRender.filter(cat => {
      const titleLower = cat.title.toLowerCase();
      if (selectedCat === 'driver') return titleLower.includes('driver') || titleLower.includes('taxi') || titleLower.includes('transport');
      if (selectedCat === 'food') return titleLower.includes('food') || titleLower.includes('dining');
      if (selectedCat === 'hotel') return titleLower.includes('hotel') || titleLower.includes('assistance') || titleLower.includes('emergency') || titleLower.includes('directions') || titleLower.includes('help');
      return true;
    });
  }

  // Filter by search query if present
  if (query) {
    categoriesToRender = categoriesToRender.map(cat => ({
      ...cat,
      phrases: cat.phrases.filter(phrase => 
        phrase.en.toLowerCase().includes(query) ||
        phrase.local.toLowerCase().includes(query) ||
        (phrase.pronounce && phrase.pronounce.toLowerCase().includes(query))
      )
    })).filter(cat => cat.phrases.length > 0);
  }

  if (categoriesToRender.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding:3rem 1.5rem; background:rgba(255,255,255,0.04); border-radius:14px; border:1px dashed rgba(255,255,255,0.15);">
        <div style="font-size:2rem; margin-bottom:0.5rem;">🔍</div>
        <div style="font-weight:700; font-size:1.15rem; color:#ffffff;">No matching phrases found</div>
        <p style="font-size:0.875rem; color:#94a3b8; margin:0.4rem 0 1.25rem 0;">Try searching for "hotel", "meter", "food", "water", or clear your filter.</p>
        <button class="btn btn-outline btn-sm" style="color:#ffffff; border-color:rgba(255,255,255,0.3);" onclick="clearPhraseSearch()">Clear Search Filter</button>
      </div>
    `;
    return;
  }

  container.innerHTML = categoriesToRender.map((cat, catIdx) => `
    <div class="phrase-category-column">
      <div class="category-header-badge">
        <h3 class="category-heading">${cat.title}</h3>
        <span class="category-count">${cat.phrases.length} phrases</span>
      </div>
      <div class="phrases-list">
        ${cat.phrases.map((phrase, pIdx) => {
          const cardId = `phrase-card-${catIdx}-${pIdx}`;
          const cleanLocal = escapeQuotes(phrase.local);
          const cleanEn = escapeQuotes(phrase.en);
          const cleanPronounce = escapeQuotes(phrase.pronounce || '');
          return `
            <div class="phrase-card" id="${cardId}">
              <div class="phrase-content-clickable" onclick="handlePhraseCardClick('${cleanLocal}', '${activeLang}', '${cardId}')" title="Tap anywhere on phrase to hear pronunciation">
                <div class="phrase-header-row">
                  <div class="phrase-english">"${phrase.en}"</div>
                  <span class="tap-hint-pill">🔊 Tap to hear</span>
                </div>
                <div class="phrase-local">${phrase.local}</div>
                <div class="phrase-pronounce">${phrase.pronounce}</div>
              </div>
              <div class="phrase-actions">
                <button class="show-card-btn" onclick="openFlashcard('${cleanLocal}', '${cleanEn}', '${cleanPronounce}', '${activeLang}')" title="Show large display card to someone">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="9" x2="15" y2="9"></line><line x1="9" y1="13" x2="15" y2="13"></line><line x1="9" y1="17" x2="11" y2="17"></line></svg>
                  <span>Show This to Someone</span>
                </button>
                <button class="phrase-listen-btn" onclick="handleListenBtnClick(event, '${cleanLocal}', '${activeLang}', this)" title="Pronounce phrase audio">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
                  <span>Listen</span>
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');
}

function handlePhraseCardClick(localText, langKey, cardId) {
  const cardEl = document.getElementById(cardId);
  speakPhrase(localText, langKey, cardEl);
}

function handleListenBtnClick(event, localText, langKey, btnEl) {
  if (event) event.stopPropagation();
  speakPhrase(localText, langKey, btnEl);
}

function escapeQuotes(str) {
  if (!str) return '';
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

function openFlashcard(bigText, englishSub, pronounceText, langKey) {
  activeFlashcardState = {
    local: bigText || '',
    en: englishSub || '',
    pronounce: pronounceText || '',
    lang: langKey || AppState.activeLanguage || 'hi'
  };

  const modal = document.getElementById('flashcardModal');
  const bigEl = document.getElementById('flashcardBigText');
  const subEl = document.getElementById('flashcardSubText');
  const pronounceEl = document.getElementById('flashcardPronounce');

  if (bigEl) bigEl.textContent = activeFlashcardState.local;
  if (subEl) subEl.textContent = activeFlashcardState.en ? `"${activeFlashcardState.en}"` : '';
  if (pronounceEl) {
    pronounceEl.textContent = activeFlashcardState.pronounce ? `Pronunciation: ${activeFlashcardState.pronounce}` : '';
    pronounceEl.style.display = activeFlashcardState.pronounce ? 'block' : 'none';
  }

  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeFlashcard() {
  const modal = document.getElementById('flashcardModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function handleFlashcardBackdropClick(event) {
  if (event.target.id === 'flashcardModal') {
    closeFlashcard();
  }
}

function speakCurrentFlashcard(btnEl) {
  if (activeFlashcardState.local) {
    speakPhrase(activeFlashcardState.local, activeFlashcardState.lang, btnEl);
  }
}

function copyFlashcardText(btnEl) {
  if (!activeFlashcardState.local) return;
  const targetText = activeFlashcardState.local;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(targetText).then(() => {
      showCopySuccess(btnEl);
    }).catch(() => {
      fallbackCopy(targetText, btnEl);
    });
  } else {
    fallbackCopy(targetText, btnEl);
  }
}

function fallbackCopy(text, btnEl) {
  const tempInput = document.createElement('textarea');
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
  showCopySuccess(btnEl);
}

function showCopySuccess(btnEl) {
  if (!btnEl) return;
  const origHTML = btnEl.innerHTML;
  btnEl.innerHTML = '<span>✓ Copied!</span>';
  btnEl.classList.add('copied-btn');
  setTimeout(() => {
    btnEl.innerHTML = origHTML;
    btnEl.classList.remove('copied-btn');
  }, 2000);
}

function showCustomFlashcard() {
  const input = document.getElementById('customPhraseInput');
  if (!input) return;
  const customText = input.value.trim();
  if (!customText) {
    input.focus();
    return;
  }
  openFlashcard(customText, 'Custom Traveler Note', '', AppState.activeLanguage || 'hi');
}

// Global Keyboard listener for Escape to dismiss modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const flashModal = document.getElementById('flashcardModal');
    if (flashModal && flashModal.classList.contains('active')) {
      closeFlashcard();
    }
    const authModal = document.getElementById('authModal');
    if (authModal && authModal.classList.contains('active')) {
      closeAuthModal();
    }
    if (typeof closeUserDropdown === 'function') {
      closeUserDropdown();
    }
  }
});

// ==========================================================================
// 11. Instant Booking & Reservation Drawer
// ==========================================================================

function openBookingDrawer(tourId, preferredDate, preferredGuests) {
  const tour = GROUP_TOURS.find(t => t.id === tourId);
  if (!tour) return;

  AppState.currentSelectedTour = tour;
  const modal = document.getElementById('bookingModal');
  const title = document.getElementById('bookModalTourTitle');
  const price = document.getElementById('bookModalRate');
  const departureSelect = document.getElementById('bookModalDateSelect');
  const guestsInput = document.getElementById('bookModalGuestsInput');

  const upcomingDates = getUpcomingTourDates(tour);
  if (title) title.textContent = tour.title;
  if (price) price.textContent = formatINR(tour.price);
  if (departureSelect) {
    departureSelect.innerHTML = upcomingDates.map(d => `<option value="${d}">${d}</option>`).join('');
    if (preferredDate && upcomingDates.includes(preferredDate)) {
      departureSelect.value = preferredDate;
    }
  }
  if (guestsInput && preferredGuests && Number(preferredGuests) >= 1) {
    guestsInput.value = String(preferredGuests);
  }

  updateBookingCalculation();
  if (modal) modal.classList.add('active');
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (modal) modal.classList.remove('active');
}

function updateBookingCalculation() {
  if (!AppState.currentSelectedTour) return;
  const guests = parseInt(document.getElementById('bookModalGuestsInput')?.value || '2', 10);
  const base = AppState.currentSelectedTour.price * guests;
  const gst = Math.round(base * 0.05);
  const total = base + gst;

  const totalEl = document.getElementById('bookModalTotalAmount');
  if (totalEl) totalEl.textContent = formatINR(total);
}

function submitBookingForm(e) {
  e.preventDefault();
  const name = document.getElementById('bookCustName').value;
  const phone = document.getElementById('bookCustPhone').value;
  const tour = AppState.currentSelectedTour;

  alert(`🎉 Thank You, ${name}! Your provisional booking request for "${tour.title}" has been registered successfully.\n\nOur Senior Tour Specialist will call you on ${phone} within 15 minutes with departure vouchers and seat confirmation.`);
  closeBookingModal();
}

// ==========================================================================
// 12. Reviews & FAQ Accordions
// ==========================================================================

function renderReviews() {
  const container = document.getElementById('reviewsGrid');
  if (!container) return;

  container.innerHTML = REVIEWS.map(r => `
    <div class="review-card">
      <div>
        <div class="review-stars">★★★★★</div>
        <p class="review-quote">"${r.text}"</p>
      </div>
      <div class="reviewer-meta">
        <img src="${r.avatar}" alt="${r.name}" class="reviewer-avatar">
        <div class="reviewer-info">
          <h4>
            ${r.name}
            <span class="verified-icon" title="Verified TravelEase Traveller">✓ Verified</span>
          </h4>
          <p>${r.city} • ${r.tour}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleFaqItem(itemEl) {
  const isActive = itemEl.classList.contains('active');
  document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));
  if (!isActive) {
    itemEl.classList.add('active');
  }
}

// ==========================================================================
// 13. Mobile Navigation & Event Listeners
// ==========================================================================

function toggleMobileNav() {
  const nav = document.getElementById('mainNavigation');
  if (nav) nav.classList.toggle('mobile-active');
}

function toggleMobileFilters() {
  const sidebar = document.getElementById('filterSidebar');
  if (sidebar) sidebar.classList.toggle('mobile-open');
}

// ==========================================================================
// 14. User Authentication & Profile Management
// ==========================================================================

function openAuthModal(tab = 'signin') {
  const modal = document.getElementById('authModal');
  if (!modal) return;

  // Reset auth flow every time modal opens
  resetAuthFlow();

  // If tab is 'register' or 'signin' for email mode, show email fallback
  if (tab === 'register') {
    showEmailFallback();
    switchAuthTab('register');
  } else {
    // Default: show step 1 (mobile OTP)
    hideEmailFallback();
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Focus phone input after animation
  setTimeout(() => {
    const phoneInput = document.getElementById('authPhoneInput');
    if (phoneInput && document.getElementById('authStep1').classList.contains('active')) {
      phoneInput.focus();
    }
  }, 300);

  // Set up focus trap
  setupAuthFocusTrap();
}

function closeAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  // Clean up timers
  clearAuthTimers();

  // Return focus to sign-in button
  const signInBtn = document.getElementById('signInBtn');
  if (signInBtn) {
    setTimeout(() => signInBtn.focus(), 100);
  }
}

function handleAuthBackdropClick(event) {
  if (event.target.id === 'authModal') {
    closeAuthModal();
  }
}

function switchAuthTab(tab) {
  const tabSignIn = document.getElementById('tabSignIn');
  const tabRegister = document.getElementById('tabRegister');
  const signInForm = document.getElementById('signInForm');
  const registerForm = document.getElementById('registerForm');
  const subtitle = document.getElementById('authSubtitleEmail');

  if (tab === 'register') {
    if (tabSignIn) tabSignIn.classList.remove('active');
    if (tabRegister) tabRegister.classList.add('active');
    if (signInForm) signInForm.style.display = 'none';
    if (registerForm) registerForm.style.display = 'block';
    if (subtitle) subtitle.textContent = 'Join TravelEase for exclusive Indian holiday packages & perks';
  } else {
    if (tabRegister) tabRegister.classList.remove('active');
    if (tabSignIn) tabSignIn.classList.add('active');
    if (registerForm) registerForm.style.display = 'none';
    if (signInForm) signInForm.style.display = 'block';
    if (subtitle) subtitle.textContent = 'Use your email and password';
  }
}

function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btnEl.textContent = '🙈';
  } else {
    input.type = 'password';
    btnEl.textContent = '👁️';
  }
}

function handleSignInSubmit(event) {
  event.preventDefault();
  const emailInput = document.getElementById('signInEmail');
  const emailVal = emailInput ? emailInput.value.trim() : '';
  
  if (!emailVal) return;

  let displayName = 'Traveller';
  if (emailVal.includes('@')) {
    const localPart = emailVal.split('@')[0];
    displayName = localPart.charAt(0).toUpperCase() + localPart.slice(1);
  } else if (/^\d+$/.test(emailVal)) {
    displayName = 'Guest (+91 ' + emailVal.slice(-4) + ')';
  } else {
    displayName = emailVal;
  }

  completeLogin({
    name: displayName,
    email: emailVal.includes('@') ? emailVal : `${emailVal}@mobile.user`,
    phone: /^\d+$/.test(emailVal) ? emailVal : '9820012345',
    provider: 'email'
  });
}

function handleRegisterSubmit(event) {
  event.preventDefault();
  const nameInput = document.getElementById('regFullName');
  const emailInput = document.getElementById('regEmail');
  const phoneInput = document.getElementById('regPhone');

  const nameVal = nameInput ? nameInput.value.trim() : 'Traveller';
  const emailVal = emailInput ? emailInput.value.trim() : 'user@example.com';
  const phoneVal = phoneInput ? phoneInput.value.trim() : '';

  completeLogin({
    name: nameVal,
    email: emailVal,
    phone: phoneVal,
    provider: 'email'
  });
}

function quickDemoLogin(name, email) {
  completeLogin({
    name: name,
    email: email,
    phone: '9820098200',
    provider: 'google'
  });
}

function completeLogin(userObj) {
  AppState.currentUser = userObj;
  localStorage.setItem('travelease_current_user', JSON.stringify(userObj));
  
  closeAuthModal();
  renderAuthState();
  showToast(`Welcome back, ${sanitizeText(userObj.name)}! Signed in successfully.`);
  
  // Pre-fill booking form details if present
  const bookNameInput = document.getElementById('bookCustName');
  const bookEmailInput = document.getElementById('bookCustEmail');
  const bookPhoneInput = document.getElementById('bookCustPhone');
  if (bookNameInput && !bookNameInput.value) bookNameInput.value = userObj.name;
  if (bookEmailInput && !bookEmailInput.value) bookEmailInput.value = userObj.email;
  if (bookPhoneInput && !bookPhoneInput.value && userObj.phone) bookPhoneInput.value = userObj.phone;
}

function handleSignOut() {
  const userName = AppState.currentUser ? AppState.currentUser.name : 'Traveller';
  AppState.currentUser = null;
  localStorage.removeItem('travelease_current_user');
  
  closeUserDropdown();
  renderAuthState();
  showToast(`Goodbye, ${sanitizeText(userName)}. You have signed out.`);
}

function toggleUserDropdown() {
  const dropdown = document.getElementById('userDropdownMenu');
  if (dropdown) {
    dropdown.style.display = (dropdown.style.display === 'none' || !dropdown.style.display) ? 'block' : 'none';
  }
}

function closeUserDropdown() {
  const dropdown = document.getElementById('userDropdownMenu');
  if (dropdown) dropdown.style.display = 'none';
}

function handleForgotPassword() {
  showToast('Password reset link has been dispatched to your email / registered mobile number via SMS.');
}

function renderAuthState() {
  const authWrapper = document.getElementById('userAuthWrapper');
  if (!authWrapper) return;

  const user = AppState.currentUser;
  const signInBtn = document.getElementById('signInBtn');
  const dropdown = document.getElementById('userDropdownMenu');
  const dropdownName = document.getElementById('dropdownUserName');
  const dropdownEmail = document.getElementById('dropdownUserEmail');
  const dropdownAvatar = document.getElementById('dropdownAvatar');

  if (user) {
    const initials = user.name ? user.name.charAt(0).toUpperCase() : 'U';
    
    if (signInBtn) {
      signInBtn.onclick = (e) => {
        e.stopPropagation();
        toggleUserDropdown();
      };
      signInBtn.innerHTML = `
        <div class="user-avatar-sm">${sanitizeText(initials)}</div>
        <span class="user-btn-name">${sanitizeText(user.name.split(' ')[0])}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
      `;
      signInBtn.classList.add('logged-in');
    }

    if (dropdownName) dropdownName.textContent = user.name;
    if (dropdownEmail) dropdownEmail.textContent = user.email;
    if (dropdownAvatar) dropdownAvatar.textContent = initials;
  } else {
    if (signInBtn) {
      signInBtn.onclick = () => openAuthModal('signin');
      signInBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        <span>Sign In</span>
      `;
      signInBtn.classList.remove('logged-in');
    }
    if (dropdown) dropdown.style.display = 'none';
  }
}

// ==========================================================================
// 14b. Mobile OTP Auth Flow
// ==========================================================================

// Auth flow state — the ONLY new global
var AuthFlow = {
  step: 1,
  phone: '',
  referral: '',
  referralCredit: 0,
  otpAttempts: 0,
  resendCount: 0,
  timerId: null,
  lockTimerId: null,
  isLocked: false,
  focusTrapHandler: null
};

// Valid referral codes mock list
const VALID_REFERRAL_CODES = {
  'TRAVEL-GOA5': { credit: 500, label: '₹500 travel credit unlocked' },
  'TRAVEL-KASH': { credit: 500, label: '₹500 travel credit unlocked' },
  'WELCOME500': { credit: 500, label: '₹500 travel credit unlocked' }
};

// Mock OTP
const MOCK_OTP = '123456';

// --- Helper: XSS-safe text sanitization ---
function sanitizeText(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// --- Reset the entire auth flow ---
function resetAuthFlow() {
  AuthFlow.step = 1;
  AuthFlow.phone = '';
  AuthFlow.referral = '';
  AuthFlow.referralCredit = 0;
  AuthFlow.otpAttempts = 0;
  AuthFlow.resendCount = 0;
  AuthFlow.isLocked = false;
  clearAuthTimers();

  // Reset inputs
  const phoneInput = document.getElementById('authPhoneInput');
  if (phoneInput) { phoneInput.value = ''; phoneInput.removeAttribute('aria-invalid'); }

  const referralInput = document.getElementById('authReferralInput');
  if (referralInput) referralInput.value = '';

  const referralFeedback = document.getElementById('authReferralFeedback');
  if (referralFeedback) { referralFeedback.textContent = ''; referralFeedback.className = 'auth-referral-feedback'; }

  const phoneError = document.getElementById('authPhoneError');
  if (phoneError) phoneError.textContent = '';

  const otpError = document.getElementById('authOtpError');
  if (otpError) otpError.textContent = '';

  // Reset OTP boxes
  document.querySelectorAll('.auth-otp-digit').forEach(d => {
    d.value = '';
    d.classList.remove('error', 'success');
  });

  // Reset button states
  const sendBtn = document.getElementById('authSendOtpBtn');
  if (sendBtn) { sendBtn.disabled = true; }

  // Reset dev hint visibility
  const devHint = document.getElementById('authDevHint');
  if (devHint) devHint.style.display = '';

  // Reset resend
  const resendTimer = document.getElementById('authResendTimer');
  if (resendTimer) resendTimer.style.display = '';
  const resendBtn = document.getElementById('authResendBtn');
  if (resendBtn) resendBtn.style.display = 'none';

  // Show step 1
  goToAuthStep(1);
}

// --- Clear all timers ---
function clearAuthTimers() {
  if (AuthFlow.timerId) {
    clearInterval(AuthFlow.timerId);
    AuthFlow.timerId = null;
  }
  if (AuthFlow.lockTimerId) {
    clearInterval(AuthFlow.lockTimerId);
    AuthFlow.lockTimerId = null;
  }
}

// --- Navigate to a specific step ---
function goToAuthStep(n) {
  AuthFlow.step = n;

  // Hide all steps
  ['authStep1', 'authStep2', 'authStep3', 'authStepEmail'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  });

  // Show target step
  const stepMap = { 1: 'authStep1', 2: 'authStep2', 3: 'authStep3' };
  const targetId = stepMap[n];
  if (targetId) {
    const target = document.getElementById(targetId);
    if (target) target.classList.add('active');
  }

  // Update step progress indicator
  updateStepProgress(n);

  // Focus management
  if (n === 1) {
    setTimeout(() => {
      const phoneInput = document.getElementById('authPhoneInput');
      if (phoneInput) phoneInput.focus();
    }, 300);
  } else if (n === 2) {
    // Reset OTP boxes when going to step 2
    document.querySelectorAll('.auth-otp-digit').forEach(d => {
      d.value = '';
      d.classList.remove('error', 'success');
    });
    const otpError = document.getElementById('authOtpError');
    if (otpError) otpError.textContent = '';

    setTimeout(() => {
      const firstOtp = document.querySelector('.auth-otp-digit[data-index="0"]');
      if (firstOtp) firstOtp.focus();
    }, 300);
  } else if (n === 3) {
    setTimeout(() => {
      const nameInput = document.getElementById('authNameInput');
      if (nameInput && nameInput.offsetParent !== null) nameInput.focus();
    }, 600);
  }
}

// --- Update step progress dots and lines ---
function updateStepProgress(currentStep) {
  const stops = document.querySelectorAll('.auth-step-stop');
  const lines = document.querySelectorAll('.auth-step-line-fill');

  stops.forEach(stop => {
    const step = parseInt(stop.dataset.step, 10);
    stop.classList.remove('active', 'completed');
    if (step < currentStep) stop.classList.add('completed');
    else if (step === currentStep) stop.classList.add('active');
  });

  lines.forEach((line, idx) => {
    if (idx < currentStep - 1) line.style.width = '100%';
    else line.style.width = '0';
  });
}

// --- Phone number formatting ---
function formatPhone(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 5) return digits;
  return digits.slice(0, 5) + ' ' + digits.slice(5);
}

function getRawPhone() {
  const input = document.getElementById('authPhoneInput');
  return input ? input.value.replace(/\D/g, '').slice(0, 10) : '';
}

// --- Phone input handler ---
function handlePhoneInput(e) {
  const input = e.target;
  const cursorPos = input.selectionStart;
  const rawBefore = input.value;
  const digits = input.value.replace(/\D/g, '').slice(0, 10);
  const formatted = formatPhone(digits);
  
  input.value = formatted;
  AuthFlow.phone = digits;

  // Adjust cursor position
  const diff = formatted.length - rawBefore.length;
  const newPos = Math.max(0, cursorPos + diff);
  input.setSelectionRange(newPos, newPos);

  // Validate
  const phoneError = document.getElementById('authPhoneError');
  const sendBtn = document.getElementById('authSendOtpBtn');
  const isValid = /^[6-9]\d{9}$/.test(digits);

  if (digits.length > 0 && digits.length < 10) {
    if (phoneError) phoneError.textContent = '';
    input.removeAttribute('aria-invalid');
  } else if (digits.length === 10 && !isValid) {
    if (phoneError) phoneError.textContent = 'Please enter a valid Indian mobile number starting with 6-9';
    input.setAttribute('aria-invalid', 'true');
  } else {
    if (phoneError) phoneError.textContent = '';
    input.removeAttribute('aria-invalid');
  }

  if (sendBtn) sendBtn.disabled = !isValid;
}

// --- Referral code validation ---
function validateReferral() {
  const input = document.getElementById('authReferralInput');
  const feedback = document.getElementById('authReferralFeedback');
  if (!input || !feedback) return;

  const code = input.value.trim().toUpperCase();
  
  if (!code) {
    feedback.textContent = '';
    feedback.className = 'auth-referral-feedback';
    AuthFlow.referral = '';
    AuthFlow.referralCredit = 0;
    return;
  }

  if (VALID_REFERRAL_CODES[code]) {
    const ref = VALID_REFERRAL_CODES[code];
    AuthFlow.referral = code;
    AuthFlow.referralCredit = ref.credit;
    feedback.textContent = ref.label;
    feedback.className = 'auth-referral-feedback valid';
  } else {
    AuthFlow.referral = '';
    AuthFlow.referralCredit = 0;
    feedback.textContent = 'Code not recognised, you can still continue';
    feedback.className = 'auth-referral-feedback invalid';
  }
}

// --- Send OTP ---
function sendOtp() {
  const phone = getRawPhone();
  if (!/^[6-9]\d{9}$/.test(phone)) return;

  AuthFlow.phone = phone;
  AuthFlow.otpAttempts = 0;

  // Update OTP step display
  const phoneDisplay = document.getElementById('authOtpPhoneDisplay');
  if (phoneDisplay) phoneDisplay.textContent = '+91 ' + formatPhone(phone);

  showToast('OTP sent to +91 ' + formatPhone(phone));
  
  goToAuthStep(2);
  startResendTimer();
}

// --- Start resend countdown timer ---
function startResendTimer() {
  let seconds = 30;
  const timerEl = document.getElementById('authResendTimer');
  const resendBtn = document.getElementById('authResendBtn');
  
  if (timerEl) timerEl.style.display = '';
  if (resendBtn) resendBtn.style.display = 'none';

  clearAuthTimers();

  const updateDisplay = () => {
    if (timerEl) {
      const secs = String(seconds).padStart(2, '0');
      timerEl.innerHTML = `Resend OTP in <strong>00:${secs}</strong>`;
    }
  };

  updateDisplay();

  AuthFlow.timerId = setInterval(() => {
    seconds--;
    if (seconds <= 0) {
      clearInterval(AuthFlow.timerId);
      AuthFlow.timerId = null;
      if (timerEl) timerEl.style.display = 'none';
      if (resendBtn && AuthFlow.resendCount < 3) {
        resendBtn.style.display = '';
      } else if (AuthFlow.resendCount >= 3) {
        if (timerEl) {
          timerEl.style.display = '';
          timerEl.innerHTML = 'Maximum resend attempts reached. Please try again later.';
        }
      }
    } else {
      updateDisplay();
    }
  }, 1000);
}

// --- Handle resend OTP ---
function handleResendOtp() {
  if (AuthFlow.resendCount >= 3) return;
  
  AuthFlow.resendCount++;
  AuthFlow.otpAttempts = 0;

  // Clear OTP boxes
  document.querySelectorAll('.auth-otp-digit').forEach(d => {
    d.value = '';
    d.classList.remove('error', 'success');
  });

  const otpError = document.getElementById('authOtpError');
  if (otpError) otpError.textContent = '';

  // Reset dev hint
  const devHint = document.getElementById('authDevHint');
  if (devHint) devHint.style.display = '';

  showToast('New OTP sent to +91 ' + formatPhone(AuthFlow.phone));
  startResendTimer();

  // Focus first OTP box
  const firstOtp = document.querySelector('.auth-otp-digit[data-index="0"]');
  if (firstOtp) firstOtp.focus();
}

// --- Verify OTP ---
function verifyOtp() {
  if (AuthFlow.isLocked) return;

  const digits = [];
  document.querySelectorAll('.auth-otp-digit').forEach(d => digits.push(d.value));
  const enteredOtp = digits.join('');

  if (enteredOtp.length !== 6) {
    setOtpError('Please enter all 6 digits');
    return;
  }

  // Show spinner
  const verifyBtn = document.getElementById('authVerifyBtn');
  const btnText = verifyBtn ? verifyBtn.querySelector('.auth-btn-text') : null;
  const btnSpinner = verifyBtn ? verifyBtn.querySelector('.auth-btn-spinner') : null;
  if (btnText) btnText.style.display = 'none';
  if (btnSpinner) btnSpinner.style.display = '';

  // Simulate network delay
  setTimeout(() => {
    if (btnText) btnText.style.display = '';
    if (btnSpinner) btnSpinner.style.display = 'none';

    if (enteredOtp === MOCK_OTP) {
      // Success!
      document.querySelectorAll('.auth-otp-digit').forEach(d => d.classList.add('success'));
      clearAuthTimers();
      
      setTimeout(() => {
        showSuccessStep();
      }, 400);
    } else {
      // Wrong OTP
      AuthFlow.otpAttempts++;
      const remaining = 3 - AuthFlow.otpAttempts;

      document.querySelectorAll('.auth-otp-digit').forEach(d => {
        d.classList.add('error');
        setTimeout(() => d.classList.remove('error'), 600);
      });

      if (remaining > 0) {
        setOtpError(`Incorrect OTP, ${remaining} attempt${remaining > 1 ? 's' : ''} left`);
      } else {
        // Lock for 30 seconds
        AuthFlow.isLocked = true;
        setOtpError('Too many attempts. Locked for 30 seconds.');
        
        let lockSeconds = 30;
        const otpError = document.getElementById('authOtpError');
        
        AuthFlow.lockTimerId = setInterval(() => {
          lockSeconds--;
          if (lockSeconds <= 0) {
            clearInterval(AuthFlow.lockTimerId);
            AuthFlow.lockTimerId = null;
            AuthFlow.isLocked = false;
            AuthFlow.otpAttempts = 0;
            if (otpError) otpError.textContent = 'You can try again now';
            setTimeout(() => { if (otpError) otpError.textContent = ''; }, 2000);
          } else {
            if (otpError) otpError.textContent = `Too many attempts. Try again in ${lockSeconds}s`;
          }
        }, 1000);
      }

      // Clear OTP boxes
      document.querySelectorAll('.auth-otp-digit').forEach(d => d.value = '');
      const firstOtp = document.querySelector('.auth-otp-digit[data-index="0"]');
      if (firstOtp) firstOtp.focus();
    }
  }, 800);
}

function setOtpError(msg) {
  const otpError = document.getElementById('authOtpError');
  if (otpError) otpError.textContent = msg;
  // Also announce to screen readers
  const liveRegion = document.getElementById('authLiveRegion');
  if (liveRegion) liveRegion.textContent = msg;
}

// --- Show success step (Step 3) ---
function showSuccessStep() {
  const phone = AuthFlow.phone;
  const maskedPhone = '+91 •••••' + phone.slice(-5);

  // Check if returning user
  const usersData = JSON.parse(localStorage.getItem('travelease_users') || '{}');
  const existingUser = usersData[phone];

  // Update boarding pass
  const bpPhone = document.getElementById('authBpPhone');
  if (bpPhone) bpPhone.textContent = maskedPhone;

  // Referral line
  const referralLine = document.getElementById('authBpReferral');
  if (referralLine) {
    if (AuthFlow.referralCredit > 0) {
      referralLine.style.display = '';
    } else {
      referralLine.style.display = 'none';
    }
  }

  // Welcome message & name field
  const welcomeMsg = document.getElementById('authWelcomeMsg');
  const nameFieldWrap = document.getElementById('authNameFieldWrap');

  if (existingUser) {
    // Returning user
    if (welcomeMsg) welcomeMsg.textContent = `Welcome back, ${sanitizeText(existingUser.name || 'Traveller')}!`;
    if (nameFieldWrap) nameFieldWrap.style.display = 'none';

    // Auto-finish after delay
    goToAuthStep(3);
    setTimeout(() => {
      const userObj = {
        name: existingUser.name || 'Traveller',
        email: existingUser.email || `${phone}@mobile.user`,
        phone: phone,
        referralCredit: AuthFlow.referralCredit || existingUser.referralCredit || 0,
        provider: 'otp'
      };
      completeLogin(userObj);
    }, 1600);
  } else {
    // New user
    if (welcomeMsg) welcomeMsg.textContent = 'Welcome aboard!';
    if (nameFieldWrap) nameFieldWrap.style.display = '';
    const nameInput = document.getElementById('authNameInput');
    if (nameInput) nameInput.value = '';

    goToAuthStep(3);
  }
}

// --- Finish auth (Step 3 completion) ---
function finishAuth(skip) {
  const phone = AuthFlow.phone;
  const nameInput = document.getElementById('authNameInput');
  let name = 'Traveller';

  if (!skip && nameInput && nameInput.value.trim()) {
    name = sanitizeText(nameInput.value.trim());
  }

  const email = `${phone}@mobile.user`;
  const userObj = {
    name: name,
    email: email,
    phone: phone,
    referralCredit: AuthFlow.referralCredit,
    provider: 'otp'
  };

  // Store in users registry
  const usersData = JSON.parse(localStorage.getItem('travelease_users') || '{}');
  usersData[phone] = userObj;
  localStorage.setItem('travelease_users', JSON.stringify(usersData));

  completeLogin(userObj);
}

// --- Email fallback show/hide ---
function showEmailFallback() {
  // Hide step 1, show email step
  const step1 = document.getElementById('authStep1');
  const emailStep = document.getElementById('authStepEmail');
  const stepProgress = document.querySelector('.auth-step-progress');
  
  if (step1) step1.classList.remove('active');
  if (emailStep) emailStep.classList.add('active');
  if (stepProgress) stepProgress.style.display = 'none';

  // Focus email input
  setTimeout(() => {
    const emailInput = document.getElementById('signInEmail');
    if (emailInput) emailInput.focus();
  }, 200);
}

function hideEmailFallback() {
  const step1 = document.getElementById('authStep1');
  const emailStep = document.getElementById('authStepEmail');
  const stepProgress = document.querySelector('.auth-step-progress');

  if (emailStep) emailStep.classList.remove('active');
  if (step1) step1.classList.add('active');
  if (stepProgress) stepProgress.style.display = '';

  // Focus phone input
  setTimeout(() => {
    const phoneInput = document.getElementById('authPhoneInput');
    if (phoneInput) phoneInput.focus();
  }, 200);
}

// --- OTP box keyboard handling ---
function setupOtpBoxHandlers() {
  const boxes = document.querySelectorAll('.auth-otp-digit');
  
  boxes.forEach((box, idx) => {
    // Input event
    box.addEventListener('input', (e) => {
      const val = e.target.value.replace(/\D/g, '');
      e.target.value = val.slice(0, 1);

      if (val && idx < 5) {
        boxes[idx + 1].focus();
      }

      // Auto-submit when 6th digit entered
      if (idx === 5 && val) {
        const allFilled = Array.from(boxes).every(b => b.value.length === 1);
        if (allFilled) {
          setTimeout(() => verifyOtp(), 150);
        }
      }
    });

    // Keydown for backspace navigation
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !box.value && idx > 0) {
        boxes[idx - 1].focus();
        boxes[idx - 1].value = '';
      }
      // Allow only digits
      if (e.key.length === 1 && !/\d/.test(e.key)) {
        e.preventDefault();
      }
    });

    // Paste handler
    box.addEventListener('paste', (e) => {
      e.preventDefault();
      const pasteData = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);
      
      if (pasteData.length > 0) {
        pasteData.split('').forEach((digit, i) => {
          if (boxes[i]) boxes[i].value = digit;
        });

        // Focus last filled box or the next empty one
        const lastIdx = Math.min(pasteData.length - 1, 5);
        boxes[lastIdx].focus();

        // Auto-submit if all 6 digits pasted
        if (pasteData.length === 6) {
          setTimeout(() => verifyOtp(), 150);
        }
      }
    });

    // Focus event: select content on focus
    box.addEventListener('focus', () => {
      box.select();
    });
  });
}

// --- Phone input listener setup ---
function setupPhoneInputHandler() {
  const phoneInput = document.getElementById('authPhoneInput');
  if (phoneInput) {
    phoneInput.addEventListener('input', handlePhoneInput);
    // Only allow digits and spaces
    phoneInput.addEventListener('keydown', (e) => {
      if (e.key.length === 1 && !/[\d ]/.test(e.key) && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
      }
    });
  }
}

// --- Referral input listener setup ---
function setupReferralInputHandler() {
  const referralInput = document.getElementById('authReferralInput');
  if (referralInput) {
    referralInput.addEventListener('input', () => {
      referralInput.value = referralInput.value.toUpperCase();
      validateReferral();
    });
  }
}

// --- Focus trap for auth modal ---
function setupAuthFocusTrap() {
  const modal = document.querySelector('.auth-dialog.auth-v2');
  if (!modal) return;

  // Remove previous handler
  if (AuthFlow.focusTrapHandler) {
    document.removeEventListener('keydown', AuthFlow.focusTrapHandler);
  }

  AuthFlow.focusTrapHandler = (e) => {
    if (e.key !== 'Tab') return;
    const authModal = document.getElementById('authModal');
    if (!authModal || !authModal.classList.contains('active')) return;

    const focusableEls = modal.querySelectorAll(
      'button:not([disabled]):not([style*="display:none"]):not([style*="display: none"]), ' +
      'input:not([disabled]):not([style*="display:none"]):not([style*="display: none"]), ' +
      'a[href], [tabindex]:not([tabindex="-1"])'
    );
    const visibleEls = Array.from(focusableEls).filter(el => {
      return el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden';
    });

    if (visibleEls.length === 0) return;

    const firstEl = visibleEls[0];
    const lastEl = visibleEls[visibleEls.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      }
    } else {
      if (document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    }
  };

  document.addEventListener('keydown', AuthFlow.focusTrapHandler);
}

// --- Initialize auth event listeners on DOM ready ---
function initAuthV2() {
  setupPhoneInputHandler();
  setupReferralInputHandler();
  setupOtpBoxHandlers();
}

// Simple Floating Toast Utility
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-bubble';
  toast.innerHTML = `
    <span class="toast-icon">✨</span>
    <span class="toast-text">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (container.contains(toast)) container.removeChild(toast);
    }, 300);
  }, 3500);
}

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  // Destination Category Filter click handlers
  document.querySelectorAll('.category-pill').forEach(pill => {
    pill.addEventListener('click', (e) => {
      document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      AppState.activeDestCategory = pill.dataset.category;
      renderDestinations();
    });
  });

  // Hero Search Form submission
  const heroForm = document.getElementById('heroSearchForm');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('heroSearchInput');
      if (input) {
        AppState.searchQuery = input.value;
        applyTourFilters();
        const target = document.getElementById('group-tours');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Hero Quick Chips
  document.querySelectorAll('.chip-btn').forEach(chip => {
    chip.addEventListener('click', () => {
      const destName = chip.dataset.dest;
      filterToursByDestName(destName);
    });
  });

  // Filter Listeners
  document.querySelectorAll('.filter-sidebar input').forEach(input => {
    input.addEventListener('change', applyTourFilters);
  });

  const monthSelect = document.getElementById('filterMonthSelect');
  if (monthSelect) {
    monthSelect.addEventListener('change', applyTourFilters);
  }

  const sortSelect = document.getElementById('tourSortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', applyTourFilters);
  }

  // Close user dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const authWrapper = document.getElementById('userAuthWrapper');
    if (authWrapper && !authWrapper.contains(e.target)) {
      closeUserDropdown();
    }
  });

  // Initial Renders
  refreshDynamicTourDatesAndInputs();
  renderDestinations();
  renderGroupTours();
  renderPhrasebook();
  renderReviews();
  updateSavedBadgeCount();
  renderAuthState();
  initAuthV2();
});

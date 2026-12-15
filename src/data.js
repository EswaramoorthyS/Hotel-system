// Static content for the site. No backend — everything here is hard-coded.

export const hotel = {
  name: 'Garden City Grand Hotel',
  tagline: 'Luxury in the Heart of Bangalore',
  address: '142 MG Road, Bangalore, Karnataka 560001, India',
  phone: '+91 80 4567 8900',
  whatsapp: '+91 98765 43210',
  email: 'reservations@gardencitygrand.in',
  checkIn: '12:00 PM',
  checkOut: '11:00 AM',
};

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/rooms', label: 'Rooms & Suites' },
  { to: '/dining', label: 'Dining & Bar' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/transport', label: 'Transport' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' },
];

export const rooms = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    image: 'https://picsum.photos/seed/deluxe-room/640/420',
    size: '320 sq.ft',
    occupancy: '2 Adults',
    price: 4500,
    description:
      'Comfortable city-view room with a plush king bed, work desk, and modern en-suite bathroom — ideal for business or leisure travelers.',
    features: ['Free Wi-Fi', 'Air Conditioning', 'Smart TV', 'Tea/Coffee Maker', 'City View'],
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    image: 'https://picsum.photos/seed/executive-suite/640/420',
    size: '550 sq.ft',
    occupancy: '2 Adults + 1 Child',
    price: 8500,
    description:
      'Spacious suite with a separate living area, premium furnishings, and a soaking tub — perfect for extended stays.',
    features: ['Free Wi-Fi', 'Living Room', 'Mini Bar', 'Bathtub', 'Pool View', 'Bathrobe & Slippers'],
  },
  {
    id: 'presidential',
    name: 'Presidential Suite',
    image: 'https://picsum.photos/seed/presidential-suite/640/420',
    size: '950 sq.ft',
    occupancy: '4 Adults',
    price: 18000,
    description:
      'Our finest suite with a private balcony, dining space, jacuzzi, and dedicated butler service for an unforgettable stay.',
    features: ['Private Balcony', 'Jacuzzi', 'Butler Service', 'Dining Area', 'Premium Bar Setup', 'Garden View'],
  },
  {
    id: 'family',
    name: 'Family Suite',
    image: 'https://picsum.photos/seed/family-suite/640/420',
    size: '700 sq.ft',
    occupancy: '2 Adults + 2 Children',
    price: 10500,
    description:
      'Two connecting rooms designed for families, with kid-friendly amenities and easy access to the pool and fun zone.',
    features: ['Connecting Rooms', 'Kids Welcome Kit', 'Two Bathrooms', 'Near Pool & Fun Zone', 'Mini Fridge'],
  },
];

export const diningOutlets = [
  {
    id: 'spice-route',
    name: 'Spice Route Multi-Cuisine Restaurant',
    image: 'https://picsum.photos/seed/spice-route/640/420',
    hours: '6:30 AM – 11:00 PM',
    description:
      'All-day dining serving authentic South Indian, North Indian, Chinese, and Continental cuisine, with a daily breakfast buffet.',
  },
  {
    id: 'tandoor-house',
    name: 'Tandoor House',
    image: 'https://picsum.photos/seed/tandoor-house/640/420',
    hours: '7:00 PM – 11:30 PM',
    description:
      'Specialty rooftop grill restaurant featuring North-West Frontier kebabs, biryanis, and live tandoor counters.',
  },
  {
    id: 'the-brew-bar',
    name: 'The Brew Bar & Lounge',
    image: 'https://picsum.photos/seed/brew-bar/640/420',
    hours: '5:00 PM – 1:00 AM',
    description:
      'Full-service bar and lounge offering an extensive selection of liquor, beer, wine, cocktails, and mocktails with live music on weekends.',
  },
  {
    id: 'room-service',
    name: '24-Hour In-Room Dining',
    image: 'https://picsum.photos/seed/room-service/640/420',
    hours: 'Available 24/7',
    description:
      'Enjoy our full food and beverage menu — including the bar menu — delivered straight to your room, any time of day or night.',
  },
];

export const beverageCategories = [
  { name: 'Beverages', items: ['Fresh Juices', 'Mocktails', 'Coffee & Tea', 'Soft Drinks', 'Milkshakes'] },
  { name: 'Liquor & Bar', items: ['Whisky', 'Vodka', 'Rum', 'Gin', 'Wine', 'Craft Beer', 'Signature Cocktails'] },
];

export const amenities = [
  {
    id: 'pool',
    name: 'Outdoor Swimming Pool',
    image: 'https://picsum.photos/seed/hotel-pool/640/420',
    description: 'Temperature-controlled outdoor pool with a dedicated kids pool and poolside cabanas.',
  },
  {
    id: 'fun-zone',
    name: 'Fun Zone & Game Arcade',
    image: 'https://picsum.photos/seed/fun-zone/640/420',
    description: 'Indoor games, arcade machines, table tennis, and a kids play area for the whole family.',
  },
  {
    id: 'spa',
    name: 'Spa & Wellness Center',
    image: 'https://picsum.photos/seed/spa-wellness/640/420',
    description: 'Rejuvenating massages, steam, sauna, and salon services by certified therapists.',
  },
  {
    id: 'gym',
    name: 'Fitness Center',
    image: 'https://picsum.photos/seed/fitness-center/640/420',
    description: 'Fully equipped 24-hour gym with modern cardio and strength training equipment.',
  },
  {
    id: 'banquet',
    name: 'Banquet & Event Hall',
    image: 'https://picsum.photos/seed/banquet-hall/640/420',
    description: 'Elegant banquet halls and lawns for weddings, conferences, and celebrations, up to 500 guests.',
  },
  {
    id: 'garden',
    name: 'Landscaped Garden',
    image: 'https://picsum.photos/seed/hotel-garden/640/420',
    description: 'Lush green gardens and seating areas — true to Bangalore\'s nickname, the Garden City.',
  },
];

export const staff = [
  {
    id: 'gm',
    name: 'Arjun Nair',
    role: 'General Manager',
    image: 'https://picsum.photos/seed/staff-gm/300/300',
  },
  {
    id: 'chef',
    name: 'Priya Hegde',
    role: 'Executive Chef',
    image: 'https://picsum.photos/seed/staff-chef/300/300',
  },
  {
    id: 'concierge',
    name: 'Ravi Kumar',
    role: 'Head Concierge',
    image: 'https://picsum.photos/seed/staff-concierge/300/300',
  },
  {
    id: 'frontdesk',
    name: 'Sneha Rao',
    role: 'Front Desk Manager',
    image: 'https://picsum.photos/seed/staff-frontdesk/300/300',
  },
  {
    id: 'spa-head',
    name: 'Meera Iyer',
    role: 'Spa & Wellness Head',
    image: 'https://picsum.photos/seed/staff-spa/300/300',
  },
  {
    id: 'transport-head',
    name: 'Suresh Gowda',
    role: 'Transport & Fleet Manager',
    image: 'https://picsum.photos/seed/staff-transport/300/300',
  },
];

export const vehicles = [
  {
    id: 'sedan',
    name: 'Sedan (Dzire / Etios)',
    image: 'https://picsum.photos/seed/vehicle-sedan/640/420',
    capacity: '4 passengers',
    price: '₹800 per trip (within city)',
    description: 'Comfortable AC sedan for airport/railway pickup-drop and local city travel.',
  },
  {
    id: 'suv',
    name: 'SUV (Innova Crysta)',
    image: 'https://picsum.photos/seed/vehicle-suv/640/420',
    capacity: '6-7 passengers',
    price: '₹1,500 per trip (within city)',
    description: 'Spacious SUV ideal for families or groups with extra luggage.',
  },
  {
    id: 'luxury',
    name: 'Luxury Car (Mercedes E-Class)',
    image: 'https://picsum.photos/seed/vehicle-luxury/640/420',
    capacity: '4 passengers',
    price: '₹4,000 per trip',
    description: 'Premium chauffeur-driven luxury car for VIP guests and special occasions.',
  },
  {
    id: 'tempo',
    name: 'Tempo Traveller',
    image: 'https://picsum.photos/seed/vehicle-tempo/640/420',
    capacity: '12-14 passengers',
    price: '₹3,500 per trip',
    description: 'Great for large groups, corporate outings, and wedding guest transport.',
  },
];

export const pricingPlans = {
  rooms: rooms.map((r) => ({ name: r.name, price: `₹${r.price.toLocaleString('en-IN')} / night` })),
  dining: [
    { name: 'Breakfast Buffet (per person)', price: '₹650' },
    { name: 'Lunch / Dinner Buffet (per person)', price: '₹950' },
    { name: 'À la carte Dining (avg. for two)', price: '₹1,800' },
    { name: 'Bar — Beer / Cocktail (per serving)', price: '₹350 onwards' },
    { name: 'Bar — Premium Liquor (per peg)', price: '₹450 onwards' },
  ],
  amenities: [
    { name: 'Pool Access (non-resident guests)', price: '₹500 / day' },
    { name: 'Spa Massage (60 min)', price: '₹2,500 onwards' },
    { name: 'Gym Access', price: 'Complimentary for in-house guests' },
    { name: 'Banquet Hall (per day)', price: '₹1,25,000 onwards' },
  ],
  transport: vehicles.map((v) => ({ name: v.name, price: v.price })),
};

export const faqs = [
  {
    q: 'What is the check-in and check-out time?',
    a: 'Check-in is from 12:00 PM and check-out is until 11:00 AM. Early check-in/late check-out is subject to availability.',
  },
  {
    q: 'Is alcohol/liquor served on the premises?',
    a: 'Yes, The Brew Bar & Lounge and in-room dining serve a full range of liquor, beer, wine, and cocktails to guests of legal drinking age (21+).',
  },
  {
    q: 'Do you provide airport pickup and drop?',
    a: 'Yes, we offer pickup/drop services from Kempegowda International Airport and Bangalore City Railway Station in sedans, SUVs, luxury cars, and tempo travellers. Charges are listed on our Pricing and Transport pages.',
  },
  {
    q: 'Is the pool open to non-resident guests?',
    a: 'Yes, day-pass access to the pool and fun zone is available for non-resident guests at ₹500 per person per day.',
  },
  {
    q: 'How can I contact support for reservations or complaints?',
    a: 'You can reach our 24/7 support team via phone, WhatsApp, or email — all listed on the Contact page.',
  },
];

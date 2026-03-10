require('dotenv').config();
const mongoose = require('mongoose');
const Package = require('./models/Package');

const packages = [
  {
    name: 'Bali Paradise Escape',
    destination: 'Bali, Indonesia',
    duration: '7 Days / 6 Nights',
    price: 1299,
    description: 'Immerse yourself in the magical beauty of Bali — lush rice terraces, ancient temples, stunning beaches, and vibrant arts culture.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600',
    highlights: ['Ubud Monkey Forest', 'Tanah Lot Temple', 'Seminyak Beach', 'Rice Terrace Trek', 'Balinese Cooking Class'],
    rating: 4.8,
    category: 'Beach'
  },
  {
    name: 'Swiss Alps Adventure',
    destination: 'Zurich & Interlaken, Switzerland',
    duration: '8 Days / 7 Nights',
    price: 2999,
    description: 'Experience the breathtaking Swiss Alps with cable cars, skiing, crystal-clear lakes, and charming mountain villages.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    highlights: ['Jungfraujoch Summit', 'Lake Thun Cruise', 'Paragliding over Interlaken', 'Swiss Chocolate Factory Tour', 'Grindelwald Glacier'],
    rating: 4.9,
    category: 'Adventure'
  },
  {
    name: 'Romantic Paris Getaway',
    destination: 'Paris, France',
    duration: '5 Days / 4 Nights',
    price: 1799,
    description: 'Fall in love with the City of Light — from the Eiffel Tower to world-class cuisine, Paris is perfect for couples.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600',
    highlights: ['Eiffel Tower Sunset', 'Louvre Museum', 'Seine River Cruise', 'Versailles Palace', 'Montmartre Walk'],
    rating: 4.7,
    category: 'Honeymoon'
  },
  {
    name: 'Kenya Safari Wildlife Tour',
    destination: 'Nairobi & Masai Mara, Kenya',
    duration: '9 Days / 8 Nights',
    price: 3499,
    description: 'Witness the Great Migration and encounter the Big Five on an unforgettable African safari adventure.',
    image: 'https://images.unsplash.com/photo-1547970827-c1f5e1e9ed36?w=600',
    highlights: ['Masai Mara Game Drive', 'Great Migration', 'Hot Air Balloon Safari', 'Maasai Village Visit', 'Amboseli National Park'],
    rating: 4.9,
    category: 'Wildlife'
  },
  {
    name: 'Tokyo City Explorer',
    destination: 'Tokyo, Japan',
    duration: '6 Days / 5 Nights',
    price: 1999,
    description: 'Discover the perfect blend of ancient tradition and futuristic innovation in the world\'s most vibrant city.',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600',
    highlights: ['Mount Fuji Day Trip', 'Shibuya Crossing', 'Tsukiji Fish Market', 'Akihabara Tech Tour', 'Traditional Tea Ceremony'],
    rating: 4.8,
    category: 'City'
  },
  {
    name: 'Rajasthan Royal Heritage',
    destination: 'Jaipur, Jodhpur & Udaipur, India',
    duration: '10 Days / 9 Nights',
    price: 899,
    description: 'Journey through the Land of Kings — magnificent forts, ornate palaces, camel rides through desert dunes, and vibrant bazaars.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600',
    highlights: ['Amber Fort', 'Mehrangarh Fort', 'Lake Pichola Boat Ride', 'Camel Safari in Thar Desert', 'City Palace Tour'],
    rating: 4.7,
    category: 'Cultural'
  }
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');
    await Package.deleteMany({});
    console.log('Cleared existing packages...');
    await Package.insertMany(packages);
    console.log(`✅ Successfully seeded ${packages.length} travel packages!`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seedDB();

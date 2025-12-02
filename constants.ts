
import { Product, UserStats, UserPlant, WeatherStats, Kit } from './types';

export const HCMC_DISTRICTS = [
  "District 1", "District 3", "District 4", "District 5", "District 6", 
  "District 7", "District 8", "District 10", "District 11", "District 12",
  "Binh Thanh", "Tan Binh", "Phu Nhuan", "Go Vap", "Thu Duc City"
];

export const getDistrictWeather = (district: string): WeatherStats => {
  // Simulation logic based on district characteristics
  // River-side districts (D2, D7, Thu Duc) might be breezier/cooler
  // Central districts (D1, D3) might be hotter (Urban Heat Island)
  
  const isCentral = ['District 1', 'District 3', 'District 5', 'District 10'].includes(district);
  const isRiverside = ['District 2', 'District 7', 'Thu Duc City', 'District 4'].includes(district);
  
  let baseTemp = 31;
  let baseHumid = 75;
  let baseAqi = 80;
  
  if (isCentral) {
    baseTemp += 2; // Hotter
    baseAqi += 40; // More pollution
    baseHumid -= 5;
  } else if (isRiverside) {
    baseTemp -= 1; // Cooler
    baseHumid += 10; // More humid
    baseAqi -= 20; // Cleaner air
  }

  // Add some randomness
  const temp = Math.round(baseTemp + (Math.random() * 2 - 1));
  const humidity = Math.round(baseHumid + (Math.random() * 10 - 5));
  const aqi = Math.round(baseAqi + (Math.random() * 20 - 10));
  
  let uvIndex: WeatherStats['uvIndex'] = 'High';
  if (temp > 33) uvIndex = 'Very High';
  if (temp < 28) uvIndex = 'Moderate';

  const forecasts = [
    'Scattered clouds with light breeze',
    'Intense sun, ensure hydration',
    'High chance of evening showers',
    'Clear skies, perfect for sun-lovers'
  ];

  return {
    temp,
    humidity,
    aqi,
    uvIndex,
    forecast: forecasts[Math.floor(Math.random() * forecasts.length)]
  };
};

export const getGPSWeather = (lat: number, lng: number): WeatherStats => {
  // Simulate hyper-local micro-climate based on randomness for the coordinates
  // In a real app, this would query a weather API using lat/lng
  
  // Hash the coords to get a semi-stable "random" base for this location
  const seed = (lat + lng) * 10000;
  
  // Base stats for HCMC
  let temp = 31 + (Math.sin(seed) * 2); 
  let humidity = 75 + (Math.cos(seed) * 10);
  let aqi = 80 + (Math.sin(seed * 2) * 20);
  
  // Round values
  temp = Math.round(temp);
  humidity = Math.round(humidity);
  aqi = Math.round(aqi);

  let uvIndex: WeatherStats['uvIndex'] = 'High';
  if (temp > 33) uvIndex = 'Very High';
  if (temp < 29) uvIndex = 'Moderate';

  const forecasts = [
    'Micro-climate: Slightly cooler breeze detected',
    'Micro-climate: Higher humidity pocket',
    'Micro-climate: Direct sun exposure likely',
    'Micro-climate: Urban heat accumulation detected'
  ];

  return {
    temp,
    humidity,
    aqi,
    uvIndex,
    forecast: forecasts[Math.floor(Math.abs(Math.sin(seed)) * forecasts.length)]
  };
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    sellerName: 'Minh Tam',
    sellerDistrict: 'District 1',
    cropName: 'Organic Bok Choy',
    price: 25000,
    unit: 'bundle',
    image: 'https://picsum.photos/200/200?random=1',
    isVerified: true,
    distance: 0.5
  },
  {
    id: '2',
    sellerName: 'Lan Anh',
    sellerDistrict: 'District 3',
    cropName: 'Thai Basil',
    price: 15000,
    unit: '100g',
    image: 'https://picsum.photos/200/200?random=2',
    isVerified: true,
    distance: 1.2
  },
  {
    id: '3',
    sellerName: 'Uncle Hung',
    sellerDistrict: 'Binh Thanh',
    cropName: 'Cherry Tomatoes',
    price: 45000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=3',
    isVerified: false,
    distance: 3.5
  },
  {
    id: '4',
    sellerName: 'Eco Rooftop',
    sellerDistrict: 'District 2',
    cropName: 'Bitter Melon',
    price: 30000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=4',
    isVerified: true,
    distance: 4.0
  },
  {
    id: '5',
    sellerName: 'Co Ba',
    sellerDistrict: 'District 4',
    cropName: 'Sweet Potato Leaves',
    price: 20000,
    unit: 'bundle',
    image: 'https://picsum.photos/200/200?random=5',
    isVerified: true,
    distance: 1.5
  },
  {
    id: '6',
    sellerName: 'Mr. Tuan',
    sellerDistrict: 'District 7',
    cropName: 'Fresh Lemongrass',
    price: 10000,
    unit: 'bundle',
    image: 'https://picsum.photos/200/200?random=6',
    isVerified: false,
    distance: 5.2
  },
  {
    id: '7',
    sellerName: 'Green Balcony',
    sellerDistrict: 'District 3',
    cropName: 'Mint & Perilla',
    price: 15000,
    unit: '100g',
    image: 'https://picsum.photos/200/200?random=7',
    isVerified: true,
    distance: 0.8
  },
  {
    id: '8',
    sellerName: 'Ms. Hong',
    sellerDistrict: 'Phu Nhuan',
    cropName: 'Hydroponic Lettuce',
    price: 35000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=8',
    isVerified: true,
    distance: 2.1
  },
  {
    id: '9',
    sellerName: 'Sky Garden',
    sellerDistrict: 'District 2',
    cropName: 'Baby Cucumbers',
    price: 25000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=9',
    isVerified: true,
    distance: 4.5
  },
  {
    id: '10',
    sellerName: 'Chu Tam',
    sellerDistrict: 'Tan Binh',
    cropName: 'Morning Glory',
    price: 18000,
    unit: 'bundle',
    image: 'https://picsum.photos/200/200?random=10',
    isVerified: false,
    distance: 3.8
  },
  {
    id: '11',
    sellerName: 'Eco Life',
    sellerDistrict: 'District 1',
    cropName: 'Pennywort (Rau Ma)',
    price: 22000,
    unit: '500g',
    image: 'https://picsum.photos/200/200?random=11',
    isVerified: true,
    distance: 0.3
  },
  {
    id: '12',
    sellerName: 'Auntie Lan',
    sellerDistrict: 'District 5',
    cropName: 'Malabar Spinach',
    price: 15000,
    unit: 'bundle',
    image: 'https://picsum.photos/200/200?random=12',
    isVerified: true,
    distance: 3.0
  },
  {
    id: '13',
    sellerName: 'Urban Farm 99',
    sellerDistrict: 'Thu Duc',
    cropName: 'Yellow Tomatoes',
    price: 50000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=13',
    isVerified: true,
    distance: 8.5
  },
  {
    id: '14',
    sellerName: 'Ms. Mai',
    sellerDistrict: 'Binh Thanh',
    cropName: 'Green Onions',
    price: 12000,
    unit: '100g',
    image: 'https://picsum.photos/200/200?random=14',
    isVerified: false,
    distance: 1.8
  },
  {
    id: '15',
    sellerName: 'Mr. Long',
    sellerDistrict: 'District 10',
    cropName: 'Red Chili Peppers',
    price: 20000,
    unit: '200g',
    image: 'https://picsum.photos/200/200?random=15',
    isVerified: true,
    distance: 3.2
  },
  {
    id: '16',
    sellerName: 'Rooftop Zen',
    sellerDistrict: 'District 1',
    cropName: 'Organic Kale',
    price: 60000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=16',
    isVerified: true,
    distance: 0.6
  },
  {
    id: '17',
    sellerName: 'Auntie Tu',
    sellerDistrict: 'District 8',
    cropName: 'Water Spinach (Rau Muong)',
    price: 10000,
    unit: 'bundle',
    image: 'https://picsum.photos/200/200?random=17',
    isVerified: true,
    distance: 6.5
  },
  {
    id: '18',
    sellerName: 'Mr. Ba',
    sellerDistrict: 'Go Vap',
    cropName: 'Pumpkin Flowers',
    price: 30000,
    unit: 'bundle',
    image: 'https://picsum.photos/200/200?random=18',
    isVerified: false,
    distance: 7.2
  },
  {
    id: '19',
    sellerName: 'Organic Life',
    sellerDistrict: 'District 2',
    cropName: 'Fresh Okra',
    price: 40000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=19',
    isVerified: true,
    distance: 4.8
  },
  {
    id: '20',
    sellerName: 'Ms. Diep',
    sellerDistrict: 'District 12',
    cropName: 'Laksa Leaves (Rau Ram)',
    price: 12000,
    unit: '100g',
    image: 'https://picsum.photos/200/200?random=20',
    isVerified: true,
    distance: 11.5
  },
  {
    id: '21',
    sellerName: 'Green House',
    sellerDistrict: 'Tan Phu',
    cropName: 'Red Amaranth',
    price: 15000,
    unit: 'bundle',
    image: 'https://picsum.photos/200/200?random=21',
    isVerified: false,
    distance: 8.9
  },
  {
    id: '22',
    sellerName: 'Mr. Tai',
    sellerDistrict: 'District 3',
    cropName: 'Sweet Star Fruit',
    price: 25000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=22',
    isVerified: true,
    distance: 1.4
  },
  {
    id: '23',
    sellerName: 'Ms. Cuc',
    sellerDistrict: 'District 5',
    cropName: 'Bitter Gourd',
    price: 35000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=23',
    isVerified: true,
    distance: 2.8
  },
  {
    id: '24',
    sellerName: 'Uncle Nam',
    sellerDistrict: 'District 9',
    cropName: 'Sponge Gourd',
    price: 30000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=24',
    isVerified: false,
    distance: 10.1
  },
  {
    id: '25',
    sellerName: 'Happy Farm',
    sellerDistrict: 'District 7',
    cropName: 'Purple Eggplant',
    price: 28000,
    unit: 'kg',
    image: 'https://picsum.photos/200/200?random=25',
    isVerified: true,
    distance: 5.8
  },
  {
    id: '26',
    sellerName: 'Ms. Yen',
    sellerDistrict: 'Thu Duc',
    cropName: 'Garlic Chives (He)',
    price: 15000,
    unit: '100g',
    image: 'https://picsum.photos/200/200?random=26',
    isVerified: true,
    distance: 9.2
  }
];

export const MOCK_KITS: Kit[] = [
  {
    id: 'k1',
    name: 'Salsa Garden Starter',
    category: 'Starter Pack',
    price: 185000,
    difficulty: 'Easy',
    image: 'https://picsum.photos/300/300?random=201',
    description: 'Includes Tomato seeds, Chili seeds, Cilantro seeds, 3 pots, and organic soil mix.',
    rating: 4.8
  },
  {
    id: 'k2',
    name: 'Urban Herb Trio',
    category: 'Starter Pack',
    price: 120000,
    difficulty: 'Easy',
    image: 'https://picsum.photos/300/300?random=202',
    description: 'Basil, Mint, and Parsley with a self-watering window planter.',
    rating: 4.9
  },
  {
    id: 'k3',
    name: 'Mini Hydroponic Setup',
    category: 'Tools',
    price: 450000,
    difficulty: 'Medium',
    image: 'https://picsum.photos/300/300?random=203',
    description: 'Complete passive hydroponic kit for leafy greens. Includes nutrients.',
    rating: 4.5
  },
  {
    id: 'k4',
    name: 'Organic Potting Soil',
    category: 'Soil & Fert',
    price: 45000,
    difficulty: 'Easy',
    image: 'https://picsum.photos/300/300?random=204',
    description: '10kg bag of nutrient-rich soil mix perfect for containers.',
    rating: 4.7
  },
  {
    id: 'k5',
    name: 'Heirloom Tomato Seeds',
    category: 'Seeds',
    price: 25000,
    difficulty: 'Medium',
    image: 'https://picsum.photos/300/300?random=205',
    description: 'Rare variety, sweet and juicy. Pack of 20 seeds.',
    rating: 4.6
  },
  {
    id: 'k6',
    name: 'Garden Pruning Shears',
    category: 'Tools',
    price: 85000,
    difficulty: 'Easy',
    image: 'https://picsum.photos/300/300?random=206',
    description: 'Stainless steel blades, ergonomic grip. Essential for harvesting.',
    rating: 4.8
  },
  {
    id: 'k7',
    name: 'Liquid Seaweed Fertilizer',
    category: 'Soil & Fert',
    price: 95000,
    difficulty: 'Easy',
    image: 'https://picsum.photos/300/300?random=207',
    description: 'Boosts plant immunity and growth. 500ml concentrate.',
    rating: 4.9
  },
  {
    id: 'k8',
    name: 'Spicy Chili Pack',
    category: 'Seeds',
    price: 30000,
    difficulty: 'Medium',
    image: 'https://picsum.photos/300/300?random=208',
    description: 'Bird\'s Eye and Habanero seeds for the brave.',
    rating: 4.7
  }
];

export const INITIAL_USER_STATS: UserStats = {
  producedKg: 12.5,
  carbonSaved: 4.2,
  earnings: 1250000,
  level: "Seedling"
};

export const MOCK_USER_GARDEN: UserPlant[] = [
  {
    id: 'g1',
    name: 'Cherry Tomato',
    variety: 'Sweet Million',
    type: 'Fruit',
    quantity: '2 Planters',
    stage: 'Fruiting',
    health: 92,
    plantedDate: '2023-10-15',
    image: 'https://picsum.photos/200/200?random=101',
    nextTask: {
      type: 'water',
      title: 'Deep Water & Calcium',
      due: 'Today, 5:00 PM',
      isUrgent: true
    }
  },
  {
    id: 'g2',
    name: 'Thai Basil',
    variety: 'Siam Queen',
    type: 'Herb',
    quantity: '3 Pots',
    stage: 'Harvest Ready',
    health: 98,
    plantedDate: '2023-11-02',
    image: 'https://picsum.photos/200/200?random=102',
    nextTask: {
      type: 'harvest',
      title: 'Prune flower buds',
      due: 'Tomorrow',
      isUrgent: false
    }
  },
  {
    id: 'g3',
    name: 'Bok Choy',
    variety: 'Shanghai Green',
    type: 'Vegetable',
    quantity: '10 Hydroponic Cups',
    stage: 'Vegetative',
    health: 85,
    plantedDate: '2023-11-20',
    image: 'https://picsum.photos/200/200?random=103',
    nextTask: {
      type: 'check',
      title: 'Check nutrient pH',
      due: 'Fri, 10:00 AM',
      isUrgent: false
    }
  },
  {
    id: 'g4',
    name: 'Bird\'s Eye Chili',
    variety: 'Super Hot',
    type: 'Fruit',
    quantity: '1 Pot',
    stage: 'Flowering',
    health: 78,
    plantedDate: '2023-09-10',
    image: 'https://picsum.photos/200/200?random=104',
    nextTask: {
      type: 'fertilize',
      title: 'Add organic compost',
      due: 'Overdue (Yesterday)',
      isUrgent: true
    }
  },
  {
    id: 'g5',
    name: 'Vietnamese Mint',
    variety: 'Rau Ram',
    type: 'Herb',
    quantity: '1 Large Pot',
    stage: 'Vegetative',
    health: 95,
    plantedDate: '2023-10-01',
    image: 'https://picsum.photos/200/200?random=105',
    nextTask: {
      type: 'water',
      title: 'Keep soil moist',
      due: 'Every 2 days',
      isUrgent: false
    }
  }
];


export interface CropRecommendation {
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  harvestTime: string;
  confidence: number;
  reason: string;
  kitPrice: number;
}

export interface AnalysisResult {
  sunlight: string;
  spaceType: string;
  recommendations: CropRecommendation[];
}

export interface Product {
  id: string;
  sellerName: string;
  sellerDistrict: string;
  cropName: string;
  price: number; // in VND
  unit: string;
  image: string;
  isVerified: boolean;
  distance: number; // km
}

export interface Kit {
  id: string;
  name: string;
  category: 'Starter Pack' | 'Seeds' | 'Soil & Fert' | 'Tools';
  price: number;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  image: string;
  description: string;
  rating: number;
}

export interface UserStats {
  producedKg: number;
  carbonSaved: number; // kg
  earnings: number; // VND
  level: string;
}

export type TaskType = 'water' | 'harvest' | 'fertilize' | 'prune' | 'check';

export interface GardenTask {
  type: TaskType;
  title: string;
  due: string;
  isUrgent: boolean;
}

export interface UserPlant {
  id: string;
  name: string;
  variety: string;
  type: 'Vegetable' | 'Herb' | 'Fruit';
  quantity: string; // e.g., "2 Pots"
  stage: 'Seedling' | 'Vegetative' | 'Flowering' | 'Fruiting' | 'Harvest Ready';
  health: number; // 0-100%
  plantedDate: string;
  image: string;
  nextTask: GardenTask;
}

export interface WeatherStats {
  temp: number;
  humidity: number;
  aqi: number;
  uvIndex: 'Low' | 'Moderate' | 'High' | 'Very High';
  forecast: string;
}

export enum View {
  HOME = 'HOME',
  SCAN = 'SCAN',
  MARKET = 'MARKET',
  KITS = 'KITS',
  PROFILE = 'PROFILE',
  SETTINGS = 'SETTINGS',
  KIT_DETAILS = 'KIT_DETAILS'
}

export type AppTheme = 'default' | 'ocean' | 'sunset';

export interface AppSettings {
  theme: AppTheme;
  language: 'en' | 'vi';
  notifications: boolean;
  dataSaver: boolean;
}

// === Motorcycle Types ===
export type MotorcycleCategory = 'SPORT' | 'NAKED' | 'TOURING' | 'CRUISER' | 'ENDURO' | 'SCOOTER';
export type Difficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export interface Motorcycle {
  id: number;
  brand: string;
  model: string;
  manufactureYear: number;
  category: MotorcycleCategory;
  engineCapacity: number;
  power: number;
  weight: number;
  fuelConsumption: number;
  difficulty: Difficulty;
  description: string;
  pros?: string;
  cons?: string;
  priceNew?: number;
  priceUsedAvg?: number;
  maintenanceCostYearly?: number;
  image?: string;
  isPopular: boolean;
  isNew: boolean;
  createdAt: string;
  updatedAt: string;
  fullName: string;
}

export interface MotorcycleFilter {
  category?: MotorcycleCategory;
  difficulty?: Difficulty;
  minEngine?: number;
  maxEngine?: number;
  minYear?: number;
  maxYear?: number;
  maxPrice?: number;
  search?: string;
}

// === Video Types ===
export type VideoCategory = 'MAINTENANCE' | 'REPAIR' | 'ASSEMBLY' | 'RIDING' | 'SAFETY';

export interface Video {
  id: number;
  title: string;
  description: string;
  category: VideoCategory;
  youtubeUrl: string;
  youtubeId: string;
  duration?: number;
  motorcycleIds: number[];
  isPublished: boolean;
  viewsCount: number;
  createdAt: string;
  embedUrl: string;
}

// === Consultation Types ===
export type ConsultationTopic = 'SELECTION' | 'MAINTENANCE' | 'REPAIR' | 'SAFETY' | 'OTHER';
export type ConsultationStatus = 'NEW' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface ConsultationRequest {
  id: number;
  name: string;
  email: string;
  phone?: string;
  topic: ConsultationTopic;
  message: string;
  motorcycleId?: number;
  status: ConsultationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateConsultationInput {
  name: string;
  email: string;
  phone?: string;
  topic: ConsultationTopic;
  message: string;
  motorcycleId?: number;
}

// === Ride Types ===
export type RideDifficulty = 'EASY' | 'INTERMEDIATE' | 'ADVANCED';

export interface Ride {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  distanceKm: number;
  difficulty: RideDifficulty;
  maxRiders: number;
  imageUrl?: string;
  signupCount: number;
  createdAt: string;
}

// === Post Types ===
export interface Post {
  id: number;
  authorName: string;
  authorHandle?: string;
  authorAvatar?: string;
  content: string;
  imageUrl?: string;
  bike?: string;
  location?: string;
  likes: number;
  createdAt: string;
}

export interface CreatePostInput {
  authorName: string;
  authorHandle?: string;
  authorAvatar?: string;
  content: string;
  imageUrl?: string;
  bike?: string;
  location?: string;
}

// === Auth Types ===
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
  isEnabled: boolean;
  createdAt: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  userId: number;
  name: string;
  email: string;
  role: string;
  message: string;
}

// === API Response Types ===
export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
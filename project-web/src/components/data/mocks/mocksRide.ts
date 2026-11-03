import type { Ride } from "../../../types/rideType";


export const mockRides: Ride[] = [
  {
    id: '1',
    title: 'Mountain Adventure',
    description: 'Discover beautiful mountain roads and breathtaking landscapes.',
    date: '2026-11-15T09:30:00',
    location: 'Colorado, USA',
    distance_km: 120,
    difficulty: 'advanced',
    max_riders: 20,
    image_url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39',
    signup_count: 12,
  },
  {
    id: '2',
    title: 'Coastal Cruise',
    description: 'Enjoy a relaxing ride along the beautiful coastline.',
    date: '2026-11-20T10:00:00',
    location: 'California, USA',
    distance_km: 75,
    difficulty: 'easy',
    max_riders: 15,
    image_url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc',
    signup_count: 8,
  },
  {
    id: '3',
    title: 'Desert Challenge',
    description: 'An exciting adventure through challenging desert roads.',
    date: '2026-11-25T08:00:00',
    location: 'Arizona, USA',
    distance_km: 180,
    difficulty: 'intermediate',
    max_riders: 25,
    image_url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc',
    signup_count: 18,
  },
];
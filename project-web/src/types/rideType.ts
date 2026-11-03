export type RideDifficulty = 'easy' | 'intermediate' | 'advanced';

export interface Ride {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  distance_km: number;
  difficulty: RideDifficulty;
  max_riders: number;
  image_url: string;
  signup_count: number;
}
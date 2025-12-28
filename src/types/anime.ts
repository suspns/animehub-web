export interface Anime {
  id: string;
  title: string;
  description: string | null;
  cover_image: string | null;
  banner_image: string | null;
  genres: string[];
  rating: number;
  episodes_count: number;
  status: 'ongoing' | 'completed' | 'upcoming';
  release_year: number | null;
  studio: string | null;
  created_at: string;
}

export interface Episode {
  id: string;
  anime_id: string;
  episode_number: number;
  title: string | null;
  thumbnail: string | null;
  duration: number;
  created_at: string;
}

export interface WatchlistItem {
  id: string;
  user_id: string;
  anime_id: string;
  status: 'watching' | 'completed' | 'plan_to_watch' | 'dropped';
  progress: number;
  created_at: string;
  updated_at: string;
  anime?: Anime;
}

export interface Profile {
  id: string;
  user_id: string;
  username: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export type Genre = 'action' | 'romance' | 'sci-fi' | 'fantasy' | 'horror' | 'comedy' | 'drama' | 'adventure';

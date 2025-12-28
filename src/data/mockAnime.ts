import { Anime } from '@/types/anime';

export const mockAnime: Anime[] = [
  {
    id: '1',
    title: 'Cyber Nexus',
    description: 'In a dystopian future where humanity merges with technology, a young hacker discovers a conspiracy that threatens to destroy the last remnants of human consciousness.',
    cover_image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=600&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&h=1080&fit=crop',
    genres: ['sci-fi', 'action'],
    rating: 9.2,
    episodes_count: 24,
    status: 'ongoing',
    release_year: 2024,
    studio: 'Nexus Animation',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Sakura Hearts',
    description: 'Two childhood friends reconnect after years apart, navigating the complexities of love, loss, and the delicate beauty of fleeting moments.',
    cover_image: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=400&h=600&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1920&h=1080&fit=crop',
    genres: ['romance', 'drama'],
    rating: 8.8,
    episodes_count: 12,
    status: 'completed',
    release_year: 2023,
    studio: 'Heartbeat Studios',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Blade of the Eternal',
    description: 'A legendary samurai awakens in modern Tokyo, forced to battle ancient demons while protecting a mysterious girl who holds the key to stopping an apocalypse.',
    cover_image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop',
    genres: ['action', 'fantasy'],
    rating: 9.5,
    episodes_count: 48,
    status: 'ongoing',
    release_year: 2024,
    studio: 'Eternal Productions',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Galactic Odyssey',
    description: 'A ragtag crew of space explorers embarks on an epic journey across the galaxy, encountering alien civilizations and uncovering the secrets of the universe.',
    cover_image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&h=600&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&h=1080&fit=crop',
    genres: ['sci-fi', 'adventure'],
    rating: 8.9,
    episodes_count: 36,
    status: 'ongoing',
    release_year: 2024,
    studio: 'Cosmos Animation',
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Midnight Spirits',
    description: 'A paranormal investigator with the ability to see ghosts teams up with a skeptical detective to solve supernatural crimes in a haunted city.',
    cover_image: 'https://images.unsplash.com/photo-1509557965875-b88c97052f0e?w=400&h=600&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1509557965875-b88c97052f0e?w=1920&h=1080&fit=crop',
    genres: ['horror', 'drama'],
    rating: 8.6,
    episodes_count: 13,
    status: 'completed',
    release_year: 2023,
    studio: 'Shadow Works',
    created_at: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Dragon Academy',
    description: 'Young mages at an elite academy learn to bond with dragons while uncovering a sinister plot that threatens their world.',
    cover_image: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=400&h=600&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=1920&h=1080&fit=crop',
    genres: ['fantasy', 'action'],
    rating: 9.0,
    episodes_count: 24,
    status: 'ongoing',
    release_year: 2024,
    studio: 'Mythical Studios',
    created_at: new Date().toISOString(),
  },
  {
    id: '7',
    title: 'Comedy Club Chronicles',
    description: 'Follow the hilarious misadventures of an amateur comedy troupe as they stumble through performances, relationships, and life itself.',
    cover_image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=400&h=600&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=1920&h=1080&fit=crop',
    genres: ['comedy', 'drama'],
    rating: 8.4,
    episodes_count: 12,
    status: 'completed',
    release_year: 2023,
    studio: 'Laugh Factory',
    created_at: new Date().toISOString(),
  },
  {
    id: '8',
    title: 'Neon Warriors',
    description: 'In a neon-lit metropolis, underground fighters compete in illegal tournaments while a young champion seeks revenge for her fallen mentor.',
    cover_image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=600&fit=crop',
    banner_image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&h=1080&fit=crop',
    genres: ['action', 'sci-fi'],
    rating: 9.1,
    episodes_count: 26,
    status: 'ongoing',
    release_year: 2024,
    studio: 'Neon Dreams',
    created_at: new Date().toISOString(),
  },
];

export const getAnimeByGenre = (genre: string): Anime[] => {
  return mockAnime.filter(anime => 
    anime.genres.some(g => g.toLowerCase() === genre.toLowerCase())
  );
};

export const getFeaturedAnime = (): Anime[] => {
  return mockAnime.filter(anime => anime.rating >= 9.0);
};

export const getTrendingAnime = (): Anime[] => {
  return [...mockAnime].sort((a, b) => b.rating - a.rating).slice(0, 6);
};

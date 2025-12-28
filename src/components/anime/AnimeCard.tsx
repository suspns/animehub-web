import { Link } from 'react-router-dom';
import { Star, Play, Plus, Check } from 'lucide-react';
import { Anime } from '@/types/anime';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AnimeCardProps {
  anime: Anime;
  inWatchlist?: boolean;
  onWatchlistToggle?: () => void;
}

const genreColors: Record<string, string> = {
  action: 'bg-genre-action/20 text-genre-action',
  romance: 'bg-genre-romance/20 text-genre-romance',
  'sci-fi': 'bg-genre-scifi/20 text-genre-scifi',
  fantasy: 'bg-genre-fantasy/20 text-genre-fantasy',
  horror: 'bg-genre-horror/20 text-genre-horror',
  comedy: 'bg-genre-comedy/20 text-genre-comedy',
  drama: 'bg-muted text-muted-foreground',
  adventure: 'bg-primary/20 text-primary',
};

export function AnimeCard({ anime, inWatchlist, onWatchlistToggle }: AnimeCardProps) {
  return (
    <div className="group relative anime-card-hover">
      <Link to={`/anime/${anime.id}`} className="block">
        <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-card">
          <img
            src={anime.cover_image || '/placeholder.svg'}
            alt={anime.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center shadow-lg shadow-primary/30">
              <Play className="w-6 h-6 text-primary-foreground fill-current ml-1" />
            </div>
          </div>

          {/* Rating badge */}
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-background/80 backdrop-blur-sm rounded-md px-2 py-1">
            <Star className="w-3 h-3 text-yellow-500 fill-current" />
            <span className="text-xs font-semibold">{anime.rating.toFixed(1)}</span>
          </div>

          {/* Status badge */}
          {anime.status === 'ongoing' && (
            <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground text-xs font-semibold px-2 py-1 rounded-md">
              ONGOING
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="mt-3">
        <Link to={`/anime/${anime.id}`}>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {anime.title}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-muted-foreground">{anime.episodes_count} Episodes</span>
          <span className="text-xs text-muted-foreground">•</span>
          <span className="text-xs text-muted-foreground">{anime.release_year}</span>
        </div>
        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
          {anime.genres.slice(0, 2).map((genre) => (
            <span
              key={genre}
              className={cn(
                'text-xs px-2 py-0.5 rounded-full',
                genreColors[genre.toLowerCase()] || 'bg-muted text-muted-foreground'
              )}
            >
              {genre}
            </span>
          ))}
        </div>
      </div>

      {/* Watchlist button */}
      {onWatchlistToggle && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm hover:bg-background"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onWatchlistToggle();
          }}
        >
          {inWatchlist ? (
            <Check className="w-4 h-4 text-primary" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </Button>
      )}
    </div>
  );
}

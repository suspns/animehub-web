import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const genres = [
  { name: 'Action', icon: '⚔️', color: 'from-genre-action to-orange-700', count: 234 },
  { name: 'Romance', icon: '💕', color: 'from-genre-romance to-pink-700', count: 189 },
  { name: 'Sci-Fi', icon: '🚀', color: 'from-genre-scifi to-purple-700', count: 156 },
  { name: 'Fantasy', icon: '🐉', color: 'from-genre-fantasy to-emerald-700', count: 201 },
  { name: 'Horror', icon: '👻', color: 'from-genre-horror to-red-900', count: 87 },
  { name: 'Comedy', icon: '😂', color: 'from-genre-comedy to-amber-600', count: 312 },
];

export function GenreSection() {
  return (
    <section className="py-12 bg-gradient-to-b from-background via-card/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-2">
            Explore by Genre
          </h2>
          <p className="text-muted-foreground">
            Find your next favorite anime by exploring our curated genres
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {genres.map((genre, index) => (
            <Link
              key={genre.name}
              to={`/browse?genre=${genre.name.toLowerCase()}`}
              className="group relative overflow-hidden rounded-xl p-6 aspect-square flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient background */}
              <div className={cn(
                'absolute inset-0 bg-gradient-to-br opacity-80 group-hover:opacity-100 transition-opacity',
                genre.color
              )} />
              
              {/* Content */}
              <div className="relative z-10 text-center">
                <span className="text-4xl mb-2 block">{genre.icon}</span>
                <h3 className="font-display font-semibold text-lg text-white mb-1">
                  {genre.name}
                </h3>
                <span className="text-white/70 text-sm">{genre.count} Titles</span>
              </div>

              {/* Hover arrow */}
              <ArrowRight className="absolute bottom-4 right-4 w-5 h-5 text-white opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

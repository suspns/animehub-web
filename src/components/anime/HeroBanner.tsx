import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import { Anime } from '@/types/anime';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HeroBannerProps {
  featuredAnime: Anime[];
}

export function HeroBanner({ featuredAnime }: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentAnime = featuredAnime[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredAnime.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [featuredAnime.length]);

  const goTo = (index: number) => {
    setCurrentIndex(index);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredAnime.length) % featuredAnime.length);
  };

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredAnime.length);
  };

  if (!currentAnime) return null;

  return (
    <section className="relative h-[80vh] md:h-[85vh] overflow-hidden">
      {/* Background Image */}
      {featuredAnime.map((anime, index) => (
        <div
          key={anime.id}
          className={cn(
            'absolute inset-0 transition-opacity duration-1000',
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          )}
        >
          <img
            src={anime.banner_image || anime.cover_image || '/placeholder.svg'}
            alt={anime.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        </div>
      ))}

      {/* Ambient glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(185_80%_50%/0.1),_transparent_50%)]" />

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 flex items-center">
        <div className="max-w-2xl animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-primary/20 text-primary text-xs font-semibold px-3 py-1 rounded-full font-display tracking-wider">
              FEATURED
            </span>
            <span className="text-muted-foreground text-sm">
              #{currentIndex + 1} Spotlight
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-foreground mb-4 leading-tight">
            {currentAnime.title}
          </h1>

          <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              {currentAnime.rating.toFixed(1)}
            </span>
            <span>{currentAnime.release_year}</span>
            <span>{currentAnime.episodes_count} Episodes</span>
            <span className="capitalize">{currentAnime.status}</span>
          </div>

          <p className="text-foreground/80 text-lg mb-6 line-clamp-3 max-w-xl">
            {currentAnime.description}
          </p>

          <div className="flex items-center gap-3 flex-wrap">
            <Button variant="hero" size="lg" asChild>
              <Link to={`/anime/${currentAnime.id}`}>
                <Play className="w-5 h-5 fill-current" />
                Watch Now
              </Link>
            </Button>
            <Button variant="outline" size="lg">
              <Plus className="w-5 h-5" />
              Add to List
            </Button>
            <Button variant="ghost" size="lg" asChild>
              <Link to={`/anime/${currentAnime.id}`}>
                <Info className="w-5 h-5" />
                More Info
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:block">
        <Button variant="ghost" size="icon" onClick={prev} className="bg-background/20 backdrop-blur-sm hover:bg-background/40">
          <ChevronLeft className="w-6 h-6" />
        </Button>
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:block">
        <Button variant="ghost" size="icon" onClick={next} className="bg-background/20 backdrop-blur-sm hover:bg-background/40">
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {featuredAnime.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={cn(
              'w-2 h-2 rounded-full transition-all duration-300',
              index === currentIndex
                ? 'w-8 bg-primary'
                : 'bg-foreground/30 hover:bg-foreground/50'
            )}
          />
        ))}
      </div>
    </section>
  );
}

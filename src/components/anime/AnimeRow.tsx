import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Anime } from '@/types/anime';
import { AnimeCard } from './AnimeCard';
import { Button } from '@/components/ui/button';

interface AnimeRowProps {
  title: string;
  anime: Anime[];
  viewAllLink?: string;
}

export function AnimeRow({ title, anime, viewAllLink }: AnimeRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
            {title}
          </h2>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scroll('left')}
              className="hidden md:flex"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scroll('right')}
              className="hidden md:flex"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
        >
          {anime.map((item, index) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[160px] md:w-[200px]"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <AnimeCard anime={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { MainLayout } from '@/components/layout/MainLayout';
import { HeroBanner } from '@/components/anime/HeroBanner';
import { AnimeRow } from '@/components/anime/AnimeRow';
import { GenreSection } from '@/components/anime/GenreSection';
import { mockAnime, getFeaturedAnime, getTrendingAnime, getAnimeByGenre } from '@/data/mockAnime';

const Index = () => {
  const featuredAnime = getFeaturedAnime();
  const trendingAnime = getTrendingAnime();
  const actionAnime = getAnimeByGenre('action');
  const romanceAnime = getAnimeByGenre('romance');

  return (
    <MainLayout>
      <HeroBanner featuredAnime={featuredAnime} />
      <AnimeRow title="Trending Now" anime={trendingAnime} />
      <GenreSection />
      <AnimeRow title="Action & Adventure" anime={actionAnime} />
      <AnimeRow title="Romance" anime={romanceAnime} />
      <AnimeRow title="New Releases" anime={mockAnime} />
    </MainLayout>
  );
};

export default Index;

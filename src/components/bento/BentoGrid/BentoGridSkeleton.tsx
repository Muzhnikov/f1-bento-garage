import { CarCardSkeleton } from '@/components/bento/CarCard/CarCardSkeleton';
import { HeroCardSkeleton } from '@/components/bento/HeroCard/HeroCardSkeleton';
import TeamsNavigationSkeleton from '@/components/bento/TeamsNavigation/TeamsNavigationSkeleton';

export default function BentoGridSkeleton() {
  return (
    <main
    // className={styles.bento}
    >
      <HeroCardSkeleton />
      <CarCardSkeleton />
      <TeamsNavigationSkeleton />
    </main>
  );
}

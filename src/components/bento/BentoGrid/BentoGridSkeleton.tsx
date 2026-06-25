import { CarCardSkeleton } from '@/components/bento/CarCard/CarCardSkeleton';
import DriverCardSkeleton from '@/components/bento/DriverCard/DriverCardSkeleton';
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
      <DriverCardSkeleton />
      <DriverCardSkeleton />
    </main>
  );
}

import { CarCardSkeleton } from '@/components/bento/CarCard/CarCardSkeleton';
import { HeroCardSkeleton } from '@/components/bento/HeroCard/HeroCardSkeleton';

export default function BentoGridSkeleton() {
  return (
    <main
    // className={styles.bento}
    >
      <HeroCardSkeleton />
      <CarCardSkeleton />
    </main>
  );
}

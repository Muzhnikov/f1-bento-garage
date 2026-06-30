import { CarCardSkeleton } from '@/components/bento/CarCard/CarCardSkeleton';
import DriverCardSkeleton from '@/components/bento/DriverCard/DriverCardSkeleton';
import GarageCardSkeleton from '@/components/bento/GarageCard/GarageCardSkeleton';
import { HeroCardSkeleton } from '@/components/bento/HeroCard/HeroCardSkeleton';
import LogoCardSkeleton from '@/components/bento/LogoCard/LogoCardSkeleton';
import QuoteCardSkeleton from '@/components/bento/QuoteCard/QuoteCardSkeleton';
import TeamStatsCard from '@/components/bento/TeamStats/TeamStatsSkeleton';
import TeamsNavigationSkeleton from '@/components/bento/TeamsNavigation/TeamsNavigationSkeleton';
import TelemetryCardSkeleton from '@/components/bento/TelemetryCard/TelemetryCardSkeleton';

import styles from './BentoGrid.module.css';

export default function BentoGridSkeleton() {
  return (
    <main className={styles.bento}>
      <div className={styles.hero}>
        <HeroCardSkeleton />
      </div>

      <div className={styles.car}>
        <CarCardSkeleton />
      </div>

      <div className={styles.logo}>
        <LogoCardSkeleton />
      </div>

      <div className={styles.nav}>
        <TeamsNavigationSkeleton />
      </div>

      <div className={styles.driverOne}>
        <DriverCardSkeleton />
      </div>

      <div className={styles.driverTwo}>
        <DriverCardSkeleton />
      </div>

      <div className={styles.stats}>
        <TeamStatsCard />
      </div>

      <div className={styles.telemetry}>
        <TelemetryCardSkeleton />
      </div>

      <div className={styles.garage}>
        <GarageCardSkeleton />
      </div>

      <div className={styles.quote}>
        <QuoteCardSkeleton />
      </div>
    </main>
  );
}

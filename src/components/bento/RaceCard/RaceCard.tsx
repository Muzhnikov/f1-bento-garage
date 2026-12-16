'use client';

import Image from 'next/image';
import TrackAnimation from '@/components/tracks/TrackAnimation/TrackAnimation';
import { Card } from '@/components/ui/Card/Card';
import useElementOnScreen from '@/hooks/useElementOnScreen';
import type { Race } from '@/types/race';
import styles from './RaceCard.module.css';

interface RaceCardProps {
  race: Race;
}

export default function RaceCard({ race }: RaceCardProps) {
  const [containerRef, isVisible] = useElementOnScreen();

  return (
    <Card className={styles.card}>
      <div ref={containerRef} className={styles.section}>
        <div className={styles.meta}>
          <span className={styles.label}>Season finale</span>
          <Image src={race.assets.flag} alt='flag' width={20} height={20} />

          <span className={styles.raceName}>
            <span className={styles.country}>{race.shortName}</span> Grand Prix
          </span>
        </div>

        <div className={styles.track}>
          {isVisible && (
            <TrackAnimation
              withCar={false}
              source={race.assets.track}
              title={race.shortName}
              duration={10000}
              className={styles.trackAnimation}
            />
          )}
        </div>

        <div className={styles.details}>
          <span className={styles.circuit}>{race.circuit}</span>

          <div className={styles.divider} />

          <span className={styles.date}>{race.date} 2026</span>
        </div>
      </div>
    </Card>
  );
}
